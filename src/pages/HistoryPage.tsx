import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, ChevronRight, Clock, ScanLine } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import { getHistory, deleteScan, clearHistory, type ScanRecord } from '../utils/storage';

const severityDot = {
  low: 'bg-green-400',
  medium: 'bg-yellow-400',
  high: 'bg-orange-400',
  critical: 'bg-red-400',
};

export default function HistoryPage() {
  const navigate = useNavigate();
  const { t, lang } = useLang();
  const [scans, setScans] = useState<ScanRecord[]>(getHistory());

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteScan(id);
    setScans(getHistory());
  };

  const handleClear = () => {
    if (confirm(lang === 'mr' ? 'सर्व इतिहास साफ करायचा?' : 'Clear all scan history?')) {
      clearHistory();
      setScans([]);
    }
  };

  const formatDate = (timestamp: number) => {
    const now = new Date();
    const date = new Date(timestamp);
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays === 0) return t('today');
    if (diffDays === 1) return t('yesterday');
    return date.toLocaleDateString(lang === 'mr' ? 'mr-IN' : 'en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString(lang === 'mr' ? 'mr-IN' : 'en-IN', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="flex-1 pb-20 lg:pb-8 bg-gradient-to-b from-gray-50 to-green-50/30">
      <div className="max-w-6xl mx-auto px-5 lg:px-16 py-6 lg:py-10">
        <div className="flex items-center justify-between mb-5 lg:mb-8">
          <div>
            <h2 className="text-xl lg:text-3xl font-extrabold text-gray-900">{t('scanHistory')}</h2>
            {scans.length > 0 && (
              <p className="text-sm text-gray-500 mt-1">{scans.length} {lang === 'mr' ? 'स्कॅन' : 'scans'}</p>
            )}
          </div>
          {scans.length > 0 && (
            <button
              onClick={handleClear}
              className="text-xs lg:text-sm text-red-500 font-bold px-4 py-2 border-2 border-red-200 rounded-xl hover:bg-red-50 transition-colors"
            >
              {t('clearHistory')}
            </button>
          )}
        </div>

        {scans.length === 0 ? (
          <div className="text-center py-20 lg:py-28 animate-fade-in">
            <div className="bg-gray-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-5">
              <Clock size={40} className="text-gray-300" />
            </div>
            <p className="text-base text-gray-400 font-medium mb-6">{t('noHistory')}</p>
            <button
              onClick={() => navigate('/scan')}
              className="bg-gradient-to-r from-green-700 to-emerald-600 text-white font-bold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all inline-flex items-center gap-2"
            >
              <ScanLine size={20} />
              {t('scanNow')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-5">
            {scans.map((scan, i) => (
              <div
                key={scan.id}
                onClick={() => navigate(`/result/${scan.id}`, { state: scan })}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex items-center gap-4 hover:shadow-xl hover:border-green-200 transition-all cursor-pointer active:scale-[0.98] animate-slide-up group"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <img
                  src={scan.imageData}
                  alt=""
                  className="w-20 h-20 lg:w-24 lg:h-24 rounded-xl object-cover shrink-0 group-hover:scale-105 transition-transform"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`w-2.5 h-2.5 rounded-full ${severityDot[scan.disease.severity]} shrink-0`} />
                    <h4 className="text-sm lg:text-base font-bold text-gray-800 truncate">
                      {lang === 'mr' ? scan.disease.nameMarathi : scan.disease.name}
                    </h4>
                  </div>
                  <p className="text-xs lg:text-sm text-gray-500">
                    {lang === 'mr' ? scan.disease.cropMarathi : scan.disease.crop} &bull; {scan.confidence}%
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {formatDate(scan.timestamp)} &bull; {formatTime(scan.timestamp)}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={(e) => handleDelete(scan.id, e)}
                    className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                  >
                    <Trash2 size={16} />
                  </button>
                  <ChevronRight size={18} className="text-gray-300 group-hover:text-green-500 transition-colors" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
