import { useState } from 'react';
import { useLang } from '../context/LanguageContext';
import { diseases } from '../data/diseases';
import { pests } from '../data/pests';
import s from './DiseasesPage.module.css';

const crops = [
  { key: 'all', emoji: '📋', name: 'All', nameMr: 'सर्व' },
  { key: 'Tomato', emoji: '🍅', name: 'Tomato', nameMr: 'टोमॅटो' },
  { key: 'Potato', emoji: '🥔', name: 'Potato', nameMr: 'बटाटा' },
  { key: 'Grape', emoji: '🍇', name: 'Grape', nameMr: 'द्राक्ष' },
  { key: 'Cotton', emoji: '🌿', name: 'Cotton', nameMr: 'कापूस' },
  { key: 'Soybean', emoji: '🫘', name: 'Soybean', nameMr: 'सोयाबीन' },
  { key: 'Sugarcane', emoji: '🌾', name: 'Sugarcane', nameMr: 'ऊस' },
];

const severityStyle: Record<string, { bg: string; color: string }> = {
  low: { bg: '#dcfce7', color: '#166534' },
  medium: { bg: '#fef9c3', color: '#92400e' },
  high: { bg: '#ffedd5', color: '#c2410c' },
  critical: { bg: '#fee2e2', color: '#b91c1c' },
};

type ViewMode = 'diseases' | 'pests';

export default function DiseasesPage() {
  const { lang } = useLang();
  const isMr = lang === 'mr';
  const [selectedCrop, setSelectedCrop] = useState('all');
  const [viewMode, setViewMode] = useState<ViewMode>('diseases');

  const filteredDiseases = diseases.filter(d => {
    if (d.id === 'healthy') return false;
    if (selectedCrop === 'all') return true;
    return d.crop === selectedCrop;
  });

  const filteredPests = pests.filter(p => {
    if (selectedCrop === 'all') return true;
    return p.crop === selectedCrop;
  });

  return (
    <div className={s.page}>
      <div className={s.container}>
        <h2 className={s.title}>{isMr ? '🛡️ कीड व रोग माहिती' : '🛡️ Pest & Disease Info'}</h2>
        <p className={s.subtitle}>
          {isMr
            ? 'महाराष्ट्रातील प्रमुख पिकांचे कीड, रोग, लक्षणे आणि व्यवस्थापन'
            : 'Pests, diseases, symptoms & management for Maharashtra crops'}
        </p>

        {/* Pest/Disease Toggle */}
        <div className={s.modeToggle}>
          <button
            className={`${s.modeBtn} ${viewMode === 'diseases' ? s.modeBtnActive : ''}`}
            onClick={() => setViewMode('diseases')}
          >
            🦠 {isMr ? 'रोग' : 'Diseases'} ({filteredDiseases.length})
          </button>
          <button
            className={`${s.modeBtn} ${viewMode === 'pests' ? s.modeBtnActive : ''}`}
            onClick={() => setViewMode('pests')}
          >
            🐛 {isMr ? 'कीड' : 'Pests'} ({filteredPests.length})
          </button>
        </div>

        {/* Crop Filter Tabs */}
        <div className={s.tabs}>
          {crops.map((crop) => (
            <button
              key={crop.key}
              className={`${s.tab} ${selectedCrop === crop.key ? s.tabActive : ''}`}
              onClick={() => setSelectedCrop(crop.key)}
            >
              <span className={s.tabEmoji}>{crop.emoji}</span>
              {isMr ? crop.nameMr : crop.name}
            </button>
          ))}
        </div>

        {/* Disease Cards */}
        {viewMode === 'diseases' && (
          filteredDiseases.length === 0 ? (
            <div className={s.empty}>
              <div className={s.emptyIcon}>🔍</div>
              <p className={s.emptyText}>{isMr ? 'कोणताही रोग आढळला नाही' : 'No diseases found'}</p>
            </div>
          ) : (
            <div className={s.grid}>
              {filteredDiseases.map((disease) => {
                const sev = severityStyle[disease.severity];
                const chemShort = disease.chemicalTreatment.split('.')[0].slice(0, 50);
                const orgShort = disease.organicTreatment.split('.')[0].slice(0, 50);

                return (
                  <div key={disease.id} className={s.card}>
                    <div className={s.cardHeader}>
                      <div>
                        <h3 className={s.cardName}>{isMr ? disease.nameMarathi : disease.name}</h3>
                        <p className={s.cardCrop}>{isMr ? disease.cropMarathi : disease.crop}</p>
                      </div>
                      <span
                        className={s.severityBadge}
                        style={{ background: sev.bg, color: sev.color }}
                      >
                        {disease.severity === 'low' ? (isMr ? 'कमी' : 'LOW')
                          : disease.severity === 'medium' ? (isMr ? 'मध्यम' : 'MEDIUM')
                          : disease.severity === 'high' ? (isMr ? 'जास्त' : 'HIGH')
                          : (isMr ? 'गंभीर' : 'CRITICAL')}
                      </span>
                    </div>

                    <p className={s.cardDesc}>
                      {isMr ? disease.descriptionMarathi : disease.description}
                    </p>

                    <div className={s.cardFooter}>
                      <span className={`${s.tag} ${s.tagChemical}`} title={disease.chemicalTreatment}>
                        💊 {chemShort}...
                      </span>
                      <span className={`${s.tag} ${s.tagOrganic}`} title={disease.organicTreatment}>
                        🌿 {orgShort}...
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )
        )}

        {/* Pest Cards */}
        {viewMode === 'pests' && (
          filteredPests.length === 0 ? (
            <div className={s.empty}>
              <div className={s.emptyIcon}>🔍</div>
              <p className={s.emptyText}>{isMr ? 'कोणतीही कीड आढळली नाही' : 'No pests found'}</p>
            </div>
          ) : (
            <div className={s.grid}>
              {filteredPests.map((pest) => {
                const sev = severityStyle[pest.severity];
                const chemShort = pest.chemicalControl.split('.')[0].slice(0, 50);
                const bioShort = pest.biologicalControl.split('.')[0].slice(0, 50);

                return (
                  <div key={pest.id} className={s.card}>
                    <div className={s.cardHeader}>
                      <div>
                        <h3 className={s.cardName}>🐛 {isMr ? pest.nameMarathi : pest.name}</h3>
                        <p className={s.cardCrop}>{isMr ? pest.cropMarathi : pest.crop}</p>
                      </div>
                      <span
                        className={s.severityBadge}
                        style={{ background: sev.bg, color: sev.color }}
                      >
                        {pest.severity === 'low' ? (isMr ? 'कमी' : 'LOW')
                          : pest.severity === 'medium' ? (isMr ? 'मध्यम' : 'MEDIUM')
                          : pest.severity === 'high' ? (isMr ? 'जास्त' : 'HIGH')
                          : (isMr ? 'गंभीर' : 'CRITICAL')}
                      </span>
                    </div>

                    <p className={s.cardDesc}>
                      {isMr ? pest.descriptionMarathi : pest.description}
                    </p>

                    <div className={s.cardFooter}>
                      <span className={`${s.tag} ${s.tagChemical}`} title={pest.chemicalControl}>
                        💊 {chemShort}...
                      </span>
                      <span className={`${s.tag} ${s.tagOrganic}`} title={pest.biologicalControl}>
                        🧬 {bioShort}...
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )
        )}
      </div>
    </div>
  );
}
