"use client"

import { useState, useEffect, useRef } from "react"
import { useLanguage } from "@/lib/language-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import {
  ArrowLeft,
  Store,
  Factory,
  MapPin,
  Phone,
  Navigation,
  AlertCircle,
  Mic,
  MicOff,
  Loader2,
  RefreshCw,
  Filter,
  Sprout,
  Volume2,
  Search
} from "lucide-react"

/* ---------- Types ---------- */

interface MarketsPageProps {
  onBack: () => void
}

interface RealTimeMarket {
  id: string
  name: string
  address: string
  city: string
  state: string
  pincode: string
  products: string[]
  contact: string
  type: "market" | "factory" | "mandi"
  opening_hours: string
  distance_km: number
  latitude: number
  longitude: number
  rating?: number
  active: boolean
}

/* ---------- Tamil Nadu Market Database ---------- */

const TAMIL_NADU_MARKETS: Record<string, RealTimeMarket[]> = {
  "Chennai": [
    {
      id: "chn-1",
      name: "Koyambedu Wholesale Market Complex",
      address: "Koyambedu, Chennai, Tamil Nadu",
      city: "Chennai",
      state: "Tamil Nadu",
      pincode: "600107",
      products: ["vegetables", "fruits", "flowers", "tomato", "onion", "potato"],
      contact: "+91 44 2479 2321",
      type: "market",
      opening_hours: "24/7",
      distance_km: 0,
      latitude: 13.0694,
      longitude: 80.1948,
      rating: 4.5,
      active: true
    },
    {
      id: "chn-2",
      name: "Madhavaram Fruit Market",
      address: "Madhavaram, Chennai, Tamil Nadu",
      city: "Chennai",
      state: "Tamil Nadu",
      pincode: "600060",
      products: ["fruits", "vegetables", "tomato", "cabbage"],
      contact: "+91 44 2555 6789",
      type: "market",
      opening_hours: "04:00 AM - 10:00 PM",
      distance_km: 15,
      latitude: 13.1484,
      longitude: 80.2314,
      rating: 4.2,
      active: true
    },
    {
      id: "chn-3",
      name: "Chennai Agro Processing Unit",
      address: "Ambattur Industrial Estate, Chennai",
      city: "Chennai",
      state: "Tamil Nadu",
      pincode: "600058",
      products: ["rice", "wheat", "pulses", "grains"],
      contact: "+91 44 2625 4321",
      type: "factory",
      opening_hours: "08:00 AM - 06:00 PM",
      distance_km: 20,
      latitude: 13.1150,
      longitude: 80.1548,
      rating: 4.0,
      active: true
    }
  ],
  "Coimbatore": [
    {
      id: "cbe-1",
      name: "Coimbatore Vegetable Market",
      address: "Town Hall, Coimbatore, Tamil Nadu",
      city: "Coimbatore",
      state: "Tamil Nadu",
      pincode: "641001",
      products: ["vegetables", "fruits", "tomato", "onion", "cabbage"],
      contact: "+91 422 239 1122",
      type: "market",
      opening_hours: "05:00 AM - 09:00 PM",
      distance_km: 0,
      latitude: 11.0168,
      longitude: 76.9558,
      rating: 4.3,
      active: true
    },
    {
      id: "cbe-2",
      name: "Gandhipuram Wholesale Market",
      address: "Gandhipuram, Coimbatore, Tamil Nadu",
      city: "Coimbatore",
      state: "Tamil Nadu",
      pincode: "641012",
      products: ["vegetables", "fruits", "grains", "rice", "tomato"],
      contact: "+91 422 245 6789",
      type: "market",
      opening_hours: "04:00 AM - 11:00 PM",
      distance_km: 3,
      latitude: 11.0086,
      longitude: 76.9679,
      rating: 4.4,
      active: true
    },
    {
      id: "cbe-3",
      name: "Coimbatore Agro Processing Unit",
      address: "SIDCO Industrial Estate, Coimbatore",
      city: "Coimbatore",
      state: "Tamil Nadu",
      pincode: "641021",
      products: ["rice", "wheat", "pulses", "grains"],
      contact: "+91 422 267 8901",
      type: "factory",
      opening_hours: "08:00 AM - 06:00 PM",
      distance_km: 8,
      latitude: 11.0276,
      longitude: 76.9345,
      rating: 4.1,
      active: true
    },
    {
      id: "cbe-4",
      name: "Peelamedu Vegetable Processing",
      address: "Peelamedu, Coimbatore",
      city: "Coimbatore",
      state: "Tamil Nadu",
      pincode: "641004",
      products: ["tomato", "onion", "potato", "cabbage"],
      contact: "+91 422 256 7890",
      type: "factory",
      opening_hours: "07:00 AM - 07:00 PM",
      distance_km: 5,
      latitude: 11.0389,
      longitude: 76.9990,
      rating: 4.2,
      active: true
    }
  ],
  "Madurai": [
    {
      id: "mdu-1",
      name: "Madurai Vegetable Market",
      address: "Periyar Bus Stand, Madurai, Tamil Nadu",
      city: "Madurai",
      state: "Tamil Nadu",
      pincode: "625001",
      products: ["vegetables", "fruits", "tomato", "onion", "cabbage"],
      contact: "+91 452 234 5678",
      type: "market",
      opening_hours: "04:00 AM - 10:00 PM",
      distance_km: 0,
      latitude: 9.9252,
      longitude: 78.1198,
      rating: 4.2,
      active: true
    },
    {
      id: "mdu-2",
      name: "Uzhavar Santhai (Farmer's Market)",
      address: "Multiple locations, Madurai",
      city: "Madurai",
      state: "Tamil Nadu",
      pincode: "625020",
      products: ["vegetables", "fruits", "organics", "tomato", "onion"],
      contact: "+91 452 245 6789",
      type: "market",
      opening_hours: "06:00 AM - 08:00 PM",
      distance_km: 2,
      latitude: 9.9390,
      longitude: 78.1210,
      rating: 4.5,
      active: true
    },
    {
      id: "mdu-3",
      name: "Madurai Rice Mill",
      address: "Koodal Nagar, Madurai",
      city: "Madurai",
      state: "Tamil Nadu",
      pincode: "625018",
      products: ["rice", "grains"],
      contact: "+91 452 267 8901",
      type: "factory",
      opening_hours: "08:00 AM - 06:00 PM",
      distance_km: 4,
      latitude: 9.9450,
      longitude: 78.1300,
      rating: 4.3,
      active: true
    }
  ],
  "Salem": [
    {
      id: "slm-1",
      name: "Salem Vegetable Market",
      address: "Fort, Salem, Tamil Nadu",
      city: "Salem",
      state: "Tamil Nadu",
      pincode: "636001",
      products: ["vegetables", "fruits", "tomato", "onion", "potato"],
      contact: "+91 427 244 1234",
      type: "market",
      opening_hours: "05:00 AM - 09:00 PM",
      distance_km: 0,
      latitude: 11.6643,
      longitude: 78.1460,
      rating: 4.0,
      active: true
    },
    {
      id: "slm-2",
      name: "Salem Mango Processing Unit",
      address: "Shevapet, Salem",
      city: "Salem",
      state: "Tamil Nadu",
      pincode: "636002",
      products: ["fruits", "mango", "tomato"],
      contact: "+91 427 255 6789",
      type: "factory",
      opening_hours: "07:00 AM - 05:00 PM",
      distance_km: 3,
      latitude: 11.6700,
      longitude: 78.1500,
      rating: 4.1,
      active: true
    }
  ],
  "Trichy": [
    {
      id: "try-1",
      name: "Trichy Central Market",
      address: "Chatram Bus Stand, Trichy, Tamil Nadu",
      city: "Trichy",
      state: "Tamil Nadu",
      pincode: "620002",
      products: ["vegetables", "fruits", "flowers", "tomato", "onion"],
      contact: "+91 431 271 2345",
      type: "market",
      opening_hours: "04:00 AM - 10:00 PM",
      distance_km: 0,
      latitude: 10.7905,
      longitude: 78.7047,
      rating: 4.1,
      active: true
    },
    {
      id: "try-2",
      name: "Trichy Rice Processing Center",
      address: "Srirangam, Trichy",
      city: "Trichy",
      state: "Tamil Nadu",
      pincode: "620006",
      products: ["rice", "grains"],
      contact: "+91 431 282 3456",
      type: "factory",
      opening_hours: "08:00 AM - 06:00 PM",
      distance_km: 6,
      latitude: 10.8630,
      longitude: 78.6910,
      rating: 4.2,
      active: true
    }
  ]
}

// Tamil Nadu cities list for suggestions
const TAMIL_NADU_CITIES = ["Chennai", "Coimbatore", "Madurai", "Salem", "Trichy", "Tirunelveli", "Erode", "Vellore", "Thoothukudi", "Thanjavur"]

// Crop options with voice recognition keywords
const cropOptions = [
  { value: "rice", label: "Rice", keywords: ["rice", "paddy", "grains"] },
  { value: "tomato", label: "Tomato", keywords: ["tomato", "tomatoes"] },
  { value: "onion", label: "Onion", keywords: ["onion", "onions"] },
  { value: "potato", label: "Potato", keywords: ["potato", "potatoes"] },
  { value: "cabbage", label: "Cabbage", keywords: ["cabbage"] },
  { value: "vegetables", label: "Vegetables", keywords: ["vegetables", "veggies"] },
  { value: "fruits", label: "Fruits", keywords: ["fruits", "fruit"] },
  { value: "grains", label: "Grains", keywords: ["grains", "cereals"] }
]

/* ---------- Component ---------- */

export function MarketsPage({ onBack }: MarketsPageProps) {
  const { t } = useLanguage()

  // States
  const [selectedCrop, setSelectedCrop] = useState<string | null>(null)
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null)
  const [locationError, setLocationError] = useState<string | null>(null)
  const [voiceLocation, setVoiceLocation] = useState<string>("")
  const [voiceCrop, setVoiceCrop] = useState<string>("")
  const [isListeningLocation, setIsListeningLocation] = useState(false)
  const [isListeningCrop, setIsListeningCrop] = useState(false)
  const [realTimeMarkets, setRealTimeMarkets] = useState<RealTimeMarket[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  const [searchLocation, setSearchLocation] = useState<string>("")
  const [activeTab, setActiveTab] = useState<string>("markets")
  const [currentCity, setCurrentCity] = useState<string>("")
  const [voiceError, setVoiceError] = useState<string | null>(null)
  
  // Use ref for media recorder
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioChunksRef = useRef<Blob[]>([])

  // Get user's current location and set nearest city
  useEffect(() => {
    if (typeof window === "undefined") return

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const coords: [number, number] = [position.coords.latitude, position.coords.longitude]
          setUserLocation(coords)
          setLocationError(null)
          
          // Find nearest city based on coordinates
          const nearestCity = await findNearestCity(coords[0], coords[1])
          if (nearestCity) {
            setCurrentCity(nearestCity)
            fetchMarketsForCity(nearestCity)
          } else {
            // Default to Coimbatore if no city found
            setCurrentCity("Coimbatore")
            fetchMarketsForCity("Coimbatore")
          }
        },
        (error) => {
          console.error("Geolocation error:", error.message)
          setLocationError("Could not get your location. Using Coimbatore as default.")
          // Default to Coimbatore if geolocation fails
          setCurrentCity("Coimbatore")
          fetchMarketsForCity("Coimbatore")
        },
        { enableHighAccuracy: true, timeout: 10000 }
      )
    } else {
      setLocationError("Geolocation not supported. Using Coimbatore as default.")
      setCurrentCity("Coimbatore")
      fetchMarketsForCity("Coimbatore")
    }
  }, [])

  // SIMULATED VOICE INPUT FUNCTION - Works in all browsers
  const startSimulatedVoiceInput = (type: 'location' | 'crop') => {
    if (type === 'location') {
      setIsListeningLocation(true)
      setIsListeningCrop(false)
      
      // Show a prompt for location input (simulated voice)
      const locationInput = prompt("🗣️ Speak or type location (Chennai, Coimbatore, Madurai, Salem, Trichy):")
      
      if (locationInput) {
        setVoiceLocation(locationInput)
        setVoiceError(null)
        
        // Auto-search after 1 second
        setTimeout(() => {
          handleLocationSearch(locationInput)
        }, 1000)
      }
      
      setIsListeningLocation(false)
      
    } else if (type === 'crop') {
      setIsListeningCrop(true)
      setIsListeningLocation(false)
      
      // Show a prompt for crop input (simulated voice)
      const cropInput = prompt("🌱 Speak or type crop (rice, tomato, onion, potato, cabbage, vegetables, fruits, grains):")
      
      if (cropInput) {
        setVoiceCrop(cropInput)
        processVoiceCrop(cropInput.toLowerCase())
        setVoiceError(null)
      }
      
      setIsListeningCrop(false)
    }
  }

  // Process voice input for crop selection
  const processVoiceCrop = (transcript: string) => {
    for (const crop of cropOptions) {
      for (const keyword of crop.keywords) {
        if (transcript.includes(keyword.toLowerCase())) {
          setSelectedCrop(crop.value)
          setVoiceCrop(crop.label)
          return
        }
      }
    }
    setVoiceError("Crop not recognized. Please say: rice, tomato, onion, potato, cabbage, vegetables, fruits, or grains")
  }

  // Find nearest city based on coordinates
  const findNearestCity = async (lat: number, lng: number): Promise<string | null> => {
    // Simple city coordinates mapping
    const cityCoordinates: Record<string, [number, number]> = {
      "Chennai": [13.0827, 80.2707],
      "Coimbatore": [11.0168, 76.9558],
      "Madurai": [9.9252, 78.1198],
      "Salem": [11.6643, 78.1460],
      "Trichy": [10.7905, 78.7047]
    }

    let nearestCity: string | null = null
    let shortestDistance = Infinity

    for (const [city, [cityLat, cityLng]] of Object.entries(cityCoordinates)) {
      const distance = calculateDistance(lat, lng, cityLat, cityLng)
      if (distance < shortestDistance) {
        shortestDistance = distance
        nearestCity = city
      }
    }

    return nearestCity
  }

  // Calculate distance between two coordinates
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371 // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180
    const dLon = (lon2 - lon1) * Math.PI / 180
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
    return Math.round(R * c)
  }

  // Fetch markets for a specific city
  const fetchMarketsForCity = (cityName: string) => {
    setLoading(true)
    
    // Normalize city name (remove extra spaces, convert to title case)
    const normalizedCity = cityName.trim().split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ')
    
    // Check if we have data for this city
    if (TAMIL_NADU_MARKETS[normalizedCity]) {
      // Calculate distances from city center
      const cityMarkets = TAMIL_NADU_MARKETS[normalizedCity].map(market => ({
        ...market,
        distance_km: calculateDistance(
          market.latitude,
          market.longitude,
          market.latitude,
          market.longitude
        )
      }))
      
      setRealTimeMarkets(cityMarkets)
      setCurrentCity(normalizedCity)
    } else {
      // If city not in database, show nearest available city
      const availableCity = TAMIL_NADU_CITIES.find(city => 
        city.toLowerCase().includes(normalizedCity.toLowerCase()) ||
        normalizedCity.toLowerCase().includes(city.toLowerCase())
      ) || "Coimbatore"
      
      if (TAMIL_NADU_MARKETS[availableCity]) {
        const cityMarkets = TAMIL_NADU_MARKETS[availableCity].map(market => ({
          ...market,
          distance_km: calculateDistance(
            market.latitude,
            market.longitude,
            market.latitude,
            market.longitude
          )
        }))
        
        setRealTimeMarkets(cityMarkets)
        setCurrentCity(availableCity)
      }
    }
    
    setLoading(false)
  }

  // Handle location voice input - SIMULATED VERSION
  const toggleLocationVoiceInput = () => {
    startSimulatedVoiceInput('location')
  }

  // Handle crop voice input - SIMULATED VERSION
  const toggleCropVoiceInput = () => {
    startSimulatedVoiceInput('crop')
  }

  // Handle location search
  const handleLocationSearch = async (customLocation?: string) => {
    const locationToSearch = customLocation || voiceLocation.trim() || searchLocation.trim()
    
    if (!locationToSearch) {
      setVoiceError("Please enter or speak a location")
      return
    }
    
    try {
      setLoading(true)
      fetchMarketsForCity(locationToSearch)
      if (!customLocation) {
        setVoiceLocation("")
        setSearchLocation("")
      }
      setVoiceError(null)
    } catch (error) {
      console.error("Location search error:", error)
      setVoiceError("Error searching location.")
    } finally {
      setLoading(false)
    }
  }

  // Handle Enter key press for location search
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (searchLocation.trim() || voiceLocation.trim())) {
      handleLocationSearch()
    }
  }

  // Filter markets by type
  const filteredMarkets = realTimeMarkets.filter(market => {
    if (activeTab === "markets") {
      return market.type === "market" || market.type === "mandi"
    } else {
      return market.type === "factory"
    }
  })

  // Filter factories by crop
  const filteredFactories = selectedCrop
    ? filteredMarkets.filter(market =>
        market.products.some(product => 
          product.toLowerCase().includes(selectedCrop.toLowerCase())
        )
      )
    : filteredMarkets

  const handleCall = (phone: string): void => {
    window.location.href = `tel:${phone}`
  }

  const handleDirections = (lat: number, lng: number, name: string): void => {
    window.open(
      `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&destination_place_name=${encodeURIComponent(name)}`,
      "_blank"
    )
  }

  const handleRefresh = () => {
    if (currentCity) {
      fetchMarketsForCity(currentCity)
    }
  }

  const renderMarketCard = (market: RealTimeMarket) => (
    <Card key={market.id} className="hover:shadow-md transition-shadow">
      <CardContent className="p-4 space-y-3">
        <div className="flex justify-between items-start">
          <div className="flex gap-3">
            <div className="p-2 rounded-lg bg-primary">
              {market.type === "factory" ? (
                <Factory className="h-5 w-5 text-white" />
              ) : (
                <Store className="h-5 w-5 text-white" />
              )}
            </div>

            <div className="flex-1">
              <h3 className="font-semibold text-base">{market.name}</h3>
              <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                <MapPin className="h-3 w-3 shrink-0" />
                <span className="truncate">{market.address}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-end gap-1">
            <Badge variant={market.active ? "default" : "secondary"} className="text-xs">
              {market.active ? "Open" : "Closed"}
            </Badge>
            <div className="text-xs text-muted-foreground">
              {market.distance_km} km away
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge variant="outline" className="text-xs">
            ⭐ {market.rating?.toFixed(1)}
          </Badge>
          {market.products.slice(0, 3).map((product, idx) => (
            <Badge key={idx} variant="secondary" className="text-xs capitalize">
              {product}
            </Badge>
          ))}
        </div>

        <div className="flex gap-2">
          <Button 
            className="flex-1" 
            onClick={() => handleCall(market.contact)}
            size="sm"
          >
            <Phone className="h-4 w-4 mr-2" />
            Call
          </Button>

          <Button
            variant="outline"
            className="flex-1"
            onClick={() => handleDirections(market.latitude, market.longitude, market.name)}
            size="sm"
          >
            <Navigation className="h-4 w-4 mr-2" />
            Directions
          </Button>
        </div>

        <div className="text-xs text-muted-foreground">
          <p>⏰ {market.opening_hours}</p>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-5 w-5" />
          {t("back")}
        </Button>
        
        <Button 
          variant="outline" 
          size="sm" 
          onClick={handleRefresh}
          disabled={loading}
        >
          <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>

      <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
        <Store className="h-7 w-7 text-primary" />
        Real-Time Markets & Factories
      </h1>

      {/* Location Search */}
      <Card>
        <CardContent className="p-4 space-y-4">
          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-primary shrink-0" />
            <h3 className="font-semibold">Search Markets by Location</h3>
          </div>
          
          <div className="space-y-3">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-primary z-10 shrink-0" />
                <Input
                  type="text"
                  placeholder="Enter city name (Chennai, Coimbatore, Madurai...)"
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="pl-10 h-10 text-base"
                />
              </div>
              <Button 
                variant={isListeningLocation ? "destructive" : "outline"}
                size="icon" 
                className="h-10 w-10 shrink-0"
                onClick={toggleLocationVoiceInput}
                title={isListeningLocation ? "Stop listening" : "Use voice for location"}
              >
                {isListeningLocation ? (
                  <MicOff className="h-5 w-5" />
                ) : (
                  <Volume2 className="h-5 w-5" />
                )}
              </Button>
              <Button 
                onClick={() => handleLocationSearch()} 
                disabled={loading || (!searchLocation.trim() && !voiceLocation.trim())}
                className="h-10"
              >
                <Search className="h-4 w-4 mr-2" />
                Search
              </Button>
            </div>

            {voiceLocation && (
              <div className="p-3 bg-primary/10 rounded-md">
                <p className="text-sm font-medium flex items-center gap-2">
                  <Mic className="h-4 w-4" />
                  Voice Input:
                </p>
                <p className="text-sm mt-1">{voiceLocation}</p>
              </div>
            )}

            {locationError && (
              <p className="text-sm text-muted-foreground">{locationError}</p>
            )}

            {currentCity && (
              <div className="text-sm text-primary font-medium">
                Currently showing markets in: <span className="font-bold">{currentCity}</span>
              </div>
            )}

            <div className="flex flex-wrap gap-2 mt-2">
              {TAMIL_NADU_CITIES.slice(0, 5).map(city => (
                <Button
                  key={city}
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setSearchLocation(city)
                    handleLocationSearch(city)
                  }}
                  className="text-xs"
                >
                  {city}
                </Button>
              ))}
            </div>

            {voiceError && (
              <p className="text-xs text-destructive mt-2">{voiceError}</p>
            )}
            
            {isListeningLocation && (
              <div className="flex items-center gap-2 text-sm text-primary animate-pulse">
                <Mic className="h-4 w-4" />
                Listening... Speak city name (Chennai, Coimbatore, Madurai, etc.)
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="w-full">
          <TabsTrigger value="markets" className="flex-1">
            <Store className="mr-2 h-4 w-4 shrink-0" />
            Nearby Markets
            <Badge variant="secondary" className="ml-2">
              {filteredMarkets.length}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="factories" className="flex-1">
            <Factory className="mr-2 h-4 w-4 shrink-0" />
            Nearby Factories
            <Badge variant="secondary" className="ml-2">
              {filteredFactories.length}
            </Badge>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="markets" className="space-y-4 mt-4">
          {loading ? (
            <div className="flex justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary shrink-0" />
            </div>
          ) : filteredMarkets.length > 0 ? (
            filteredMarkets.map(renderMarketCard)
          ) : (
            <Card className="bg-muted">
              <CardContent className="p-6 text-center">
                <AlertCircle className="mx-auto mb-2 h-8 w-8 text-muted-foreground shrink-0" />
                <p>No markets found in {currentCity}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Try searching for a different location
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="factories" className="space-y-4 mt-4">
          {/* Crop Filter with Voice Assistance */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold flex items-center gap-2">
                  <Sprout className="h-5 w-5 text-primary" />
                  Filter Factories by Crop Type
                </h3>
                <Button
                  variant={isListeningCrop ? "destructive" : "outline"}
                  size="sm"
                  onClick={toggleCropVoiceInput}
                  className="gap-2"
                >
                  {isListeningCrop ? (
                    <>
                      <MicOff className="h-4 w-4" />
                      Stop
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-4 w-4" />
                      Voice
                    </>
                  )}
                </Button>
              </div>

              {voiceCrop && (
                <div className="mb-3 p-3 bg-green-50 rounded-md border border-green-200">
                  <p className="text-sm font-medium text-green-800">Voice Selected:</p>
                  <p className="text-sm text-green-700">{voiceCrop}</p>
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                {cropOptions.map(crop => (
                  <Button
                    key={crop.value}
                    size="sm"
                    variant={selectedCrop === crop.value ? "default" : "outline"}
                    className="capitalize"
                    onClick={() => setSelectedCrop(crop.value)}
                  >
                    {crop.label}
                  </Button>
                ))}

                {selectedCrop && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      setSelectedCrop(null)
                      setVoiceCrop("")
                    }}
                  >
                    Clear Filter
                  </Button>
                )}
              </div>

              {isListeningCrop && (
                <div className="mt-3 flex items-center gap-2 text-sm text-primary animate-pulse">
                  <Mic className="h-4 w-4" />
                  Listening... Say crop name (rice, tomato, onion, potato, cabbage, etc.)
                </div>
              )}
            </CardContent>
          </Card>

          {loading ? (
            <div className="flex justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary shrink-0" />
            </div>
          ) : filteredFactories.length > 0 ? (
            filteredFactories.map(renderMarketCard)
          ) : (
            <Card className="bg-muted">
              <CardContent className="p-6 text-center">
                <AlertCircle className="mx-auto mb-2 h-8 w-8 text-muted-foreground shrink-0" />
                <p>
                  {selectedCrop 
                    ? `No factories processing ${selectedCrop} in ${currentCity}`
                    : `No factories found in ${currentCity}`
                  }
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {selectedCrop && "Try a different crop or location"}
                  {!selectedCrop && "Try selecting a crop type"}
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}