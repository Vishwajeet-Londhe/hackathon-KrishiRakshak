import { useLang } from '../context/LanguageContext';
import { schemes, helplines } from '../data/schemes';
import { callHelpline } from '../utils/share';
import s from './SchemesPage.module.css';

export default function SchemesPage() {
  const { lang } = useLang();
  const isMr = lang === 'mr';

  return (
    <div className={s.page}>
      <div className={s.container}>
        <h2 className={s.title}>{isMr ? '🏛️ सरकारी योजना' : '🏛️ Government Schemes'}</h2>
        <p className={s.subtitle}>
          {isMr ? 'महाराष्ट्रातील शेतकऱ्यांसाठी प्रमुख सरकारी योजना' : 'Key government schemes for Maharashtra farmers'}
        </p>

        <div className={s.grid}>
          {schemes.map((scheme) => (
            <div key={scheme.id} className={s.card}>
              <div className={s.cardHeader}>
                <div className={s.cardIcon} style={{ background: scheme.bg }}>
                  {scheme.icon}
                </div>
                <h3 className={s.cardName} style={{ color: scheme.color }}>
                  {isMr ? scheme.nameMr : scheme.name}
                </h3>
              </div>
              <p className={s.cardDesc}>{isMr ? scheme.descriptionMr : scheme.description}</p>
              <span className={s.cardBenefit} style={{ background: scheme.bg, color: scheme.color }}>
                {isMr ? scheme.benefitsMr : scheme.benefits}
              </span>
            </div>
          ))}
        </div>

        {/* Helplines */}
        <div className={s.helpSection}>
          <h2 className={s.title}>{isMr ? '📞 हेल्पलाइन क्रमांक' : '📞 Helpline Numbers'}</h2>
          <p className={s.subtitle}>
            {isMr ? 'एका क्लिकवर कॉल करा' : 'One-tap call for assistance'}
          </p>

          <div className={s.helpGrid}>
            {helplines.map((h, i) => (
              <a
                key={i}
                className={s.helpCard}
                href={`tel:${h.number}`}
                onClick={(e) => { e.preventDefault(); callHelpline(h.number); }}
              >
                <span className={s.helpIcon}>{h.icon}</span>
                <div>
                  <div className={s.helpName}>{isMr ? h.nameMr : h.name}</div>
                  <div className={s.helpNumber}>{h.number}</div>
                  <div className={s.helpDesc}>{isMr ? h.descMr : h.desc}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
