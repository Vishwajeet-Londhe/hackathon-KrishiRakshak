export interface Scheme {
  id: string;
  name: string;
  nameMr: string;
  description: string;
  descriptionMr: string;
  benefits: string;
  benefitsMr: string;
  icon: string;
  color: string;
  bg: string;
}

export const schemes: Scheme[] = [
  {
    id: 'pmkisan',
    name: 'PM-KISAN',
    nameMr: 'पीएम-किसान',
    description: 'Direct income support of ₹6,000 per year to farmer families in three installments.',
    descriptionMr: 'शेतकरी कुटुंबांना तीन हप्त्यांमध्ये दरवर्षी ₹६,००० थेट उत्पन्न सहाय्य.',
    benefits: '₹6,000/year direct to bank account',
    benefitsMr: '₹६,०००/वर्ष थेट बँक खात्यात',
    icon: '💰',
    color: '#15803d',
    bg: '#f0fdf4',
  },
  {
    id: 'pmfby',
    name: 'PM Fasal Bima Yojana',
    nameMr: 'पीएम फसल बीमा योजना',
    description: 'Crop insurance scheme covering losses from natural calamities, pests, and diseases.',
    descriptionMr: 'नैसर्गिक आपत्ती, कीटक आणि रोगांमुळे होणाऱ्या नुकसानीचे पीक विमा योजना.',
    benefits: 'Premium: 2% Kharif, 1.5% Rabi crops',
    benefitsMr: 'प्रीमियम: २% खरीप, १.५% रबी पिके',
    icon: '🛡️',
    color: '#2563eb',
    bg: '#eff6ff',
  },
  {
    id: 'kcc',
    name: 'Kisan Credit Card',
    nameMr: 'किसान क्रेडिट कार्ड',
    description: 'Easy credit facility for farmers to meet agricultural expenses at low interest rates.',
    descriptionMr: 'कमी व्याजदरात कृषी खर्च भागवण्यासाठी शेतकऱ्यांना सुलभ कर्ज सुविधा.',
    benefits: 'Up to ₹3 lakh at 4% interest',
    benefitsMr: '₹३ लाखांपर्यंत ४% व्याजावर',
    icon: '💳',
    color: '#9333ea',
    bg: '#faf5ff',
  },
  {
    id: 'shc',
    name: 'Soil Health Card',
    nameMr: 'मृदा आरोग्य पत्रिका',
    description: 'Free soil testing and health card to help farmers use right fertilizers.',
    descriptionMr: 'योग्य खतांचा वापर करण्यासाठी मोफत माती परीक्षण आणि आरोग्य पत्रिका.',
    benefits: 'Free soil testing + fertilizer recommendation',
    benefitsMr: 'मोफत माती परीक्षण + खत शिफारस',
    icon: '🧪',
    color: '#ea580c',
    bg: '#fff7ed',
  },
  {
    id: 'shetkari',
    name: 'Shetkari Sanman Yojana',
    nameMr: 'शेतकरी सन्मान योजना',
    description: 'Maharashtra state scheme providing ₹6,000/year to farmers with up to 2 hectares.',
    descriptionMr: 'महाराष्ट्र राज्य योजना — २ हेक्टरपर्यंत शेतकऱ्यांना ₹६,०००/वर्ष.',
    benefits: '₹6,000/year (Maharashtra farmers)',
    benefitsMr: '₹६,०००/वर्ष (महाराष्ट्र शेतकरी)',
    icon: '🏛️',
    color: '#dc2626',
    bg: '#fef2f2',
  },
  {
    id: 'enam',
    name: 'e-NAM (Online Mandi)',
    nameMr: 'ई-नाम (ऑनलाइन मंडी)',
    description: 'National online market platform for selling agricultural produce at best prices.',
    descriptionMr: 'कृषी उत्पादने सर्वोत्तम भावात विकण्यासाठी राष्ट्रीय ऑनलाइन बाजार व्यासपीठ.',
    benefits: 'Better prices, transparent bidding',
    benefitsMr: 'चांगले भाव, पारदर्शक बोली',
    icon: '🏪',
    color: '#0891b2',
    bg: '#ecfeff',
  },
  {
    id: 'pkvy',
    name: 'Paramparagat Krishi Vikas',
    nameMr: 'परंपरागत कृषी विकास योजना',
    description: 'Promotes organic farming with financial support of ₹50,000/hectare over 3 years.',
    descriptionMr: '३ वर्षांत ₹५०,०००/हेक्टर आर्थिक सहाय्यासह सेंद्रिय शेतीला प्रोत्साहन.',
    benefits: '₹50,000/hectare for organic farming',
    benefitsMr: 'सेंद्रिय शेतीसाठी ₹५०,०००/हेक्टर',
    icon: '🌱',
    color: '#16a34a',
    bg: '#f0fdf4',
  },
  {
    id: 'nmsa',
    name: 'Micro Irrigation Subsidy',
    nameMr: 'सूक्ष्म सिंचन अनुदान',
    description: 'Subsidy on drip and sprinkler irrigation systems for water conservation.',
    descriptionMr: 'पाणी बचतीसाठी ठिबक आणि तुषार सिंचन प्रणालीवर अनुदान.',
    benefits: 'Up to 55% subsidy on drip irrigation',
    benefitsMr: 'ठिबक सिंचनावर ५५% पर्यंत अनुदान',
    icon: '💧',
    color: '#2563eb',
    bg: '#eff6ff',
  },
];

export const helplines = [
  { name: 'Kisan Call Centre', nameMr: 'किसान कॉल सेंटर', number: '1800-180-1551', icon: '📞', desc: '24x7 free helpline', descMr: '२४x७ मोफत हेल्पलाइन' },
  { name: 'PM-KISAN Helpline', nameMr: 'पीएम-किसान हेल्पलाइन', number: '011-24300606', icon: '💰', desc: 'PM-KISAN related queries', descMr: 'पीएम-किसान संबंधित प्रश्न' },
  { name: 'Crop Insurance', nameMr: 'पीक विमा', number: '1800-200-7710', icon: '🛡️', desc: 'PMFBY crop insurance', descMr: 'पीएमएफबीवाय पीक विमा' },
  { name: 'Maharashtra Agri Dept', nameMr: 'महाराष्ट्र कृषी विभाग', number: '020-26123456', icon: '🏛️', desc: 'State agriculture department', descMr: 'राज्य कृषी विभाग' },
];
