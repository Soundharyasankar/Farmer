"use client"

import { useLanguage } from "@/lib/language-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Truck, Store, Camera, Bell, TrendingUp, Leaf, CloudSun } from "lucide-react"

interface HomeDashboardProps {
  onNavigate: (page: string) => void
}

export function HomeDashboard({ onNavigate }: HomeDashboardProps) {
  const { t } = useLanguage()

  const menuItems = [
    {
      id: "transportation",
      icon: Truck,
      label: t("findBestRoute"),
      description: t("lowerCost"),
      color: "bg-primary",
    },
    {
      id: "markets",
      icon: Store,
      label: t("viewMarkets"),
      description: t("nearbyMarkets"),
      color: "bg-accent",
    },
    {
      id: "photo",
      icon: Camera,
      label: t("uploadCropPhoto"),
      description: t("buildsBuyerTrust"),
      color: "bg-chart-2",
    },
    {
      id: "alerts",
      icon: Bell,
      label: t("checkAlerts"),
      description: t("harvestingSignal"),
      color: "bg-chart-3",
    },
    {
      id: "analytics",
      icon: TrendingUp,
      label: t("viewAnalytics"),
      description: t("futurePriceTrends"),
      color: "bg-chart-4",
    },
    {
      id: "weather",
      icon: CloudSun,
      label: t("weatherForecast"),
      description: t("harvestWeather"),
      color: "bg-chart-5",
    },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div className="text-center">
        <div className="flex items-center justify-center gap-3 mb-2">
          <div className="p-3 bg-primary rounded-full">
            <Leaf className="h-8 w-8 text-primary-foreground" />
          </div>
        </div>
        <h1 className="text-2xl font-bold text-foreground">{t("smartAssistant")}</h1>
        <p className="text-muted-foreground mt-1">{t("welcome")}</p>
      </div>

      <div className="grid gap-4">
        {menuItems.map((item) => (
          <Card 
            key={item.id} 
            className="cursor-pointer hover:shadow-lg transition-shadow border-2 border-border"
          >
            <CardContent className="p-0">
              <Button
                variant="ghost"
                className="w-full h-auto p-5 flex items-center justify-start gap-4 rounded-lg"
                onClick={() => onNavigate(item.id)}
              >
                <div className={`p-4 rounded-xl ${item.color}`}>
                  <item.icon className="h-8 w-8 text-primary-foreground" />
                </div>
                <div className="flex flex-col items-start">
                  <span className="text-lg font-semibold text-foreground">{item.label}</span>
                  <span className="text-sm text-muted-foreground">{item.description}</span>
                </div>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
