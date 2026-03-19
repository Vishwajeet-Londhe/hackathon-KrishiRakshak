import { useNavigate } from 'react-router-dom';
import { Camera, Leaf, Wifi, Globe, Sparkles, ArrowRight, Shield, ChevronRight, MapPin, Phone, Landmark } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import { openNearbyShop, callHelpline } from '../utils/share';
import WeatherAlert from '../components/WeatherAlert';
import s from './HomePage.module.css';

const crops = [
  { emoji: '🍅', key: 'tomato' as const, diseases: '7 diseases' },
  { emoji: '🥔', key: 'potato' as const, diseases: '4 diseases' },
  { emoji: '🍇', key: 'grape' as const, diseases: '4 diseases' },
  { emoji: '🌿', key: 'cotton' as const, diseases: '5 diseases' },
  { emoji: '🫘', key: 'soybean' as const, diseases: '3 diseases' },
  { emoji: '🌾', key: 'sugarcane' as const, diseases: '4 diseases' },
];

const steps = [
  { icon: Camera, bgColor: '#dbeafe', iconBg: 'linear-gradient(135deg, #3b82f6, #2563eb)', key: 'step1' as const, desc: 'Use your camera or upload a photo of the affected leaf' },
  { icon: Sparkles, bgColor: '#f3e8ff', iconBg: 'linear-gradient(135deg, #a855f7, #9333ea)', key: 'step2' as const, desc: 'Our CNN model analyzes and identifies the disease instantly' },
  { icon: Shield, bgColor: '#dcfce7', iconBg: 'linear-gradient(135deg, #22c55e, #16a34a)', key: 'step3' as const, desc: 'Get chemical & organic treatment with dosage in your language' },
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
              Scan crop leaves with your camera, get instant AI-powered disease detection and treatment recommendations in Marathi & English.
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
              { num: '27+', label: 'Diseases Covered' },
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
              <p className={s.ctaDesc}>Scan your first leaf and get instant AI-powered diagnosis</p>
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
