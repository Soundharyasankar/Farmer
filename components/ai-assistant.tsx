"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useLanguage } from "@/lib/language-context"
import { Mic, MicOff, X, Send, Bot, Loader2, Volume2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface AIAssistantProps {
  context?: string
  onNavigate?: (page: string) => void
}

interface Message {
  role: "user" | "assistant"
  content: string
  originalContent?: string
}

// Navigation command patterns in English and Tamil
const navigationPatterns: Record<string, { en: string[]; ta: string[] }> = {
  home: {
    en: ["go home", "go to home", "home page", "main page", "back to home", "show home"],
    ta: ["முகப்பு", "வீடு", "முகப்பு பக்கம்", "முகப்புக்கு செல்"]
  },
  transportation: {
    en: ["transportation", "transport", "find route", "best route", "go to transportation", "show routes", "directions"],
    ta: ["போக்குவரத்து", "வழி", "சிறந்த வழி", "வழி கண்டறி", "போக்குவரத்துக்கு செல்"]
  },
  markets: {
    en: ["markets", "market", "view markets", "show markets", "go to markets", "factories", "where to sell"],
    ta: ["சந்தை", "சந்தைகள்", "சந்தைகளை காட்டு", "சந்தைக்கு செல்", "தொழிற்சாலை"]
  },
  photo: {
    en: ["photo", "camera", "upload photo", "take photo", "crop photo", "go to photo", "upload"],
    ta: ["புகைப்படம்", "கேமரா", "படம் எடு", "புகைப்படம் பதிவேற்று"]
  },
  alerts: {
    en: ["alerts", "check alerts", "crop alerts", "harvesting", "when to harvest", "show alerts"],
    ta: ["எச்சரிக்கை", "அறிவிப்பு", "பயிர் எச்சரிக்கை", "அறுவடை", "எப்போது அறுவடை"]
  },
  analytics: {
    en: ["analytics", "prices", "price trends", "view analytics", "show analytics", "price prediction"],
    ta: ["பகுப்பாய்வு", "விலை", "விலை போக்கு", "விலை கணிப்பு"]
  },
  weather: {
    en: ["weather", "weather forecast", "show weather", "climate", "rain", "forecast"],
    ta: ["வானிலை", "மழை", "காலநிலை", "வானிலை முன்னறிவிப்பு"]
  }
}

function detectNavigationCommand(text: string): string | null {
  const lowerText = text.toLowerCase()
  for (const [page, patterns] of Object.entries(navigationPatterns)) {
    for (const pattern of [...patterns.en, ...patterns.ta]) {
      if (lowerText.includes(pattern.toLowerCase())) return page
    }
  }
  return null
}

// Fix: Extend window with correct SpeechRecognition types for TS
declare global {
  interface Window {
    webkitSpeechRecognition: typeof SpeechRecognitionEvent
    SpeechRecognition: typeof SpeechRecognitionEvent
  }
}

export function AIAssistant({ context = "general", onNavigate }: AIAssistantProps) {
  const { language } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [input, setInput] = useState("")
  const [messages, setMessages] = useState<Message[]>([])
  const [transcript, setTranscript] = useState("")
  const recognitionRef = useRef<SpeechRecognition | null>(null)
  const synthRef = useRef<SpeechSynthesis | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window !== "undefined") synthRef.current = window.speechSynthesis
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const getWelcomeMessage = () => {
    const contextMessages: Record<string, { en: string; ta: string }> = {
      general: {
        en: "Hello! I'm your AI farming assistant. Say 'View Markets', 'Show Weather', or 'Find Route' to navigate. Ask me anything!",
        ta: "வணக்கம்! நான் உங்கள் AI விவசாய உதவியாளர். 'சந்தை காட்டு', 'வானிலை காட்டு' அல்லது 'வழி கண்டறி' என்று சொல்லி செல்லலாம்!"
      },
      transportation: {
        en: "I can help you find the best routes, estimate fuel costs, and connect with nearby farmers for shared transport.",
        ta: "சிறந்த வழிகளை கண்டறியவும், எரிபொருள் செலவுகளை மதிப்பிடவும், பகிரப்பட்ட போக்குவரத்துக்கு அருகிலுள்ள விவசாயிகளுடன் இணைக்கவும் நான் உதவ முடியும்."
      },
      markets: {
        en: "Ask me about market prices, best selling times, or factory requirements for your crops.",
        ta: "சந்தை விலைகள், சிறந்த விற்பனை நேரங்கள் அல்லது உங்கள் பயிர்களுக்கான தொழிற்சாலை தேவைகள் பற்றி என்னிடம் கேளுங்கள்."
      },
      photo: {
        en: "I can help you understand how geo-tagged photos build buyer trust and verify crop quality.",
        ta: "புவி-குறியிடப்பட்ட புகைப்படங்கள் வாங்குபவர் நம்பிக்கையை எவ்வாறு உருவாக்குகின்றன மற்றும் பயிர் தரத்தை சரிபார்க்கின்றன என்பதை புரிந்துகொள்ள நான் உதவ முடியும்."
      },
      alerts: {
        en: "I can explain harvesting signals, market demand, and the best time to sell your crops.",
        ta: "அறுவடை சிக்கல்கள், சந்தை தேவை மற்றும் உங்கள் பயிர்களை விற்க சிறந்த நேரத்தை நான் விளக்க முடியும்."
      },
      analytics: {
        en: "Ask me about price trends, future predictions, or which crops are most profitable right now.",
        ta: "விலை போக்குகள், எதிர்கால கணிப்புகள் அல்லது தற்போது எந்த பயிர்கள் மிகவும் லாபகரமானவை என்பதைப் பற்றி என்னிடம் கேளுங்கள்."
      },
      weather: {
        en: "I can help you plan harvesting based on weather conditions. Ask about rain forecasts or best days to harvest.",
        ta: "வானிலை நிலைமைகளின் அடிப்படையில் அறுவடையை திட்டமிட நான் உதவ முடியும். மழை முன்னறிவிப்பு அல்லது அறுவடைக்கு சிறந்த நாட்கள் பற்றி கேளுங்கள்."
      }
    }
    return contextMessages[context]?.[language] || contextMessages.general[language]
  }

  const startListening = () => {
    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
      alert(language === "ta" ? "உங்கள் உலாவி குரல் அங்கீகாரத்தை ஆதரிக்கவில்லை" : "Your browser does not support speech recognition")
      return
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    recognitionRef.current = new SpeechRecognition()
    recognitionRef.current.continuous = false
    recognitionRef.current.interimResults = true
    recognitionRef.current.lang = language === "ta" ? "ta-IN" : "en-US"

    recognitionRef.current.onstart = () => {
      setIsListening(true)
      setTranscript("")
    }

    recognitionRef.current.onresult = (event: SpeechRecognitionEvent) => {
      let finalTranscript = ""
      let interimTranscript = ""

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript
        if (event.results[i].isFinal) finalTranscript += transcript
        else interimTranscript += transcript
      }

      setTranscript(finalTranscript || interimTranscript)
      if (finalTranscript) setInput(finalTranscript)
    }

    recognitionRef.current.onerror = (event: any) => {
      console.error("Speech recognition error:", event.error)
      setIsListening(false)
    }

    recognitionRef.current.onend = () => setIsListening(false)
    recognitionRef.current.start()
  }

  const stopListening = () => {
    recognitionRef.current?.stop()
    setIsListening(false)
  }

  const speakText = (text: string) => {
    if (!synthRef.current) return
    synthRef.current.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = language === "ta" ? "ta-IN" : "en-US"
    utterance.rate = 0.9
    utterance.onstart = () => setIsSpeaking(true)
    utterance.onend = () => setIsSpeaking(false)
    utterance.onerror = () => setIsSpeaking(false)
    synthRef.current.speak(utterance)
  }

  const handleNavigation = (page: string, userMessage: string) => {
    const pageNames: Record<string, { en: string; ta: string }> = {
      home: { en: "Home", ta: "முகப்பு" },
      transportation: { en: "Transportation", ta: "போக்குவரத்து" },
      markets: { en: "Markets", ta: "சந்தைகள்" },
      photo: { en: "Photo Upload", ta: "புகைப்பட பதிவேற்றம்" },
      alerts: { en: "Crop Alerts", ta: "பயிர் எச்சரிக்கைகள்" },
      analytics: { en: "Price Analytics", ta: "விலை பகுப்பாய்வு" },
      weather: { en: "Weather Forecast", ta: "வானிலை முன்னறிவிப்பு" }
    }

    const pageName = pageNames[page]?.[language] || page
    const navigatingMessage = language === "ta"
      ? `${pageName} பக்கத்திற்கு செல்கிறேன்...`
      : `Navigating to ${pageName}...`

    setMessages(prev => [...prev,
      { role: "user", content: userMessage },
      { role: "assistant", content: navigatingMessage }
    ])
    speakText(navigatingMessage)

    if (page === "transportation") {
      const url = `https://www.google.com/maps/dir/?api=1&destination=Farm+Market`
      window.open(url, "_blank")
    }

    setTimeout(() => {
      onNavigate?.(page)
      setIsOpen(false)
    }, 1000)
  }

  const sendMessage = async (message?: string) => {
    const userMessage = message || input.trim()
    if (!userMessage) return
    setInput("")
    setTranscript("")

    const navigationTarget = detectNavigationCommand(userMessage)
    if (navigationTarget && onNavigate) {
      handleNavigation(navigationTarget, userMessage)
      return
    }

    setMessages(prev => [...prev, { role: "user", content: userMessage }])
    setIsLoading(true)

    try {
      const response = await fetch("/api/ai-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage,
          context,
          language,
          history: messages.slice(-6)
        })
      })

      if (!response.ok) throw new Error("Failed to get response")
      const data = await response.json()
      const assistantMessage = data.response

      setMessages(prev => [...prev, {
        role: "assistant",
        content: assistantMessage,
        originalContent: data.originalResponse
      }])
      speakText(assistantMessage)
    } catch (error) {
      console.error("Error:", error)
      setMessages(prev => [...prev, {
        role: "assistant",
        content: language === "ta"
          ? "மன்னிக்கவும், ஒரு பிழை ஏற்பட்டது. மீண்டும் முயற்சிக்கவும்."
          : "Sorry, an error occurred. Please try again."
      }])
    } finally {
      setIsLoading(false)
    }
  }

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-20 right-4 h-14 w-14 rounded-full shadow-lg z-50 bg-primary hover:bg-primary/90"
        size="icon"
      >
        <Bot className="h-6 w-6" />
      </Button>
    )
  }

  return (
    <Card className="fixed bottom-4 right-4 w-80 sm:w-96 h-[500px] flex flex-col shadow-2xl z-50 border-primary/20">
      {/* Header */}
      <div className="flex items-center justify-between p-3 bg-primary text-primary-foreground rounded-t-lg">
        <div className="flex items-center gap-2">
          <Bot className="h-5 w-5" />
          <span className="font-semibold text-sm">
            {language === "ta" ? "AI உதவியாளர்" : "AI Assistant"}
          </span>
        </div>
        <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Messages */}
      <CardContent className="flex-1 overflow-y-auto p-3 space-y-3">
        <div className="bg-muted rounded-lg p-3 text-sm">
          <p>{getWelcomeMessage()}</p>
        </div>

        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={cn(
              "rounded-lg p-3 text-sm max-w-[85%]",
              msg.role === "user"
                ? "bg-primary text-primary-foreground ml-auto"
                : "bg-muted"
            )}
          >
            <p>{msg.content}</p>
            {msg.role === "assistant" && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => speakText(msg.content)}
                className="h-6 w-6 mt-1"
                disabled={isSpeaking}
              >
                <Volume2 className={cn("h-3 w-3", isSpeaking && "animate-pulse")} />
              </Button>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="bg-muted rounded-lg p-3 flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span className="text-sm">{language === "ta" ? "சிந்திக்கிறேன்..." : "Thinking..."}</span>
          </div>
        )}

        {isListening && transcript && (
          <div className="bg-accent/20 rounded-lg p-3 text-sm border border-accent">
            <p className="text-muted-foreground italic">{transcript}</p>
          </div>
        )}

        <div ref={messagesEndRef} />
      </CardContent>

      {/* Input */}
      <div className="p-3 border-t">
        <div className="flex gap-2">
          <Button
            variant={isListening ? "destructive" : "outline"}
            size="icon"
            onClick={isListening ? stopListening : startListening}
            className="shrink-0"
          >
            {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
          </Button>

          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !isLoading && sendMessage()}
            placeholder={language === "ta" ? "உங்கள் கேள்வியை தட்டச்சு செய்யுங்கள்..." : "Type your question..."}
            className="flex-1"
            disabled={isLoading}
          />

          <Button
            onClick={() => sendMessage()}
            disabled={!input.trim() || isLoading}
            size="icon"
            className="shrink-0"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>

        <p className="text-xs text-muted-foreground mt-2 text-center">
          {language === "ta" ? "தமிழ் அல்லது ஆங்கிலத்தில் பேசுங்கள்" : "Speak in Tamil or English"}
        </p>
      </div>
    </Card>
  )
}
