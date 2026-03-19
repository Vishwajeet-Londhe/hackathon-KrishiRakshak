import type { DiseaseInfo } from '../data/diseases';

export interface ScanRecord {
  id: string;
  imageData: string;
  disease: DiseaseInfo;
  confidence: number;
  timestamp: number;
}

const STORAGE_KEY = 'krishi-scan-history';

export function saveScan(record: ScanRecord) {
  const history = getHistory();
  history.unshift(record);
  // Keep only last 50 scans
  if (history.length > 50) history.pop();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
}

export function getHistory(): ScanRecord[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function deleteScan(id: string) {
  const history = getHistory().filter(s => s.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
}

export function clearHistory() {
  localStorage.removeItem(STORAGE_KEY);
}
