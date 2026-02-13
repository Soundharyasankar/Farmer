"use client"

import { useState, useEffect } from "react"
import { useLanguage } from "@/lib/language-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowLeft, 
  Cloud, 
  CloudRain, 
  Sun, 
  CloudSun, 
  Wind, 
  Droplets,
  Thermometer,
  Sprout,
  AlertTriangle,
  CheckCircle2,
  Calendar
} from "lucide-react"

interface WeatherPageProps {
  onBack: () => void
}

interface WeatherDay {
  date: string
  dayName: string
  condition: "sunny" | "cloudy" | "partly-cloudy" | "rainy" | "heavy-rain"
  tempHigh: number
  tempLow: number
  humidity: number
  windSpeed: number
  rainfall: number
  harvestAdvice: "good" | "caution" | "avoid"
}

const weatherIcons = {
  sunny: Sun,
  cloudy: Cloud,
  "partly-cloudy": CloudSun,
  rainy: CloudRain,
  "heavy-rain": CloudRain
}

export function WeatherPage({ onBack }: WeatherPageProps) {
  const { language, t } = useLanguage()
  const [selectedCrop, setSelectedCrop] = useState("rice")
  const [location, setLocation] = useState<{ lat: number; lon: number } | null>(null)
  const [forecast, setForecast] = useState<WeatherDay[]>([])

  const crops = [
    { id: "rice", en: "Rice", ta: "அரிசி" },
    { id: "wheat", en: "Wheat", ta: "கோதுமை" },
    { id: "tomato", en: "Tomato", ta: "தக்காளி" },
    { id: "onion", en: "Onion", ta: "வெங்காயம்" },
    { id: "sugarcane", en: "Sugarcane", ta: "கரும்பு" },
    { id: "cotton", en: "Cotton", ta: "பருத்தி" },
    { id: "cabbage", en: "Cabbage", ta: "முட்டைகோசு" }
  ]

  const translations = {
    weatherForecast: { en: "Weather Forecast", ta: "வானிலை முன்னறிவிப்பு" },
    forHarvesting: { en: "for Harvesting", ta: "அறுவடைக்கு" },
    next7Days: { en: "Next 7 Days", ta: "அடுத்த 7 நாட்கள்" },
    selectCrop: { en: "Select your crop", ta: "உங்கள் பயிரை தேர்வு செய்யுங்கள்" },
    temperature: { en: "Temperature", ta: "வெப்பநிலை" },
    humidity: { en: "Humidity", ta: "ஈரப்பதம்" },
    wind: { en: "Wind", ta: "காற்று" },
    rainfall: { en: "Rainfall", ta: "மழை" },
    harvestAdvice: { en: "Harvest Advice", ta: "அறுவடை ஆலோசனை" },
    goodToHarvest: { en: "Good to harvest", ta: "அறுவடை செய்யலாம்" },
    proceedWithCaution: { en: "Proceed with caution", ta: "எச்சரிக்கையுடன் செயல்படுங்கள்" },
    avoidHarvesting: { en: "Avoid harvesting", ta: "அறுவடையை தவிர்க்கவும்" },
    bestDaysToHarvest: { en: "Best Days to Harvest", ta: "அறுவடைக்கு சிறந்த நாட்கள்" },
    weatherAlert: { en: "Weather Alert", ta: "வானிலை எச்சரிக்கை" },
    noRainExpected: { en: "No heavy rain expected", ta: "கனமழை எதிர்பார்க்கப்படவில்லை" },
    rainExpected: { en: "Rain expected - plan accordingly", ta: "மழை எதிர்பார்க்கப்படுகிறது - அதற்கேற்ப திட்டமிடுங்கள்" },
    sunny: { en: "Sunny", ta: "வெயில்" },
    cloudy: { en: "Cloudy", ta: "மேகமூட்டம்" },
    partlyCloudy: { en: "Partly Cloudy", ta: "ஓரளவு மேகமூட்டம்" },
    rainy: { en: "Rainy", ta: "மழை" },
    heavyRain: { en: "Heavy Rain", ta: "கனமழை" }
  }

  const getTranslation = (key: keyof typeof translations) => {
    return translations[key][language]
  }

  const getConditionText = (condition: string) => {
    const conditionMap: Record<string, { en: string; ta: string }> = {
      sunny: translations.sunny,
      cloudy: translations.cloudy,
      "partly-cloudy": translations.partlyCloudy,
      rainy: translations.rainy,
      "heavy-rain": translations.heavyRain
    }
    return conditionMap[condition]?.[language] || condition
  }

  useEffect(() => {
    // Get user location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lon: position.coords.longitude
          })
        },
        () => {
          // Default to Tamil Nadu center
          setLocation({ lat: 11.1271, lon: 78.6569 })
        }
      )
    }
  }, [])

  useEffect(() => {
    // Generate mock forecast data based on crop and location
    generateForecast()
  }, [selectedCrop, location])

  const generateForecast = () => {
    const conditions: WeatherDay["condition"][] = ["sunny", "partly-cloudy", "cloudy", "rainy", "heavy-rain"]
    const dayNames = language === "ta"
      ? ["ஞாயிறு", "திங்கள்", "செவ்வாய்", "புதன்", "வியாழன்", "வெள்ளி", "சனி"]
      : ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]

    const today = new Date()
    const newForecast: WeatherDay[] = []

    for (let i = 0; i < 7; i++) {
      const date = new Date(today)
      date.setDate(today.getDate() + i)
      
      const baseTemp = 28 + Math.random() * 8
      const condition = conditions[Math.floor(Math.random() * conditions.length)]
      const rainfall = condition === "heavy-rain" ? 15 + Math.random() * 20 
                     : condition === "rainy" ? 5 + Math.random() * 10 
                     : 0
      
      let harvestAdvice: "good" | "caution" | "avoid"
      if (condition === "heavy-rain" || rainfall > 15) {
        harvestAdvice = "avoid"
      } else if (condition === "rainy" || rainfall > 5) {
        harvestAdvice = "caution"
      } else {
        harvestAdvice = "good"
      }

      newForecast.push({
        date: date.toLocaleDateString(language === "ta" ? "ta-IN" : "en-IN", { day: "numeric", month: "short" }),
        dayName: dayNames[date.getDay()],
        condition,
        tempHigh: Math.round(baseTemp + Math.random() * 4),
        tempLow: Math.round(baseTemp - 4 - Math.random() * 4),
        humidity: Math.round(60 + Math.random() * 30),
        windSpeed: Math.round(5 + Math.random() * 15),
        rainfall: Math.round(rainfall),
        harvestAdvice
      })
    }

    setForecast(newForecast)
  }

  const goodDays = forecast.filter(d => d.harvestAdvice === "good")
  const hasRainWarning = forecast.some(d => d.condition === "heavy-rain" || d.condition === "rainy")

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-xl font-bold text-foreground">{getTranslation("weatherForecast")}</h1>
          <p className="text-sm text-muted-foreground">{getTranslation("forHarvesting")}</p>
        </div>
      </div>

      {/* Crop Selection */}
      <Card>
        <CardContent className="p-4">
          <label className="text-sm font-medium mb-2 block">{getTranslation("selectCrop")}</label>
          <Select value={selectedCrop} onValueChange={setSelectedCrop}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {crops.map(crop => (
                <SelectItem key={crop.id} value={crop.id}>
                  {crop[language]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Weather Alert */}
      <Card className={hasRainWarning ? "border-destructive bg-destructive/10" : "border-primary bg-primary/10"}>
        <CardContent className="p-4 flex items-center gap-3">
          {hasRainWarning ? (
            <>
              <AlertTriangle className="h-6 w-6 text-destructive" />
              <div>
                <p className="font-medium text-destructive">{getTranslation("weatherAlert")}</p>
                <p className="text-sm text-muted-foreground">{getTranslation("rainExpected")}</p>
              </div>
            </>
          ) : (
            <>
              <CheckCircle2 className="h-6 w-6 text-primary" />
              <div>
                <p className="font-medium text-primary">{getTranslation("noRainExpected")}</p>
                <p className="text-sm text-muted-foreground">
                  {goodDays.length} {getTranslation("bestDaysToHarvest").toLowerCase()}
                </p>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* 7-Day Forecast */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            {getTranslation("next7Days")}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          <div className="space-y-3">
            {forecast.map((day, idx) => {
              const WeatherIcon = weatherIcons[day.condition]
              return (
                <div 
                  key={idx} 
                  className={`p-3 rounded-lg border ${
                    day.harvestAdvice === "good" 
                      ? "bg-primary/5 border-primary/30" 
                      : day.harvestAdvice === "avoid"
                      ? "bg-destructive/5 border-destructive/30"
                      : "bg-muted border-border"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <WeatherIcon className={`h-8 w-8 ${
                        day.condition === "sunny" ? "text-yellow-500" 
                        : day.condition === "heavy-rain" || day.condition === "rainy" ? "text-blue-500"
                        : "text-gray-500"
                      }`} />
                      <div>
                        <p className="font-medium">{day.dayName}</p>
                        <p className="text-xs text-muted-foreground">{day.date}</p>
                      </div>
                    </div>
                    <Badge 
                      variant={day.harvestAdvice === "good" ? "default" : day.harvestAdvice === "avoid" ? "destructive" : "secondary"}
                    >
                      {day.harvestAdvice === "good" ? (
                        <><Sprout className="h-3 w-3 mr-1" />{getTranslation("goodToHarvest")}</>
                      ) : day.harvestAdvice === "avoid" ? (
                        <><AlertTriangle className="h-3 w-3 mr-1" />{getTranslation("avoidHarvesting")}</>
                      ) : (
                        <><AlertTriangle className="h-3 w-3 mr-1" />{getTranslation("proceedWithCaution")}</>
                      )}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-4 gap-2 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Thermometer className="h-3 w-3" />
                      <span>{day.tempLow}°-{day.tempHigh}°</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Droplets className="h-3 w-3" />
                      <span>{day.humidity}%</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Wind className="h-3 w-3" />
                      <span>{day.windSpeed} km/h</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <CloudRain className="h-3 w-3" />
                      <span>{day.rainfall} mm</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Harvest Recommendation */}
      <Card className="bg-muted/50">
        <CardContent className="p-4">
          <h3 className="font-medium mb-2 flex items-center gap-2">
            <Sprout className="h-5 w-5 text-primary" />
            {getTranslation("harvestAdvice")}
          </h3>
          <p className="text-sm text-muted-foreground">
            {language === "ta" 
              ? `${crops.find(c => c.id === selectedCrop)?.ta || selectedCrop} பயிருக்கு, ${goodDays.length} நாட்கள் அறுவடைக்கு ஏற்றவை. மழை நாட்களில் அறுவடையை தவிர்க்கவும், ஈரப்பதம் 70% கீழ் இருக்கும்போது அறுவடை செய்யுங்கள்.`
              : `For ${crops.find(c => c.id === selectedCrop)?.en || selectedCrop}, ${goodDays.length} days are suitable for harvesting. Avoid harvesting on rainy days and harvest when humidity is below 70%.`
            }
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
