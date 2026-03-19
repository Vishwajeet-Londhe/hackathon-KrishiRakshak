import { useLocation, useNavigate } from 'react-router-dom';
import { Home, ScanLine, Clock, Landmark } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import styles from './BottomNav.module.css';

const navItems = [
  { path: '/', icon: Home, labelKey: 'home' as const },
  { path: '/scan', icon: ScanLine, labelKey: 'scan' as const },
  { path: '/history', icon: Clock, labelKey: 'history' as const },
  { path: '/schemes', icon: Landmark, labelKey: 'schemes' as const },
];

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useLang();

  if (location.pathname.startsWith('/result')) return null;

  return (
    <nav className={styles.nav}>
      <div className={styles.navInner}>
        {navItems.map(({ path, icon: Icon, labelKey }) => {
          const isActive = location.pathname === path;
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className={`${styles.navBtn} ${isActive ? styles.navBtnActive : ''}`}
            >
              <Icon size={22} strokeWidth={isActive ? 2.5 : 1.5} />
              <span className={`${styles.navLabel} ${isActive ? styles.navLabelActive : ''}`}>
                {t(labelKey)}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
