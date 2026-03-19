import { Shield, Wifi, Globe, Leaf, Heart, Sparkles, Github, ExternalLink } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import s from './AboutPage.module.css';

const features = [
  { icon: Sparkles, title: 'AI Pest & Disease Detection', titleMr: 'AI कीड व रोग शोध', desc: '95%+ accuracy using deep learning CNN model trained on 87,000+ images for pest & disease identification', descMr: 'कीड व रोग ओळखण्यासाठी ८७,०००+ प्रतिमांवर प्रशिक्षित डीप लर्निंग CNN मॉडेल', iconBg: '#f3e8ff', iconColor: '#9333ea', border: '#e9d5ff' },
  { icon: Wifi, title: 'Works Offline', titleMr: 'ऑफलाइन कार्य', desc: 'AI model runs directly on your phone — no internet connection needed in the field', descMr: 'AI मॉडेल थेट तुमच्या फोनवर चालते — शेतात इंटरनेट कनेक्शन आवश्यक नाही', iconBg: '#dbeafe', iconColor: '#2563eb', border: '#bfdbfe' },
  { icon: Globe, title: 'Marathi Support', titleMr: 'मराठी सपोर्ट', desc: 'Complete app interface in Marathi for Maharashtra farmers', descMr: 'महाराष्ट्राच्या शेतकऱ्यांसाठी संपूर्ण मराठी इंटरफेस', iconBg: '#ffedd5', iconColor: '#ea580c', border: '#fed7aa' },
  { icon: Leaf, title: 'Organic Options', titleMr: 'सेंद्रिय पर्याय', desc: 'Always suggests organic treatment alongside chemical options', descMr: 'रासायनिक पर्यायांसोबत नेहमी सेंद्रिय उपचार सुचवते', iconBg: '#dcfce7', iconColor: '#16a34a', border: '#bbf7d0' },
  { icon: Shield, title: '27+ Diseases & 16+ Pests', titleMr: '२७+ रोग व १६+ कीड', desc: "Covers major pests and diseases affecting Maharashtra's key crops with forecasting", descMr: 'महाराष्ट्रातील प्रमुख पिकांवरील कीड व रोगांचा समावेश आणि अंदाज', iconBg: '#fee2e2', iconColor: '#dc2626', border: '#fecaca' },
  { icon: Heart, title: 'Free Forever', titleMr: 'कायम मोफत', desc: 'Completely free for all farmers — no ads, no subscription', descMr: 'सर्व शेतकऱ्यांसाठी पूर्णपणे मोफत — जाहिराती नाही, सबस्क्रिप्शन नाही', iconBg: '#fce7f3', iconColor: '#db2777', border: '#fbcfe8' },
];

const crops = [
  { emoji: '🍅', name: 'Tomato', nameMr: 'टोमॅटो', diseases: 7 },
  { emoji: '🥔', name: 'Potato', nameMr: 'बटाटा', diseases: 4 },
  { emoji: '🍇', name: 'Grape', nameMr: 'द्राक्ष', diseases: 4 },
  { emoji: '🌿', name: 'Cotton', nameMr: 'कापूस', diseases: 5 },
  { emoji: '🫘', name: 'Soybean', nameMr: 'सोयाबीन', diseases: 3 },
  { emoji: '🌾', name: 'Sugarcane', nameMr: 'ऊस', diseases: 4 },
];

const techStack = [
  { name: 'React + TypeScript', desc: 'Frontend Framework' },
  { name: 'TensorFlow.js', desc: 'ML Model Runtime' },
  { name: 'MobileNetV2 CNN', desc: 'Crop & Disease Classification' },
  { name: 'Gemini Vision API', desc: 'AI Treatment Analysis' },
  { name: 'CSS Modules + Tailwind', desc: 'Styling' },
  { name: 'Google TTS', desc: 'Voice/Speech Output' },
  { name: 'PWA', desc: 'Installable App' },
  { name: 'Geolocation API', desc: 'Weather & Location' },
  { name: 'LocalStorage', desc: 'Scan History' },
  { name: 'Vite', desc: 'Build Tool' },
];

export default function AboutPage() {
  const { t, lang } = useLang();

  return (
    <div className={s.page}>
      <div className={s.container}>
        {/* Hero */}
        <div className={s.heroCard}>
          <div className={s.heroBgBlob1} />
          <div className={s.heroBgBlob2} />
          <div className={s.heroInner}>
            <span className={s.heroEmoji}>🌾</span>
            <h2 className={s.heroTitle}>{t('appName')}</h2>
            <p className={s.heroSubtitle}>{t('tagline')}</p>
            <p className={s.heroDesc}>{t('aboutDesc')}</p>
            <div className={s.heroBadges}>
              <span className={s.heroBadge}>v1.0.0</span>
              <span className={s.heroBadge}>Team KrishiTech</span>
            </div>
          </div>
        </div>

        {/* Features */}
        <h3 className={s.sectionTitle}>{lang === 'mr' ? 'वैशिष्ट्ये' : 'Features'}</h3>
        <div className={s.featuresGrid}>
          {features.map((f, i) => (
            <div key={i} className={s.featureCard} style={{ borderColor: f.border }}>
              <div className={s.featureIconWrap} style={{ background: f.iconBg, color: f.iconColor }}>
                <f.icon size={22} />
              </div>
              <h4 className={s.featureTitle}>{lang === 'mr' ? f.titleMr : f.title}</h4>
              <p className={s.featureDesc}>{lang === 'mr' ? f.descMr : f.desc}</p>
            </div>
          ))}
        </div>

        {/* Crops + Tech Stack */}
        <div className={s.twoCol}>
          <div>
            <h3 className={s.sectionTitle}>{t('supportedCrops')}</h3>
            <div className={s.listCard}>
              {crops.map((crop, i) => (
                <div key={i} className={s.listItem}>
                  <div className={s.listItemLeft}>
                    <span className={s.cropEmoji}>{crop.emoji}</span>
                    <span className={s.cropName}>{lang === 'mr' ? crop.nameMr : crop.name}</span>
                  </div>
                  <span className={s.listBadge}>{crop.diseases} {lang === 'mr' ? 'रोग' : 'diseases'}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={s.secondCol}>
            <h3 className={s.sectionTitle}>{lang === 'mr' ? 'तंत्रज्ञान' : 'Tech Stack'}</h3>
            <div className={s.listCard}>
              {techStack.map((tech, i) => (
                <div key={i} className={s.listItem}>
                  <span className={s.techName}>{tech.name}</span>
                  <span className={s.techDesc}>{tech.desc}</span>
                </div>
              ))}
            </div>

            <div className={s.openSourceCard}>
              <div className={s.openSourceHeader}>
                <Github size={20} style={{ color: '#15803d' }} />
                <span className={s.openSourceTitle}>Open Source</span>
              </div>
              <p className={s.openSourceDesc}>
                Built for Pune Agri Hackathon 2026. Designed to help Maharashtra's farmers protect their crops using AI technology.
              </p>
              <div className={s.openSourceLink}>
                <ExternalLink size={14} />
                <span>puneagrihackathon.i4c.in</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
