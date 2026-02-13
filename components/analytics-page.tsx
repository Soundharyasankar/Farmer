"use client"

import { useState } from "react"
import { useLanguage } from "@/lib/language-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  ArrowLeft, 
  TrendingUp,
  TrendingDown,
  Minus,
  AlertTriangle,
  BarChart3
} from "lucide-react"
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from "recharts"

interface AnalyticsPageProps {
  onBack: () => void
}

interface CropTrendData {
  crop: string
  cropTamil: string
  trend: "increasing" | "stable" | "decreasing"
  currentPrice: number
  unit: string
  data7Days: { day: string; price: number }[]
  data14Days: { day: string; price: number }[]
  predictedChange: string
}

const cropTrends: CropTrendData[] = [
  {
    crop: "Rice",
    cropTamil: "அரிசி",
    trend: "increasing",
    currentPrice: 2850,
    unit: "/quintal",
    predictedChange: "+8-12%",
    data7Days: [
      { day: "Day 1", price: 2750 },
      { day: "Day 2", price: 2780 },
      { day: "Day 3", price: 2810 },
      { day: "Day 4", price: 2790 },
      { day: "Day 5", price: 2850 },
      { day: "Day 6", price: 2900 },
      { day: "Day 7", price: 2950 },
    ],
    data14Days: [
      { day: "Day 1", price: 2650 },
      { day: "Day 3", price: 2700 },
      { day: "Day 5", price: 2720 },
      { day: "Day 7", price: 2750 },
      { day: "Day 9", price: 2810 },
      { day: "Day 11", price: 2850 },
      { day: "Day 14", price: 3000 },
    ],
  },
  {
    crop: "Tomato",
    cropTamil: "தக்காளி",
    trend: "increasing",
    currentPrice: 45,
    unit: "/kg",
    predictedChange: "+15-20%",
    data7Days: [
      { day: "Day 1", price: 35 },
      { day: "Day 2", price: 38 },
      { day: "Day 3", price: 40 },
      { day: "Day 4", price: 42 },
      { day: "Day 5", price: 45 },
      { day: "Day 6", price: 48 },
      { day: "Day 7", price: 52 },
    ],
    data14Days: [
      { day: "Day 1", price: 28 },
      { day: "Day 3", price: 32 },
      { day: "Day 5", price: 35 },
      { day: "Day 7", price: 40 },
      { day: "Day 9", price: 45 },
      { day: "Day 11", price: 50 },
      { day: "Day 14", price: 58 },
    ],
  },
  {
    crop: "Onion",
    cropTamil: "வெங்காயம்",
    trend: "stable",
    currentPrice: 32,
    unit: "/kg",
    predictedChange: "0-3%",
    data7Days: [
      { day: "Day 1", price: 31 },
      { day: "Day 2", price: 32 },
      { day: "Day 3", price: 31 },
      { day: "Day 4", price: 33 },
      { day: "Day 5", price: 32 },
      { day: "Day 6", price: 32 },
      { day: "Day 7", price: 33 },
    ],
    data14Days: [
      { day: "Day 1", price: 30 },
      { day: "Day 3", price: 31 },
      { day: "Day 5", price: 32 },
      { day: "Day 7", price: 31 },
      { day: "Day 9", price: 32 },
      { day: "Day 11", price: 33 },
      { day: "Day 14", price: 33 },
    ],
  },
  {
    crop: "Potato",
    cropTamil: "உருளைக்கிழங்கு",
    trend: "decreasing",
    currentPrice: 18,
    unit: "/kg",
    predictedChange: "-5-10%",
    data7Days: [
      { day: "Day 1", price: 22 },
      { day: "Day 2", price: 21 },
      { day: "Day 3", price: 20 },
      { day: "Day 4", price: 19 },
      { day: "Day 5", price: 18 },
      { day: "Day 6", price: 17 },
      { day: "Day 7", price: 16 },
    ],
    data14Days: [
      { day: "Day 1", price: 25 },
      { day: "Day 3", price: 23 },
      { day: "Day 5", price: 22 },
      { day: "Day 7", price: 20 },
      { day: "Day 9", price: 18 },
      { day: "Day 11", price: 16 },
      { day: "Day 14", price: 14 },
    ],
  },
  {
    crop: "Cabbage",
    cropTamil: "முட்டைகோசு",
    trend: "stable",
    currentPrice: 28,
    unit: "/kg",
    predictedChange: "0-5%",
    data7Days: [
      { day: "Day 1", price: 27 },
      { day: "Day 2", price: 28 },
      { day: "Day 3", price: 28 },
      { day: "Day 4", price: 29 },
      { day: "Day 5", price: 28 },
      { day: "Day 6", price: 28 },
      { day: "Day 7", price: 29 },
    ],
    data14Days: [
      { day: "Day 1", price: 26 },
      { day: "Day 3", price: 27 },
      { day: "Day 5", price: 28 },
      { day: "Day 7", price: 28 },
      { day: "Day 9", price: 28 },
      { day: "Day 11", price: 29 },
      { day: "Day 14", price: 30 },
    ],
  },
]

export function AnalyticsPage({ onBack }: AnalyticsPageProps) {
  const { t, language } = useLanguage()
  const [selectedCrop, setSelectedCrop] = useState<string>("Rice")
  const [timeRange, setTimeRange] = useState<"7" | "14">("7")

  const currentCropData = cropTrends.find(c => c.crop === selectedCrop) || cropTrends[0]
  const chartData = timeRange === "7" ? currentCropData.data7Days : currentCropData.data14Days

  const getTrendIcon = (trend: "increasing" | "stable" | "decreasing") => {
    switch (trend) {
      case "increasing":
        return <TrendingUp className="h-5 w-5 text-primary" />
      case "stable":
        return <Minus className="h-5 w-5 text-chart-2" />
      case "decreasing":
        return <TrendingDown className="h-5 w-5 text-destructive" />
    }
  }

  const getTrendColor = (trend: "increasing" | "stable" | "decreasing") => {
    switch (trend) {
      case "increasing":
        return "text-primary"
      case "stable":
        return "text-chart-2"
      case "decreasing":
        return "text-destructive"
    }
  }

  const getTrendBadgeVariant = (trend: "increasing" | "stable" | "decreasing") => {
    switch (trend) {
      case "increasing":
        return "default"
      case "stable":
        return "secondary"
      case "decreasing":
        return "destructive"
    }
  }

  const getChartColor = (trend: "increasing" | "stable" | "decreasing") => {
    switch (trend) {
      case "increasing":
        return "#22c55e"
      case "stable":
        return "#eab308"
      case "decreasing":
        return "#ef4444"
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <Button variant="ghost" onClick={onBack} className="self-start gap-2">
        <ArrowLeft className="h-5 w-5" />
        {t("back")}
      </Button>

      <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
        <BarChart3 className="h-7 w-7 text-primary" />
        {t("futurePriceTrends")}
      </h1>

      {/* Warning Banner */}
      <Card className="border-chart-2 bg-chart-2/10">
        <CardContent className="p-4 flex items-center gap-3">
          <AlertTriangle className="h-6 w-6 text-chart-2 flex-shrink-0" />
          <p className="text-sm font-medium text-foreground">
            {t("approximatePrediction")}
          </p>
        </CardContent>
      </Card>

      {/* Crop Selection */}
      <Card>
        <CardContent className="p-4">
          <div className="flex gap-3">
            <div className="flex-1">
              <label className="text-sm font-medium text-muted-foreground mb-2 block">
                {t("selectCrop")}
              </label>
              <Select value={selectedCrop} onValueChange={setSelectedCrop}>
                <SelectTrigger className="h-12">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {cropTrends.map((crop) => (
                    <SelectItem key={crop.crop} value={crop.crop}>
                      {language === "ta" ? crop.cropTamil : crop.crop}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex-1">
              <label className="text-sm font-medium text-muted-foreground mb-2 block">
                Time Range
              </label>
              <Select value={timeRange} onValueChange={(v) => setTimeRange(v as "7" | "14")}>
                <SelectTrigger className="h-12">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7">{t("next7Days")}</SelectItem>
                  <SelectItem value="14">{t("next14Days")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Current Price & Trend */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground">Current Price</p>
              <p className="text-3xl font-bold text-foreground">
                ₹{currentCropData.currentPrice}
                <span className="text-base font-normal text-muted-foreground">{currentCropData.unit}</span>
              </p>
            </div>
            <div className="text-right">
              <Badge variant={getTrendBadgeVariant(currentCropData.trend)} className="mb-2">
                {currentCropData.trend === "increasing" && (language === "ta" ? "அதிகரிக்கிறது" : "INCREASING")}
                {currentCropData.trend === "stable" && (language === "ta" ? "நிலையானது" : "STABLE")}
                {currentCropData.trend === "decreasing" && (language === "ta" ? "குறைகிறது" : "DECREASING")}
              </Badge>
              <div className={`flex items-center justify-end gap-1 ${getTrendColor(currentCropData.trend)}`}>
                {getTrendIcon(currentCropData.trend)}
                <span className="font-semibold">{currentCropData.predictedChange}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Price Chart */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">
            {timeRange === "7" ? t("next7Days") : t("next14Days")} Prediction
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="#6b7280"/>
                <YAxis tick={{ fontSize: 12 }} stroke="#6b7280" tickFormatter={(value) => `₹${value}`}/>
                <Tooltip formatter={(value) => [`₹${value}`, "Price"]} contentStyle={{ backgroundColor: "white", border: "1px solid #e5e7eb", borderRadius: "8px" }}/>
                <Legend />
                <Line type="monotone" dataKey="price" stroke={getChartColor(currentCropData.trend)} strokeWidth={3} dot={{ fill: getChartColor(currentCropData.trend), strokeWidth: 2 }} activeDot={{ r: 6 }} name={language === "ta" ? "விலை" : "Price"}/>
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* All Crops Overview */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">All Crops Overview</CardTitle>
        </CardHeader>
        <CardContent className="p-4 space-y-3">
          {cropTrends.map((crop) => (
            <div 
              key={crop.crop}
              className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-colors ${
                selectedCrop === crop.crop ? "bg-primary/10 border-primary" : "bg-secondary"
              }`}
              onClick={() => setSelectedCrop(crop.crop)}
            >
              <div className="flex items-center gap-3">
                {getTrendIcon(crop.trend)}
                <div>
                  <p className="font-medium text-foreground">
                    {language === "ta" ? crop.cropTamil : crop.crop}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    ₹{crop.currentPrice}{crop.unit}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <Badge variant={getTrendBadgeVariant(crop.trend)} className="text-xs">
                  {crop.trend === "increasing" && "UP"}
                  {crop.trend === "stable" && "STABLE"}
                  {crop.trend === "decreasing" && "DOWN"}
                </Badge>
                <p className={`text-sm font-medium ${getTrendColor(crop.trend)}`}>
                  {crop.predictedChange}
                </p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
