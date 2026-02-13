"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

type Language = "en" | "ta"

interface Translations {
  [key: string]: {
    en: string
    ta: string
  }
}

export const translations: Translations = {
  // Navigation
  home: { en: "Home", ta: "முகப்பு" },
  transportation: { en: "Transportation", ta: "போக்குவரத்து" },
  markets: { en: "Markets & Factories", ta: "சந்தைகள் & தொழிற்சாலைகள்" },
  cropAlerts: { en: "Crop Alerts", ta: "பயிர் எச்சரிக்கைகள்" },
  priceAnalytics: { en: "Price Analytics", ta: "விலை பகுப்பாய்வு" },
  photoUpload: { en: "Photo Upload", ta: "புகைப்பட பதிவேற்றம்" },
  
  // Home
  welcome: { en: "Welcome, Farmer!", ta: "வரவேற்கிறோம், விவசாயி!" },
  smartAssistant: { en: "AI Smart Farm Market Assistant", ta: "AI ஸ்மார்ட் பண்ணை சந்தை உதவியாளர்" },
  findBestRoute: { en: "Find Best Route", ta: "சிறந்த வழியை கண்டறியுங்கள்" },
  viewMarkets: { en: "View Markets", ta: "சந்தைகளை பார்க்க" },
  uploadCropPhoto: { en: "Upload Crop Photo", ta: "பயிர் புகைப்படத்தை பதிவேற்றவும்" },
  checkAlerts: { en: "Check Alerts", ta: "எச்சரிக்கைகளை சரிபார்க்கவும்" },
  viewAnalytics: { en: "View Analytics", ta: "பகுப்பாய்வை பார்க்க" },
  
  // Transportation
  routeAssistant: { en: "Smart Route Assistant", ta: "ஸ்மார்ட் வழி உதவியாளர்" },
  yourLocation: { en: "Your Location", ta: "உங்கள் இருப்பிடம்" },
  destination: { en: "Destination", ta: "சேரிடம்" },
  findRoute: { en: "Find Route", ta: "வழியை கண்டறியுங்கள்" },
  estimatedTime: { en: "Estimated Time", ta: "மதிப்பிடப்பட்ட நேரம்" },
  estimatedFuel: { en: "Estimated Fuel Cost", ta: "மதிப்பிடப்பட்ட எரிபொருள் செலவு" },
  distance: { en: "Distance", ta: "தூரம்" },
  sharedTransport: { en: "Shared Transport Mode", ta: "பகிரப்பட்ட போக்குவரத்து முறை" },
  nearbyFarmers: { en: "Nearby Farmers", ta: "அருகிலுள்ள விவசாயிகள்" },
  lowerCost: { en: "Lower Transportation Cost", ta: "குறைந்த போக்குவரத்து செலவு" },
  avoidsDamagedRoads: { en: "Avoids Damaged Roads", ta: "சேதமடைந்த சாலைகளை தவிர்க்கிறது" },
  safestRoute: { en: "Safest Route", ta: "பாதுகாப்பான வழி" },
  shortestRoute: { en: "Shortest Route", ta: "குறுகிய வழி" },
  
  // Markets
  nearbyMarkets: { en: "Nearby Markets", ta: "அருகிலுள்ள சந்தைகள்" },
  nearbyFactories: { en: "Nearby Factories", ta: "அருகிலுள்ள தொழிற்சாலைகள்" },
  noMarketsNearby: { en: "No markets nearby. Check local factories instead!", ta: "அருகில் சந்தைகள் இல்லை. உள்ளூர் தொழிற்சாலைகளை பாருங்கள்!" },
  callNow: { en: "Call Now", ta: "இப்போது அழைக்கவும்" },
  getDirections: { en: "Get Directions", ta: "வழிகளை பெறுங்கள்" },
  
  // Photo Upload
  geoTaggedUpload: { en: "Geo-Tagged Crop Photo", ta: "புவி-குறியிடப்பட்ட பயிர் புகைப்படம்" },
  takePhoto: { en: "Take Photo", ta: "புகைப்படம் எடு" },
  uploadPhoto: { en: "Upload Photo", ta: "புகைப்படத்தை பதிவேற்றவும்" },
  locationCaptured: { en: "Location Captured", ta: "இருப்பிடம் பதிவு செய்யப்பட்டது" },
  uploadTime: { en: "Upload Time", ta: "பதிவேற்ற நேரம்" },
  buildsBuyerTrust: { en: "Builds Buyer Trust", ta: "வாங்குபவர் நம்பிக்கையை உருவாக்குகிறது" },
  
  // Crop Alerts
  harvestingSignal: { en: "AI Harvesting Signal", ta: "AI அறுவடை சிக்னல்" },
  marketDemand: { en: "Market Demand", ta: "சந்தை தேவை" },
  high: { en: "High", ta: "அதிகம்" },
  medium: { en: "Medium", ta: "நடுத்தரம்" },
  low: { en: "Low", ta: "குறைவு" },
  sellNow: { en: "Sell Now!", ta: "இப்போது விற்கவும்!" },
  wait2to3Days: { en: "Wait 2-3 days", ta: "2-3 நாட்கள் காத்திருங்கள்" },
  holdForBetterPrice: { en: "Hold for better price", ta: "சிறந்த விலைக்காக காத்திருங்கள்" },
  subscribeAlerts: { en: "Subscribe to Alerts", ta: "எச்சரிக்கைகளுக்கு பதிவு செய்யுங்கள்" },
  dailyPriceUpdates: { en: "Daily Price Updates", ta: "தினசரி விலை புதுப்பிப்புகள்" },
  
  // Analytics
  futurePriceTrends: { en: "Future Price Trends", ta: "எதிர்கால விலை போக்குகள்" },
  increasing: { en: "Increasing", ta: "அதிகரிக்கிறது" },
  stable: { en: "Stable", ta: "நிலையானது" },
  decreasing: { en: "Decreasing", ta: "குறைகிறது" },
  next7Days: { en: "Next 7 Days", ta: "அடுத்த 7 நாட்கள்" },
  next14Days: { en: "Next 14 Days", ta: "அடுத்த 14 நாட்கள்" },
  approximatePrediction: { en: "Note: Predictions are approximate", ta: "குறிப்பு: கணிப்புகள் தோராயமானவை" },
  
  // Common
  selectCrop: { en: "Select Crop", ta: "பயிரை தேர்ந்தெடுக்கவும்" },
  rice: { en: "Rice", ta: "அரிசி" },
  wheat: { en: "Wheat", ta: "கோதுமை" },
  tomato: { en: "Tomato", ta: "தக்காளி" },
  onion: { en: "Onion", ta: "வெங்காயம்" },
  potato: { en: "Potato", ta: "உருளைக்கிழங்கு" },
  sugarcane: { en: "Sugarcane", ta: "கரும்பு" },
  cotton: { en: "Cotton", ta: "பருத்தி" },
  back: { en: "Back", ta: "பின்செல்" },
  
  // Footer
  footerMessage: { en: "Helping farmers reduce transport cost, improve selling price and reduce wastage", ta: "விவசாயிகளுக்கு போக்குவரத்து செலவைக் குறைக்கவும், விற்பனை விலையை மேம்படுத்தவும், விரயத்தைக் குறைக்கவும் உதவுகிறது" },
  
  // Language
  language: { en: "Language", ta: "மொழி" },
  english: { en: "English", ta: "ஆங்கிலம்" },
  tamil: { en: "Tamil", ta: "தமிழ்" },
  
  // Weather
  weatherForecast: { en: "Weather Forecast", ta: "வானிலை முன்னறிவிப்பு" },
  harvestWeather: { en: "Plan harvesting with weather", ta: "வானிலையுடன் அறுவடையை திட்டமிடுங்கள்" },
  
  // AI Assistant
  aiAssistant: { en: "AI Assistant", ta: "AI உதவியாளர்" },
  askQuestion: { en: "Ask a question...", ta: "ஒரு கேள்வி கேளுங்கள்..." },
  speakNow: { en: "Speak now...", ta: "இப்போது பேசுங்கள்..." },
  listening: { en: "Listening...", ta: "கேட்கிறேன்..." },
  thinking: { en: "Thinking...", ta: "சிந்திக்கிறேன்..." },
  tapToSpeak: { en: "Tap mic to speak", ta: "பேச மைக்கை தட்டுங்கள்" },
  voiceNotSupported: { en: "Voice not supported in this browser", ta: "இந்த உலாவியில் குரல் ஆதரிக்கப்படவில்லை" },
}

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")

  const t = (key: string): string => {
    if (translations[key]) {
      return translations[key][language]
    }
    return key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
