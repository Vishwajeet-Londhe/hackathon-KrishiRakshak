import { useNavigate, useLocation } from 'react-router-dom';
import { Home, ScanLine, Clock, Info, Landmark, Bug } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import styles from './Header.module.css';

const navItems = [
  { path: '/', icon: Home, labelKey: 'home' as const },
  { path: '/scan', icon: ScanLine, labelKey: 'scan' as const },
  { path: '/history', icon: Clock, labelKey: 'history' as const },
  { path: '/schemes', icon: Landmark, labelKey: 'schemes' as const },
  { path: '/diseases', icon: Bug, labelKey: 'diseaseInfo' as const },
  { path: '/about', icon: Info, labelKey: 'info' as const },
];

export default function Header() {
  const { lang, setLang, t } = useLang();
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <header className={styles.header}>
      <div className={styles.logo} onClick={() => navigate('/')}>
        <img src="/logo.svg" alt="Logo" className={styles.logoIcon} />
        <div>
          <h1 className={styles.logoTitle}>{t('appName')}</h1>
          <p className={styles.logoSubtitle}>{t('tagline')}</p>
        </div>
      </div>

      <nav className={styles.desktopNav}>
        {navItems.map(({ path, icon: Icon, labelKey }) => {
          const isActive = location.pathname === path;
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className={`${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
            >
              <Icon size={18} strokeWidth={isActive ? 2.5 : 2} />
              {t(labelKey)}
            </button>
          );
        })}
      </nav>

      <button className={styles.langBtn} onClick={() => setLang(lang === 'en' ? 'mr' : 'en')}>
        {lang === 'en' ? 'मराठी' : 'English'}
      </button>
    </header>
  );
}
