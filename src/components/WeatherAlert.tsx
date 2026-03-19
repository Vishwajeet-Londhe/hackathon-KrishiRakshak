import { useEffect, useState } from 'react';
import { useLang } from '../context/LanguageContext';
import { getWeather, calculateDiseaseRisks, type WeatherData, type DiseaseRisk } from '../utils/weatherApi';
import s from './WeatherAlert.module.css';

export default function WeatherAlert() {
  const { lang } = useLang();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [risks, setRisks] = useState<DiseaseRisk[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchWeather() {
      try {
        let lat = 18.52, lon = 73.85; // Default: Pune
        if ('geolocation' in navigator) {
          try {
            const pos = await new Promise<GeolocationPosition>((resolve, reject) =>
              navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 5000 })
            );
            lat = pos.coords.latitude;
            lon = pos.coords.longitude;
          } catch { /* use default Pune coordinates */ }
        }
        const data = await getWeather(lat, lon);
        setWeather(data);
        setRisks(calculateDiseaseRisks(data));
      } catch {
        // Fallback
        const fallback: WeatherData = { temp: 30, humidity: 72, description: 'partly cloudy', icon: '02d', city: 'Pune', windSpeed: 3 };
        setWeather(fallback);
        setRisks(calculateDiseaseRisks(fallback));
      } finally {
        setLoading(false);
      }
    }
    fetchWeather();
  }, []);

  if (loading) {
    return (
      <div className={s.card}>
        <div className={s.loading}>
          {lang === 'mr' ? 'हवामान डेटा लोड करत आहे...' : 'Loading weather data...'}
        </div>
      </div>
    );
  }

  if (!weather) return null;

  const isMr = lang === 'mr';

  return (
    <div className={s.card}>
      <div className={s.header}>
        <div className={s.headerLeft}>
          <span className={s.headerIcon}>🌤️</span>
          <div>
            <div className={s.headerTitle}>
              {isMr ? 'कीड व रोग धोका अंदाज' : 'Pest & Disease Risk Forecast'}
            </div>
            <div className={s.headerCity}>📍 {weather.city}</div>
          </div>
        </div>
        <div className={s.weatherInfo}>
          <div>
            <div className={s.temp}>{weather.temp}°C</div>
            <div className={s.humidity}>💧 {weather.humidity}%</div>
          </div>
        </div>
      </div>

      <div className={s.risks}>
        {risks.slice(0, 4).map((risk, i) => (
          <div key={i} className={s.riskItem}>
            <div className={`${s.riskDot} ${risk.risk === 'high' ? s.riskHigh : risk.risk === 'medium' ? s.riskMedium : s.riskLow}`} />
            <div className={s.riskInfo}>
              <div className={s.riskCrop}>
                {isMr ? risk.cropMr : risk.crop} — {isMr ? risk.diseaseMr : risk.disease}
              </div>
              <div className={s.riskDisease}>{isMr ? risk.reasonMr : risk.reason}</div>
            </div>
            <span className={`${s.riskBadge} ${risk.risk === 'high' ? s.riskBadgeHigh : risk.risk === 'medium' ? s.riskBadgeMedium : s.riskBadgeLow}`}>
              {risk.risk === 'high' ? (isMr ? 'जास्त' : 'HIGH') : risk.risk === 'medium' ? (isMr ? 'मध्यम' : 'MED') : (isMr ? 'कमी' : 'LOW')}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
