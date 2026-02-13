"use client"

import { useState } from "react"
import { useLanguage } from "@/lib/language-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import {
  ArrowLeft,
  Bell,
  CheckCircle2,
  AlertCircle,
  Clock
} from "lucide-react"

interface CropAlertsPageProps {
  onBack: () => void
}

interface CropDemand {
  crop: string
  cropTamil: string
  demand: "high" | "medium" | "low"
  currentPrice: string
  recommendation: string
  recommendationTamil: string
  priceChange: number
}

const cropDemandData: CropDemand[] = [
  {
    crop: "Rice",
    cropTamil: "அரிசி",
    demand: "high",
    currentPrice: "₹28.50/kg",
    recommendation: "Sell Now!",
    recommendationTamil: "இப்போது விற்கவும்!",
    priceChange: 5.2,
  },
  {
    crop: "Tomato",
    cropTamil: "தக்காளி",
    demand: "high",
    currentPrice: "₹45/kg",
    recommendation: "Sell Now!",
    recommendationTamil: "இப்போது விற்கவும்!",
    priceChange: 12.5,
  },
  {
    crop: "Onion",
    cropTamil: "வெங்காயம்",
    demand: "medium",
    currentPrice: "₹32/kg",
    recommendation: "Wait 2–3 days",
    recommendationTamil: "2–3 நாட்கள் காத்திருங்கள்",
    priceChange: -2.1,
  },
  {
    crop: "Potato",
    cropTamil: "உருளைக்கிழங்கு",
    demand: "low",
    currentPrice: "₹18/kg",
    recommendation: "Hold for better price",
    recommendationTamil: "சிறந்த விலைக்காக காத்திருங்கள்",
    priceChange: -8.3,
  },
  {
    crop: "Cabbage",
    cropTamil: "முட்டைகோஸ்",
    demand: "medium",
    currentPrice: "₹22/kg",
    recommendation: "Wait 1–2 days",
    recommendationTamil: "1–2 நாட்கள் காத்திருங்கள்",
    priceChange: 1.4,
  },
]

const allCrops = [
  { id: "rice", name: "Rice", nameTamil: "அரிசி" },
  { id: "tomato", name: "Tomato", nameTamil: "தக்காளி" },
  { id: "onion", name: "Onion", nameTamil: "வெங்காயம்" },
  { id: "potato", name: "Potato", nameTamil: "உருளைக்கிழங்கு" },
  { id: "cabbage", name: "Cabbage", nameTamil: "முட்டைகோஸ்" },
]

export function CropAlertsPage({ onBack }: CropAlertsPageProps) {
  const { t, language } = useLanguage()
  const [subscribedCrops, setSubscribedCrops] = useState<string[]>([
    "rice",
    "tomato",
  ])

  const toggleSubscription = (cropId: string) => {
    setSubscribedCrops(prev =>
      prev.includes(cropId)
        ? prev.filter(id => id !== cropId)
        : [...prev, cropId]
    )
  }

  // Badge styles
  const demandBadgeStyle = (demand: "high" | "medium" | "low") => {
    if (demand === "high") return "bg-green-600 text-white"
    if (demand === "medium") return "bg-yellow-400 text-black"
    return "bg-red-600 text-white"
  }

  // Recommendation icons
  const recommendationIcon = (demand: "high" | "medium" | "low") => {
    if (demand === "high") return <CheckCircle2 className="h-5 w-5 text-green-600" />
    if (demand === "medium") return <Clock className="h-5 w-5 text-yellow-500" />
    return <AlertCircle className="h-5 w-5 text-red-600" />
  }

  // Demand explanation text
  const demandExplanation = (demand: "high" | "medium" | "low") => {
    if (language === "ta") {
      if (demand === "high") return "உயர் தேவையுள்ளது – விற்பனை செய்ய பரிந்துரைக்கப்படுகிறது"
      if (demand === "medium") return "மிதமான தேவையுள்ளது – சில நாட்கள் காத்திருக்கவும்"
      return "குறைந்த தேவையுள்ளது – விலையை மேம்படுத்த காத்திருக்கவும்"
    } else {
      if (demand === "high") return "High demand – selling now is recommended"
      if (demand === "medium") return "Medium demand – wait a few days"
      return "Low demand – hold for better price"
    }
  }

  return (
    <div className="flex justify-center px-4 py-6">
      <div className="w-full max-w-3xl space-y-6">

        {/* Back */}
        <Button variant="ghost" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-5 w-5" />
          {t("back")}
        </Button>

        {/* Title */}
        <h1 className="text-3xl font-bold text-center flex items-center justify-center gap-2">
          <Bell className="h-8 w-8 text-primary" />
          {t("cropAlerts")}
        </h1>

        {/* Crop Alerts */}
        <div className="space-y-4">
          {cropDemandData.map((item) => (
            <Card key={item.crop}>
              <CardHeader className="pb-2">
                <div className="flex justify-between items-center">
                  <CardTitle>
                    {language === "ta" ? item.cropTamil : item.crop}
                  </CardTitle>
                  <Badge className={demandBadgeStyle(item.demand)}>
                    {item.demand.toUpperCase()}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Current Price: <strong>{item.currentPrice}</strong>
                </p>

                <div className="flex items-center gap-2">
                  {recommendationIcon(item.demand)}
                  <div className="flex flex-col">
                    <span className="font-medium">
                      {language === "ta"
                        ? item.recommendationTamil
                        : item.recommendation}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {demandExplanation(item.demand)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Subscription Section */}
        <Card>
          <CardHeader>
            <CardTitle>{t("alertSubscriptions")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {allCrops.map(crop => (
              <div key={crop.id} className="flex items-center gap-3">
                <Checkbox
                  checked={subscribedCrops.includes(crop.id)}
                  onCheckedChange={() => toggleSubscription(crop.id)}
                />
                <span>
                  {language === "ta" ? crop.nameTamil : crop.name}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

      </div>
    </div>
  )
}
