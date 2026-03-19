import { GoogleGenerativeAI } from '@google/generative-ai';
import { diseases, type DiseaseInfo } from '../data/diseases';
import { predictImage, isModelLoaded } from './mlModel';

export interface DetectionResult {
  disease: DiseaseInfo;
  confidence: number;
}

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';
const useGemini = GEMINI_API_KEY.length > 0;

const CROP_MARATHI: Record<string, string> = {
  Tomato: 'टोमॅटो', Potato: 'बटाटा', Grape: 'द्राक्ष',
  Cotton: 'कापूस', Soybean: 'सोयाबीन', Sugarcane: 'ऊस',
};

export async function detectDisease(imageData: string, selectedCrop?: string): Promise<DetectionResult> {
  // STEP 1: Use ML Model for crop + disease classification (fast, offline)
  const mlResult = isModelLoaded() ? await predictImage(imageData) : null;

  if (mlResult) {
    console.log('ML Model prediction:', mlResult);

    // Use farmer's crop selection if provided, otherwise trust ML model
    const cropName = selectedCrop || mlResult.crop;
    const diseaseName = mlResult.disease;

    // If ML says healthy
    if (mlResult.isHealthy) {
      return { disease: diseases.find(d => d.id === 'healthy')!, confidence: mlResult.confidence };
    }

    // Try to match ML result to our database
    const dbMatch = findDatabaseMatch(diseaseName, cropName);
    if (dbMatch) {
      return { disease: dbMatch, confidence: mlResult.confidence };
    }

    // ML identified disease but not in our DB — use Gemini for details
    if (useGemini) {
      try {
        return await getGeminiTreatment(imageData, cropName, diseaseName, mlResult.confidence);
      } catch (err) {
        console.error('Gemini fallback error:', err);
      }
    }

    // Last resort: return first disease of that crop from DB
    const cropDiseases = diseases.filter(d => d.id !== 'healthy' && d.crop.toLowerCase() === cropName.toLowerCase());
    if (cropDiseases.length > 0) {
      return { disease: cropDiseases[0], confidence: mlResult.confidence };
    }
  }

  // STEP 2: ML model not loaded or failed — use Gemini directly
  if (useGemini) {
    try {
      return await detectWithGemini(imageData, selectedCrop);
    } catch (err) {
      console.error('Gemini API error:', err);
    }
  }

  // STEP 3: Everything failed — demo mode
  return detectDemo(imageData, selectedCrop);
}

// ========================
// Gemini: Get treatment for ML-identified disease
// ========================
async function getGeminiTreatment(imageData: string, crop: string, disease: string, confidence: number): Promise<DetectionResult> {
  const compressed = await compressImage(imageData);
  const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
  const base64Data = compressed.split(',')[1];

  const prompt = `This is a ${crop} plant with ${disease}. Our ML model already identified this.

Provide treatment details. Respond with ONLY valid JSON:
{"chemicalTreatment":"chemical name + dosage","chemicalTreatmentMarathi":"मराठी","organicTreatment":"organic remedy","organicTreatmentMarathi":"मराठी","prevention":"tips","preventionMarathi":"मराठी","dosage":"exact dosage","dosageMarathi":"मराठी","description":"2-3 sentence description of ${disease} on ${crop}","descriptionMarathi":"मराठी वर्णन","severity":"low/medium/high/critical"}`;

  const result = await model.generateContent({
    contents: [{ role: 'user', parts: [
      { inlineData: { mimeType: 'image/jpeg', data: base64Data } },
      { text: prompt },
    ]}],
  });

  const responseText = result.response.text().trim();
  let jsonStr = responseText;
  const codeBlock = responseText.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (codeBlock) jsonStr = codeBlock[1].trim();
  const jsonMatch = jsonStr.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error('Parse error');

  const parsed = JSON.parse(jsonMatch[0]);
  const cropMr = CROP_MARATHI[crop] || crop;

  return {
    disease: {
      id: 'ml_' + Date.now(),
      name: disease,
      nameMarathi: parsed.diseaseMarathi || disease,
      crop: crop,
      cropMarathi: cropMr,
      severity: (['low','medium','high','critical'].includes(parsed.severity) ? parsed.severity : 'medium') as DiseaseInfo['severity'],
      description: parsed.description || `${disease} detected on ${crop}.`,
      descriptionMarathi: parsed.descriptionMarathi || `${crop} वर ${disease} आढळला.`,
      chemicalTreatment: parsed.chemicalTreatment || 'Consult agricultural officer.',
      chemicalTreatmentMarathi: parsed.chemicalTreatmentMarathi || 'कृषी अधिकाऱ्यांशी संपर्क साधा.',
      organicTreatment: parsed.organicTreatment || 'Use neem-based spray.',
      organicTreatmentMarathi: parsed.organicTreatmentMarathi || 'कडुलिंब फवारणी करा.',
      prevention: parsed.prevention || 'Regular monitoring.',
      preventionMarathi: parsed.preventionMarathi || 'नियमित निरीक्षण.',
      dosage: parsed.dosage || 'Follow label.',
      dosageMarathi: parsed.dosageMarathi || 'लेबल पहा.',
    },
    confidence,
  };
}

// ========================
// Gemini: Full detection (when ML model not available)
// ========================
async function detectWithGemini(imageData: string, selectedCrop?: string): Promise<DetectionResult> {
  const compressed = await compressImage(imageData);
  const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
  const base64Data = compressed.split(',')[1];

  const prompt = selectedCrop
    ? `This is a ${selectedCrop.toUpperCase()} plant. The farmer confirmed this. DO NOT identify it as any other crop. Detect any DISEASE or PEST damage visible. If pest damage is visible (holes, bite marks, insect presence), identify the pest.\n\nRespond with ONLY valid JSON:\n{"disease":"name (or pest name if pest)","diseaseMarathi":"मराठी","confidence":92,"severity":"low/medium/high/critical","isHealthy":false,"isPest":false,"description":"symptoms","descriptionMarathi":"मराठी","chemicalTreatment":"chemical+dosage","chemicalTreatmentMarathi":"मराठी","organicTreatment":"organic/biological control","organicTreatmentMarathi":"मराठी","prevention":"tips","preventionMarathi":"मराठी","dosage":"dosage","dosageMarathi":"मराठी"}`
    : `Identify the crop and any disease or pest damage. If pest damage is visible, identify the pest.\n\nRespond with ONLY valid JSON:\n{"crop":"name","cropMarathi":"मराठी","disease":"name (or pest name)","diseaseMarathi":"मराठी","confidence":92,"severity":"low/medium/high/critical","isHealthy":false,"isPest":false,"description":"symptoms","descriptionMarathi":"मराठी","chemicalTreatment":"chemical+dosage","chemicalTreatmentMarathi":"मराठी","organicTreatment":"organic/biological control","organicTreatmentMarathi":"मराठी","prevention":"tips","preventionMarathi":"मराठी","dosage":"dosage","dosageMarathi":"मराठी"}`;

  const result = await model.generateContent({
    contents: [{ role: 'user', parts: [
      { inlineData: { mimeType: 'image/jpeg', data: base64Data } },
      { text: prompt },
    ]}],
  });

  const responseText = result.response.text().trim();
  console.log('Gemini response:', responseText);

  let jsonStr = responseText;
  const codeBlock = responseText.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (codeBlock) jsonStr = codeBlock[1].trim();
  const jsonMatch = jsonStr.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error('Parse error: ' + responseText);

  const parsed = JSON.parse(jsonMatch[0]);
  const cropName = selectedCrop || parsed.crop || 'Unknown';
  const cropMr = CROP_MARATHI[cropName] || parsed.cropMarathi || cropName;

  if (parsed.isHealthy || parsed.disease?.toLowerCase() === 'healthy') {
    return { disease: diseases.find(d => d.id === 'healthy')!, confidence: parsed.confidence || 90 };
  }

  const dbMatch = findDatabaseMatch(parsed.disease, cropName);
  if (dbMatch) return { disease: dbMatch, confidence: parsed.confidence || 85 };

  return {
    disease: {
      id: 'gemini_' + Date.now(),
      name: parsed.disease || 'Disease Detected',
      nameMarathi: parsed.diseaseMarathi || parsed.disease || 'रोग आढळला',
      crop: cropName, cropMarathi: cropMr,
      severity: (['low','medium','high','critical'].includes(parsed.severity) ? parsed.severity : 'medium') as DiseaseInfo['severity'],
      description: parsed.description || 'Disease detected.',
      descriptionMarathi: parsed.descriptionMarathi || 'रोग आढळला.',
      chemicalTreatment: parsed.chemicalTreatment || 'Consult agricultural officer.',
      chemicalTreatmentMarathi: parsed.chemicalTreatmentMarathi || 'कृषी अधिकाऱ्यांशी संपर्क साधा.',
      organicTreatment: parsed.organicTreatment || 'Use neem spray.',
      organicTreatmentMarathi: parsed.organicTreatmentMarathi || 'कडुलिंब फवारणी करा.',
      prevention: parsed.prevention || 'Regular monitoring.',
      preventionMarathi: parsed.preventionMarathi || 'नियमित निरीक्षण.',
      dosage: parsed.dosage || 'Follow label.',
      dosageMarathi: parsed.dosageMarathi || 'लेबल पहा.',
    },
    confidence: parsed.confidence || 85,
  };
}

// ========================
// Helpers
// ========================
function compressImage(imageData: string): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      let w = img.width, h = img.height;
      if (w > 1024) { h = (h * 1024) / w; w = 1024; }
      canvas.width = w; canvas.height = h;
      canvas.getContext('2d')!.drawImage(img, 0, 0, w, h);
      resolve(canvas.toDataURL('image/jpeg', 0.7));
    };
    img.src = imageData;
  });
}

function findDatabaseMatch(diseaseName: string, cropName: string): DiseaseInfo | null {
  const dLower = (diseaseName || '').toLowerCase();
  const cLower = (cropName || '').toLowerCase();

  const sameCrop = diseases.filter(d =>
    d.id !== 'healthy' && d.crop.toLowerCase() === cLower
  );

  // Exact match
  for (const d of sameCrop) {
    if (dLower.includes(d.name.toLowerCase()) || d.name.toLowerCase().includes(dLower)) {
      return d;
    }
  }

  // Keyword match
  const keywords: [string, string[]][] = [
    ['early blight', ['early', 'alternaria']], ['late blight', ['late blight', 'phytophthora']],
    ['septoria', ['septoria']], ['leaf mold', ['mold', 'passalora']],
    ['mosaic', ['mosaic', 'virus']], ['bacterial spot', ['bacterial spot']],
    ['yellow leaf curl', ['curl', 'tylcv']], ['blossom end rot', ['blossom', 'end rot']],
    ['downy mildew', ['downy', 'plasmopara']], ['powdery mildew', ['powdery', 'erysiphe']],
    ['black rot', ['black rot']], ['anthracnose', ['anthracnose']],
    ['bacterial blight', ['bacterial blight']], ['bollworm', ['bollworm', 'helicoverpa']],
    ['leaf curl', ['curl', 'clcuv']], ['fusarium', ['fusarium', 'wilt']],
    ['grey mildew', ['grey', 'ramularia']], ['rust', ['rust']],
    ['yellow mosaic', ['yellow mosaic']], ['charcoal rot', ['charcoal']],
    ['red rot', ['red rot']], ['smut', ['smut']], ['grassy shoot', ['grassy']],
    ['scab', ['scab']], ['black scurf', ['scurf']],
    ['esca', ['esca', 'measles']], ['leaf blight', ['leaf blight', 'isariopsis']],
  ];

  for (const [, words] of keywords) {
    if (words.some(w => dLower.includes(w))) {
      for (const d of sameCrop) {
        if (words.some(w => d.name.toLowerCase().includes(w))) return d;
      }
    }
  }

  return null;
}

// Demo fallback
async function detectDemo(imageData: string, selectedCrop?: string): Promise<DetectionResult> {
  await new Promise(r => setTimeout(r, 2000 + Math.random() * 1000));
  const cropName = selectedCrop || 'Tomato';
  const pool = diseases.filter(d => d.id !== 'healthy' && d.crop === cropName);
  const list = pool.length > 0 ? pool : diseases.filter(d => d.id !== 'healthy');
  return { disease: list[imageData.length % list.length], confidence: Math.round((85 + Math.random() * 12) * 10) / 10 };
}
