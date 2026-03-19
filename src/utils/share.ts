import type { DiseaseInfo } from '../data/diseases';

export function shareOnWhatsApp(disease: DiseaseInfo, confidence: number, lang: 'en' | 'mr') {
  const isMarathi = lang === 'mr';

  const text = isMarathi
    ? `🌾 *कृषिरक्षक - पीक रोग शोध*

🔍 *रोग:* ${disease.nameMarathi}
🌱 *पीक:* ${disease.cropMarathi}
📊 *विश्वास:* ${confidence}%
⚠️ *तीव्रता:* ${disease.severity}

💊 *रासायनिक उपचार:*
${disease.chemicalTreatmentMarathi}

🌿 *सेंद्रिय उपचार:*
${disease.organicTreatmentMarathi}

🛡️ *प्रतिबंध:*
${disease.preventionMarathi}

📱 KrishiRakshak App द्वारे शोधले`
    : `🌾 *KrishiRakshak - Crop Disease Detection*

🔍 *Disease:* ${disease.name}
🌱 *Crop:* ${disease.crop}
📊 *Confidence:* ${confidence}%
⚠️ *Severity:* ${disease.severity}

💊 *Chemical Treatment:*
${disease.chemicalTreatment}

🌿 *Organic Treatment:*
${disease.organicTreatment}

🛡️ *Prevention:*
${disease.prevention}

📱 Detected by KrishiRakshak App`;

  const encoded = encodeURIComponent(text);
  window.open(`https://wa.me/?text=${encoded}`, '_blank');
}

export function openNearbyShop(lat?: number, lng?: number) {
  if (lat && lng) {
    window.open(`https://www.google.com/maps/search/agricultural+shop/@${lat},${lng},14z`, '_blank');
  } else {
    window.open('https://www.google.com/maps/search/agricultural+pesticide+shop+near+me/', '_blank');
  }
}

export function callHelpline(number: string) {
  window.open(`tel:${number}`, '_self');
}
