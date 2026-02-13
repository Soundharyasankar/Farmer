"use client"

import { useState } from "react"
import { LanguageProvider, useLanguage } from "@/lib/language-context"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { HomeDashboard } from "@/components/home-dashboard"
import { TransportationPage } from "@/components/transportation-page"
import { MarketsPage } from "@/components/markets-page"
import { PhotoUploadPage } from "@/components/photo-upload-page"
import { CropAlertsPage } from "@/components/crop-alerts-page"
import { AnalyticsPage } from "@/components/analytics-page"
import { WeatherPage } from "@/components/weather-page"
import { AIAssistant } from "@/components/ai-assistant"
import { Leaf, Languages } from "lucide-react"

function AppContent() {
  const { language, setLanguage, t } = useLanguage()
  const [currentPage, setCurrentPage] = useState("home")

  const navigateTo = (page: string) => {
    setCurrentPage(page)
  }

  const goBack = () => {
    setCurrentPage("home")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-lg">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Leaf className="h-6 w-6" />
            <span className="font-bold text-lg">FarmAssist</span>
          </div>
          <div className="flex items-center gap-2">
            <Languages className="h-5 w-5" />
            <Select value={language} onValueChange={(v) => setLanguage(v as "en" | "ta")}>
              <SelectTrigger className="w-28 h-9 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="ta">தமிழ்</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto px-4 py-6">
        {currentPage === "home" && <HomeDashboard onNavigate={navigateTo} />}
        {currentPage === "transportation" && <TransportationPage onBack={goBack} />}
        {currentPage === "markets" && <MarketsPage onBack={goBack} />}
        {currentPage === "photo" && <PhotoUploadPage onBack={goBack} />}
        {currentPage === "alerts" && <CropAlertsPage onBack={goBack} />}
        {currentPage === "analytics" && <AnalyticsPage onBack={goBack} />}
        {currentPage === "weather" && <WeatherPage onBack={goBack} />}

        {/* AI Assistant - available on all pages with voice navigation */}
        <AIAssistant 
          context={currentPage === "home" ? "general" : currentPage} 
          onNavigate={navigateTo}
        />
      </main>

      {/* Footer */}
      <footer className="bg-primary/10 border-t border-border mt-8">
        <div className="max-w-md mx-auto px-4 py-4 text-center">
          <p className="text-sm text-muted-foreground">
            {t("footerMessage")}
          </p>
        </div>
      </footer>
    </div>
  )
}

export default function Home() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  )
}
