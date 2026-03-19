export interface WeatherData {
  temp: number;
  humidity: number;
  description: string;
  icon: string;
  city: string;
  windSpeed: number;
}

export interface DiseaseRisk {
  crop: string;
  cropMr: string;
  disease: string;
  diseaseMr: string;
  risk: 'low' | 'medium' | 'high';
  reason: string;
  reasonMr: string;
}

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY || '';

export async function getWeather(lat: number, lon: number): Promise<WeatherData> {
  if (API_KEY) {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
    );
    const data = await res.json();
    return {
      temp: Math.round(data.main.temp),
      humidity: data.main.humidity,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
      city: data.name,
      windSpeed: data.wind.speed,
    };
  }

  // Demo/fallback weather data for Pune region
  return {
    temp: 28 + Math.round(Math.random() * 6),
    humidity: 65 + Math.round(Math.random() * 20),
    description: 'partly cloudy',
    icon: '02d',
    city: 'Pune',
    windSpeed: 3.5,
  };
}

export function calculateDiseaseRisks(weather: WeatherData): DiseaseRisk[] {
  const risks: DiseaseRisk[] = [];
  const { temp, humidity } = weather;

  // Tomato Late Blight: cool + humid
  if (temp < 25 && humidity > 80) {
    risks.push({ crop: 'Tomato', cropMr: 'टोमॅटो', disease: 'Late Blight', diseaseMr: 'उशीरा करपा', risk: 'high', reason: 'Cool temperature + high humidity favors Phytophthora', reasonMr: 'थंड तापमान + जास्त आर्द्रता फायटोफ्थोरासाठी अनुकूल' });
  } else if (temp < 28 && humidity > 70) {
    risks.push({ crop: 'Tomato', cropMr: 'टोमॅटो', disease: 'Late Blight', diseaseMr: 'उशीरा करपा', risk: 'medium', reason: 'Moderate conditions may favor Late Blight', reasonMr: 'मध्यम परिस्थिती करप्यासाठी अनुकूल असू शकते' });
  }

  // Tomato Early Blight: warm + humid
  if (temp > 25 && temp < 35 && humidity > 60) {
    risks.push({ crop: 'Tomato', cropMr: 'टोमॅटो', disease: 'Early Blight', diseaseMr: 'करपा', risk: humidity > 80 ? 'high' : 'medium', reason: 'Warm humid conditions favor Alternaria', reasonMr: 'उबदार आर्द्र परिस्थिती अल्टरनेरियासाठी अनुकूल' });
  }

  // Grape Downy Mildew: humid + moderate temp
  if (humidity > 75 && temp > 18 && temp < 30) {
    risks.push({ crop: 'Grape', cropMr: 'द्राक्ष', disease: 'Downy Mildew', diseaseMr: 'दावण्या', risk: humidity > 85 ? 'high' : 'medium', reason: 'High humidity + moderate temperature ideal for downy mildew', reasonMr: 'जास्त आर्द्रता + मध्यम तापमान दावण्यासाठी आदर्श' });
  }

  // Cotton Bacterial Blight: warm + humid + rain
  if (temp > 25 && humidity > 70) {
    risks.push({ crop: 'Cotton', cropMr: 'कापूस', disease: 'Bacterial Blight', diseaseMr: 'जिवाणूजन्य करपा', risk: humidity > 85 ? 'high' : 'medium', reason: 'Warm humid weather spreads bacterial blight', reasonMr: 'उबदार आर्द्र हवामान जिवाणूजन्य करपा पसरवते' });
  }

  // Soybean Rust: humid + moderate temp
  if (humidity > 75 && temp > 20 && temp < 30) {
    risks.push({ crop: 'Soybean', cropMr: 'सोयाबीन', disease: 'Rust', diseaseMr: 'तांबेरा', risk: humidity > 85 ? 'high' : 'medium', reason: 'Prolonged humidity favors rust development', reasonMr: 'दीर्घकालीन आर्द्रता तांबेऱ्यास अनुकूल' });
  }

  // Potato Late Blight
  if (temp > 15 && temp < 25 && humidity > 80) {
    risks.push({ crop: 'Potato', cropMr: 'बटाटा', disease: 'Late Blight', diseaseMr: 'उशीरा करपा', risk: 'high', reason: 'Cool wet conditions are ideal for potato blight', reasonMr: 'थंड ओलसर परिस्थिती बटाटा करप्यासाठी आदर्श' });
  }

  // Sugarcane Red Rot: waterlogged + humid
  if (humidity > 80 && temp > 25) {
    risks.push({ crop: 'Sugarcane', cropMr: 'ऊस', disease: 'Red Rot', diseaseMr: 'तांबडा कुज', risk: 'medium', reason: 'High humidity can promote red rot in sugarcane', reasonMr: 'जास्त आर्द्रता उसातील तांबड्या कुजाला प्रोत्साहन देऊ शकते' });
  }

  // If no specific risks, add a general low risk
  if (risks.length === 0) {
    risks.push({ crop: 'General', cropMr: 'सामान्य', disease: 'Low Risk', diseaseMr: 'कमी धोका', risk: 'low', reason: 'Current weather conditions are not highly favorable for major diseases', reasonMr: 'सध्याचे हवामान प्रमुख रोगांसाठी अत्यंत अनुकूल नाही' });
  }

  return risks.sort((a, b) => {
    const order = { high: 0, medium: 1, low: 2 };
    return order[a.risk] - order[b.risk];
  });
}
