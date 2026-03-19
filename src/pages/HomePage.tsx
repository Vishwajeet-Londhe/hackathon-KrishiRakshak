import { useNavigate } from 'react-router-dom';
import { Camera, Leaf, Wifi, Globe, Sparkles, ArrowRight, Shield, ChevronRight, MapPin, Phone, Landmark, ScanSearch, CloudSun, Bug, BookOpen } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import { openNearbyShop, callHelpline } from '../utils/share';
import WeatherAlert from '../components/WeatherAlert';
import s from './HomePage.module.css';

const crops = [
  { emoji: '🍅', key: 'tomato' as const, diseases: '7 diseases, 3 pests' },
  { emoji: '🥔', key: 'potato' as const, diseases: '4 diseases, 2 pests' },
  { emoji: '🍇', key: 'grape' as const, diseases: '4 diseases, 2 pests' },
  { emoji: '🌿', key: 'cotton' as const, diseases: '5 diseases, 3 pests' },
  { emoji: '🫘', key: 'soybean' as const, diseases: '3 diseases, 3 pests' },
  { emoji: '🌾', key: 'sugarcane' as const, diseases: '4 diseases, 3 pests' },
];

const steps = [
  { icon: Camera, bgColor: '#dbeafe', iconBg: 'linear-gradient(135deg, #3b82f6, #2563eb)', key: 'step1' as const, desc: 'Use your camera or upload a photo of the affected leaf' },
  { icon: Sparkles, bgColor: '#f3e8ff', iconBg: 'linear-gradient(135deg, #a855f7, #9333ea)', key: 'step2' as const, desc: 'Our CNN model + Gemini AI identifies pest or disease instantly' },
  { icon: Shield, bgColor: '#dcfce7', iconBg: 'linear-gradient(135deg, #22c55e, #16a34a)', key: 'step3' as const, desc: 'Get chemical & biological treatment with dosage in your language' },
];

const protectionPillars = [
  {
    icon: ScanSearch,
    title: 'AI Detection',
    titleMr: 'AI शोध',
    desc: 'Scan leaves to instantly identify 27+ diseases and 16+ pests using CNN deep learning model + Gemini Vision AI',
    descMr: 'CNN डीप लर्निंग मॉडेल + Gemini Vision AI वापरून २७+ रोग आणि १६+ कीड तात्काळ ओळखा',
    color: '#9333ea',
    bg: 'linear-gradient(135deg, #faf5ff, #f3e8ff)',
    border: '#e9d5ff',
    tag: 'Identification',
    tagMr: 'ओळख',
  },
  {
    icon: CloudSun,
    title: 'Weather Forecasting',
    titleMr: 'हवामान अंदाज',
    desc: 'Real-time weather-based pest & disease risk forecasting. Get alerts before outbreaks happen based on temperature & humidity',
    descMr: 'हवामान-आधारित कीड व रोग धोक्याचा अंदाज. तापमान व आर्द्रतेवर आधारित प्रादुर्भावापूर्वी सूचना मिळवा',
    color: '#2563eb',
    bg: 'linear-gradient(135deg, #eff6ff, #dbeafe)',
    border: '#bfdbfe',
    tag: 'Forecasting',
    tagMr: 'अंदाज',
  },
  {
    icon: Bug,
    title: 'IPM Management',
    titleMr: 'IPM व्यवस्थापन',
    desc: 'Integrated Pest Management with chemical, biological & organic control options. Dosage, prevention tips & treatment schedules',
    descMr: 'रासायनिक, जैविक व सेंद्रिय नियंत्रणासह एकात्मिक कीड व्यवस्थापन. डोस, प्रतिबंध टिप्स व उपचार वेळापत्रक',
    color: '#ea580c',
    bg: 'linear-gradient(135deg, #fff7ed, #ffedd5)',
    border: '#fed7aa',
    tag: 'Treatment',
    tagMr: 'उपचार',
  },
  {
    icon: BookOpen,
    title: 'Knowledge Base',
    titleMr: 'माहिती संग्रह',
    desc: 'Complete encyclopedia of pests & diseases for 6 Maharashtra crops in Marathi & English with government scheme info',
    descMr: '६ महाराष्ट्र पिकांसाठी कीड व रोगांचा संपूर्ण ज्ञानकोश मराठी व इंग्रजीत, सरकारी योजना माहितीसह',
    color: '#16a34a',
    bg: 'linear-gradient(135deg, #f0fdf4, #dcfce7)',
    border: '#bbf7d0',
    tag: 'Education',
    tagMr: 'शिक्षण',
  },
];

const features = [
  { icon: Leaf, color: '#16a34a', bg: '#f0fdf4', border: '#bbf7d0', label: 'freeForFarmers' as const, desc: 'No cost, no ads, no subscription' },
  { icon: Wifi, color: '#2563eb', bg: '#eff6ff', border: '#bfdbfe', label: 'worksOffline' as const, desc: 'AI runs on your device' },
  { icon: Globe, color: '#ea580c', bg: '#fff7ed', border: '#fed7aa', label: 'marathiSupport' as const, desc: 'Full app in मराठी' },
  { icon: Sparkles, color: '#9333ea', bg: '#faf5ff', border: '#e9d5ff', label: 'poweredByAI' as const, desc: 'Deep learning CNN model' },
];

export default function HomePage() {
  const navigate = useNavigate();
  const { t, lang } = useLang();
  const isMr = lang === 'mr';

  return (
    <div className={s.page}>
      {/* Hero */}
      <div className={s.hero}>
        <div className={s.heroBg}>
          <div className={s.heroBgItem} style={{ top: 40, left: '8%', fontSize: '4.5rem' }}>🌾</div>
          <div className={s.heroBgItem} style={{ top: 80, right: '12%', fontSize: '3.5rem', animationDelay: '1s' }}>🌿</div>
          <div className={s.heroBgItem} style={{ bottom: 40, left: '20%', fontSize: '4rem', animationDelay: '0.5s' }}>🍃</div>
          <div className={s.heroBgItem} style={{ bottom: 64, right: '8%', fontSize: '3rem', animationDelay: '1.5s' }}>🌱</div>
        </div>

        <div className={s.heroContent}>
          <div className={s.heroText}>
            <div className={s.heroBadge}>🏆 Pune Agri Hackathon 2026</div>
            <h2 className={s.heroTitle}>{t('subtitle')}</h2>
            <p className={s.heroDesc}>
              Scan crop leaves with your camera, get instant AI-powered pest & disease detection, forecasting and treatment recommendations in Marathi & English.
            </p>
            <div className={s.heroBtns}>
              <button className={s.scanBtn} onClick={() => navigate('/scan')}>
                <Camera size={22} /> {t('scanNow')} <ArrowRight size={18} />
              </button>
              <button className={s.learnBtn} onClick={() => navigate('/about')}>
                Learn More <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <div className={s.statsGrid}>
            {[
              { num: '95%+', label: 'Detection Accuracy' },
              { num: '<3s', label: 'Scan Time' },
              { num: '27+', label: 'Pests & Diseases' },
              { num: '6', label: 'Maharashtra Crops' },
            ].map((stat, i) => (
              <div key={i} className={s.statCard}>
                <div className={s.statNumber}>{stat.num}</div>
                <div className={s.statLabel}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={s.main}>
        {/* How It Works */}
        <div className={s.howSection}>
          <div className={s.howCard}>
            <h3 className={s.sectionTitle}>{t('howItWorks')}</h3>
            <div className={s.stepsGrid}>
              {steps.map((step, i) => (
                <div key={i} className={s.step} style={{ animationDelay: `${i * 0.15}s` }}>
                  <div className={s.stepIconWrap} style={{ background: step.bgColor }}>
                    <div className={s.stepIconInner} style={{ background: step.iconBg }}>
                      <step.icon size={20} />
                    </div>
                  </div>
                  <div>
                    <span className={s.stepNum}>STEP 0{i + 1}</span>
                    <h4 className={s.stepTitle}>{t(step.key)}</h4>
                    <p className={s.stepDesc}>{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Plant Protection Pipeline */}
        <div className={s.protectionSection}>
          <div className={s.protectionHeader}>
            <span className={s.protectionBadge}>{isMr ? 'पीक संरक्षण' : 'Plant Protection'}</span>
            <h3 className={s.sectionTitle} style={{ marginBottom: '0.25rem' }}>
              {isMr ? '🛡️ आमची प्रणाली तुमच्या पिकांचे कसे रक्षण करते?' : '🛡️ How Our System Protects Your Crops?'}
            </h3>
            <p className={s.protectionSubtitle}>
              {isMr
                ? 'कीड व रोग ओळख → हवामान अंदाज → एकात्मिक व्यवस्थापन → ज्ञानकोश'
                : 'Pest & Disease Detection → Weather Forecasting → Integrated Management → Knowledge Base'}
            </p>
          </div>
          <div className={s.protectionGrid}>
            {protectionPillars.map((p, i) => (
              <div
                key={i}
                className={s.protectionCard}
                style={{ background: p.bg, borderColor: p.border, animationDelay: `${i * 0.1}s` }}
              >
                <div className={s.protectionCardTop}>
                  <div className={s.protectionIconWrap} style={{ background: p.border }}>
                    <p.icon size={22} style={{ color: p.color }} />
                  </div>
                  <span className={s.protectionTag} style={{ color: p.color, background: `${p.color}15` }}>
                    {isMr ? p.tagMr : p.tag}
                  </span>
                </div>
                <h4 className={s.protectionCardTitle} style={{ color: p.color }}>
                  {isMr ? p.titleMr : p.title}
                </h4>
                <p className={s.protectionCardDesc}>
                  {isMr ? p.descMr : p.desc}
                </p>
                {i < protectionPillars.length - 1 && <div className={s.protectionArrow}>→</div>}
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions + Weather */}
        <div className={s.quickSection}>
          <div className={s.quickActions}>
            <button className={s.quickBtn} onClick={() => openNearbyShop()} style={{ background: '#fff7ed', borderColor: '#fed7aa', color: '#c2410c' }}>
              <MapPin size={20} />
              <span>{isMr ? 'जवळचे कृषी दुकान' : 'Nearby Agri Shop'}</span>
            </button>
            <button className={s.quickBtn} onClick={() => callHelpline('1800-180-1551')} style={{ background: '#f0fdf4', borderColor: '#bbf7d0', color: '#166534' }}>
              <Phone size={20} />
              <span>{isMr ? 'किसान हेल्पलाइन' : 'Kisan Helpline'}</span>
            </button>
            <button className={s.quickBtn} onClick={() => navigate('/schemes')} style={{ background: '#eff6ff', borderColor: '#bfdbfe', color: '#1e40af' }}>
              <Landmark size={20} />
              <span>{isMr ? 'सरकारी योजना' : 'Govt Schemes'}</span>
            </button>
          </div>
          <div className={s.weatherWrap}>
            <WeatherAlert />
          </div>
        </div>

        {/* Supported Crops */}
        <div className={s.cropsSection}>
          <div className={s.cropsHeader}>
            <h3 className={s.sectionTitle} style={{ marginBottom: 0 }}>{t('supportedCrops')}</h3>
            <span className={s.cropsLabel}>Maharashtra Focus</span>
          </div>
          <div className={s.cropsGrid}>
            {crops.map((crop, i) => (
              <button key={crop.key} className={s.cropCard} onClick={() => navigate('/scan')} style={{ animationDelay: `${i * 0.08}s` }}>
                <span className={s.cropEmoji}>{crop.emoji}</span>
                <span className={s.cropName}>{t(crop.key)}</span>
                <span className={s.cropDiseases}>{crop.diseases}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className={s.featuresGrid}>
          {features.map((f, i) => (
            <div
              key={i}
              className={s.featureCard}
              style={{ background: f.bg, borderColor: f.border, animationDelay: `${i * 0.1}s` }}
            >
              <div className={s.featureIcon} style={{ color: f.color }}>
                <f.icon size={24} />
              </div>
              <p className={s.featureLabel} style={{ color: f.color === '#16a34a' ? '#166534' : f.color === '#2563eb' ? '#1e40af' : f.color === '#ea580c' ? '#9a3412' : '#6b21a8' }}>
                {t(f.label)}
              </p>
              <p className={s.featureDesc}>{f.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className={s.ctaBanner}>
          <div className={s.ctaCard}>
            <div className={s.ctaShimmer} />
            <div className={s.ctaInner}>
              <h3 className={s.ctaTitle}>Ready to protect your crops?</h3>
              <p className={s.ctaDesc}>Scan your first leaf and get instant AI-powered pest & disease diagnosis</p>
              <button className={s.ctaBtn} onClick={() => navigate('/scan')}>
                <Camera size={24} /> Start Scanning Now <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
