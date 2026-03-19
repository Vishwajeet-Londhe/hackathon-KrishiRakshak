import * as tf from '@tensorflow/tfjs';

let model: tf.LayersModel | null = null;
let classNames: Record<string, string> = {};
let isLoading = false;
let loadError = false;

const MODEL_URL = '/model/model.json';
const CLASSES_URL = '/model/class_names.json';

export interface MLPrediction {
  className: string;   // e.g. "Tomato___Early_blight"
  crop: string;        // e.g. "Tomato"
  disease: string;     // e.g. "Early blight"
  isHealthy: boolean;
  confidence: number;  // 0-100
}

export async function loadModel(): Promise<boolean> {
  if (model) return true;
  if (isLoading) return false;
  if (loadError) return false;

  isLoading = true;
  try {
    // Load class names
    const res = await fetch(CLASSES_URL);
    classNames = await res.json();

    // Load TF model
    model = await tf.loadLayersModel(MODEL_URL);
    console.log('ML Model loaded successfully. Classes:', Object.keys(classNames).length);
    isLoading = false;
    return true;
  } catch (err) {
    console.error('Failed to load ML model:', err);
    isLoading = false;
    loadError = true;
    return false;
  }
}

export function isModelLoaded(): boolean {
  return model !== null;
}

export async function predictImage(imageData: string): Promise<MLPrediction | null> {
  if (!model) {
    const loaded = await loadModel();
    if (!loaded) return null;
  }

  try {
    // Create image element
    const img = await createImageElement(imageData);

    // Preprocess: resize to 224x224, normalize to 0-1
    const tensor = tf.browser.fromPixels(img)
      .resizeBilinear([224, 224])
      .toFloat()
      .div(255.0)
      .expandDims(0);

    // Predict
    const predictions = model!.predict(tensor) as tf.Tensor;
    const probabilities = await predictions.data();

    // Find top prediction
    let maxIdx = 0;
    let maxProb = 0;
    for (let i = 0; i < probabilities.length; i++) {
      if (probabilities[i] > maxProb) {
        maxProb = probabilities[i];
        maxIdx = i;
      }
    }

    // Cleanup tensors
    tensor.dispose();
    predictions.dispose();

    const className = classNames[String(maxIdx)] || 'Unknown';
    const parts = className.split('___');
    const crop = parts[0] || 'Unknown';
    const rawDisease = (parts[1] || 'Unknown').replace(/_/g, ' ');
    const isHealthy = rawDisease.toLowerCase() === 'healthy';

    return {
      className,
      crop,
      disease: isHealthy ? 'Healthy' : rawDisease,
      isHealthy,
      confidence: Math.round(maxProb * 1000) / 10, // e.g. 95.3%
    };
  } catch (err) {
    console.error('ML prediction error:', err);
    return null;
  }
}

function createImageElement(imageData: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = imageData;
  });
}

// Preload model on import
loadModel();
