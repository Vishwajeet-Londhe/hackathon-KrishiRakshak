import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Shield, Beaker, Leaf, AlertTriangle, CheckCircle, ChevronDown, ChevronUp, Share2, Volume2, VolumeX, MapPin, Phone } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import { getHistory, type ScanRecord } from '../utils/storage';
import { shareOnWhatsApp, openNearbyShop, callHelpline } from '../utils/share';
import { speak, stopSpeaking } from '../utils/speak';
import { useState } from 'react';
import s from './ResultPage.module.css';

const severityConfig = {
  low: { bg: '#dcfce7', text: '#15803d', border: '#4ade80', gradient: 'linear-gradient(to right, #22c55e, #10b981)', icon: CheckCircle },
  medium: { bg: '#fef9c3', text: '#a16207', border: '#facc15', gradient: 'linear-gradient(to right, #eab308, #f97316)', icon: AlertTriangle },
  high: { bg: '#ffedd5', text: '#c2410c', border: '#fb923c', gradient: 'linear-gradient(to right, #f97316, #ef4444)', icon: AlertTriangle },
  critical: { bg: '#fee2e2', text: '#b91c1c', border: '#f87171', gradient: 'linear-gradient(to right, #ef4444, #b91c1c)', icon: AlertTriangle },
};

const sectionStyles = [
  { id: 'chemical', icon: Beaker, labelKey: 'chemicalTreatment' as const, bg: '#eff6ff', color: '#1d4ed8' },
  { id: 'organic', icon: Leaf, labelKey: 'organicTreatment' as const, bg: '#f0fdf4', color: '#15803d' },
  { id: 'prevention', icon: Shield, labelKey: 'prevention' as const, bg: '#faf5ff', color: '#7e22ce' },
  { id: 'dosage', icon: Beaker, labelKey: 'dosage' as const, bg: '#fff7ed', color: '#c2410c' },
];

type ContentKey = 'chemicalTreatment' | 'organicTreatment' | 'prevention' | 'dosage';
const contentKeys: Record<string, { en: ContentKey; mr: string }> = {
  chemical: { en: 'chemicalTreatment', mr: 'chemicalTreatmentMarathi' },
  organic: { en: 'organicTreatment', mr: 'organicTreatmentMarathi' },
  prevention: { en: 'prevention', mr: 'preventionMarathi' },
  dosage: { en: 'dosage', mr: 'dosageMarathi' },
};

export default function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();
  const { t, lang } = useLang();
  const [openSections, setOpenSections] = useState<Set<string>>(new Set(['chemical', 'organic']));
  const [isSpeaking, setIsSpeaking] = useState(false);

  let scan: ScanRecord | null = location.state as ScanRecord;
  if (!scan && id) scan = getHistory().find(r => r.id === id) || null;

  if (!scan) {
    return (
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
        <div style={{ textAlign: 'center' }}>
          <p style={{ color: '#6b7280', marginBottom: '1rem' }}>Scan not found</p>
          <button onClick={() => navigate('/scan')} style={{ color: '#16a34a', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}>{t('scanAgain')}</button>
        </div>
      </div>
    );
  }

  const { disease, confidence, imageData } = scan;
  const isHealthy = disease.id === 'healthy';
  const sev = severityConfig[disease.severity];
  const SevIcon = sev.icon;
  const isMr = lang === 'mr';

  const toggle = (id: string) => {
    setOpenSections(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
  };

  const getContent = (sectionId: string) => {
    const keys = contentKeys[sectionId];
    const d = disease as unknown as Record<string, string>;
    return isMr ? (d[keys.mr] || d[keys.en]) : d[keys.en];
  };

  const handleSpeak = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }
    const text = isMr
      ? `रोग: ${disease.nameMarathi}. पीक: ${disease.cropMarathi}. ${disease.descriptionMarathi}. उपचार: ${disease.chemicalTreatmentMarathi}. सेंद्रिय उपचार: ${disease.organicTreatmentMarathi}`
      : `Disease: ${disease.name}. Crop: ${disease.crop}. ${disease.description}. Treatment: ${disease.chemicalTreatment}. Organic: ${disease.organicTreatment}`;
    speak(text, lang);
    setIsSpeaking(true);
    setTimeout(() => setIsSpeaking(false), 30000);
  };

  return (
    <div className={s.page}>
      <div className={s.mobileHeader}>
        <button onClick={() => navigate(-1)} className={s.mobileBackBtn}><ArrowLeft size={20} /></button>
        <h2 className={s.mobileTitle}>{t('result')}</h2>
      </div>

      <div className={s.container}>
        <div className={s.desktopBack}>
          <button onClick={() => navigate(-1)} className={s.desktopBackBtn}><ArrowLeft size={20} /> {t('back')}</button>
        </div>

        <div className={s.grid}>
          {/* Left */}
          <div>
            <div className={s.imageWrap}>
              <img src={imageData} alt="Scanned crop" className={s.image} />
              <div className={s.scanTimestamp}>
                {new Date(scan.timestamp).toLocaleDateString(isMr ? 'mr-IN' : 'en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                {' • '}
                {new Date(scan.timestamp).toLocaleTimeString(isMr ? 'mr-IN' : 'en-IN', { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>

            <div className={s.diseaseCard} style={{ borderColor: sev.border }}>
              <div className={s.diseaseHeader}>
                <div>
                  <h3 className={s.diseaseName}>{isMr ? disease.nameMarathi : disease.name}</h3>
                  <p className={s.diseaseCrop}>{t('crop')}: {isMr ? disease.cropMarathi : disease.crop}</p>
                </div>
                <div className={s.severityBadge} style={{ background: sev.bg, color: sev.text }}>
                  <SevIcon size={16} />
                  {t(disease.severity as 'low' | 'medium' | 'high' | 'critical')}
                </div>
              </div>

              <div className={s.confidenceLabel}>
                <span className={s.confidenceText}>{t('confidence')}</span>
                <span className={s.confidenceValue}>{confidence}%</span>
              </div>
              <div className={s.confidenceBar}>
                <div className={s.confidenceFill} style={{ width: `${confidence}%`, background: sev.gradient }} />
              </div>

              <p className={s.diseaseDesc}>{isMr ? disease.descriptionMarathi : disease.description}</p>

              {/* Action Buttons */}
              {!isHealthy && (
                <div className={s.actionButtons}>
                  <button className={s.actionBtn} style={{ background: '#dcfce7', color: '#166534' }} onClick={() => shareOnWhatsApp(disease, confidence, lang)} title="Share on WhatsApp">
                    <Share2 size={16} /> <span>WhatsApp</span>
                  </button>
                  <button className={s.actionBtn} style={{ background: '#dbeafe', color: '#1e40af' }} onClick={handleSpeak} title={isSpeaking ? 'Stop' : 'Listen'}>
                    {isSpeaking ? <VolumeX size={16} /> : <Volume2 size={16} />}
                    <span>{isSpeaking ? (isMr ? 'थांबा' : 'Stop') : (isMr ? 'ऐका' : 'Listen')}</span>
                  </button>
                  <button className={s.actionBtn} style={{ background: '#fff7ed', color: '#c2410c' }} onClick={() => openNearbyShop()} title="Find shop">
                    <MapPin size={16} /> <span>{isMr ? 'दुकान' : 'Shop'}</span>
                  </button>
                </div>
              )}
            </div>

            {/* Emergency Helpline for critical/high severity */}
            {(disease.severity === 'critical' || disease.severity === 'high') && (
              <div className={s.emergencyCard}>
                <div className={s.emergencyHeader}>
                  <Phone size={16} />
                  <span>{isMr ? '🚨 तातडी हेल्पलाइन' : '🚨 Emergency Helpline'}</span>
                </div>
                <a className={s.emergencyBtn} href="tel:1800-180-1551" onClick={(e) => { e.preventDefault(); callHelpline('1800-180-1551'); }}>
                  <span>{isMr ? 'किसान कॉल सेंटर' : 'Kisan Call Centre'}</span>
                  <span className={s.emergencyNumber}>1800-180-1551</span>
                </a>
                <p className={s.emergencyHint}>{isMr ? 'मोफत, २४x७ उपलब्ध' : 'Free, available 24x7'}</p>
              </div>
            )}
          </div>

          {/* Right */}
          <div className={s.treatmentPanel}>
            {!isHealthy ? (
              <div>
                <h3 className={s.treatmentTitle}>{t('treatment')}</h3>
                {sectionStyles.map(({ id: secId, icon: Icon, labelKey, bg, color }) => {
                  const isOpen = openSections.has(secId);
                  return (
                    <div key={secId} className={`${s.section} ${isOpen ? s.sectionOpen : ''}`}>
                      <button onClick={() => toggle(secId)} className={s.sectionHeader} style={{ background: bg, color }}>
                        <div className={s.sectionHeaderLeft}>
                          <Icon size={20} />
                          <span className={s.sectionTitle2}>{t(labelKey)}</span>
                        </div>
                        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                      </button>
                      {isOpen && (
                        <div className={s.sectionContent}>
                          <p className={s.sectionText}>{getContent(secId)}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className={s.healthyCard}>
                <CheckCircle size={48} style={{ color: '#22c55e', margin: '0 auto' }} />
                <h3 className={s.healthyTitle}>{isMr ? 'तुमचे पीक निरोगी आहे!' : 'Your crop is healthy!'}</h3>
                <p className={s.healthyDesc}>Continue good agricultural practices.</p>
              </div>
            )}

            <button onClick={() => navigate('/scan')} className={s.scanAgainBtn}>{t('scanAgain')}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
