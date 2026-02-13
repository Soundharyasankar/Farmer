"use client"

import React from "react"
import { useState, useRef, useEffect, useCallback } from "react"
import { useLanguage } from "@/lib/language-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowLeft, 
  Camera,
  Upload,
  MapPin,
  Clock,
  CheckCircle2,
  Shield,
  X,
  SwitchCamera,
  Loader2,
  Share2,
  PhoneCall
} from "lucide-react"

interface PhotoUploadPageProps {
  onBack: () => void
}

interface UploadedPhoto {
  id: string
  imageUrl: string
  location: {
    lat: number
    lng: number
    address: string
  }
  timestamp: Date
  crop?: string
  published?: boolean
}

interface Factory {
  id: string
  name: string
  contact: string
  lat: number
  lng: number
}

export function PhotoUploadPage({ onBack }: PhotoUploadPageProps) {
  const { t } = useLanguage()
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  const [isCameraOpen, setIsCameraOpen] = useState(false)
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null)
  const [facingMode, setFacingMode] = useState<"user" | "environment">("environment")
  const [photos, setPhotos] = useState<UploadedPhoto[]>([])
  const [currentLocation, setCurrentLocation] = useState<{ lat: number; lng: number; address: string } | null>(null)
  const [isGettingLocation, setIsGettingLocation] = useState(false)
  const [cameraError, setCameraError] = useState<string | null>(null)

  // Mock nearby factories
  const factories: Factory[] = [
    { id: "f1", name: "Fresh Foods Pvt Ltd", contact: "9876543210", lat: 10.7910, lng: 78.7050 },
    { id: "f2", name: "AgriPackers", contact: "9123456780", lat: 10.7890, lng: 78.7060 },
    { id: "f3", name: "Veggie Hub", contact: "9000001234", lat: 10.7920, lng: 78.7070 }
  ]

  // Get current location
  const getLocation = useCallback(async () => {
    setIsGettingLocation(true)
    
    if (!navigator.geolocation) {
      setCurrentLocation({
        lat: 10.7905,
        lng: 78.7047,
        address: "Trichy, Tamil Nadu (Default)"
      })
      setIsGettingLocation(false)
      return
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords
        
        // Reverse geocode to get address
        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          )
          const data = await response.json()
          const address = data.display_name?.split(",").slice(0, 3).join(", ") || "Unknown Location"
          
          setCurrentLocation({
            lat: latitude,
            lng: longitude,
            address
          })
        } catch {
          setCurrentLocation({
            lat: latitude,
            lng: longitude,
            address: `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`
          })
        }
        setIsGettingLocation(false)
      },
      (error) => {
        console.log("[v0] Location error:", error.message)
        setCurrentLocation({
          lat: 10.7905,
          lng: 78.7047,
          address: "Trichy, Tamil Nadu (Default)"
        })
        setIsGettingLocation(false)
      },
      { enableHighAccuracy: true, timeout: 10000 }
    )
  }, [])

  useEffect(() => { getLocation() }, [getLocation])

  // Open camera
  const openCamera = async () => {
    setCameraError(null)
    try {
      if (cameraStream) cameraStream.getTracks().forEach(track => track.stop())
      const constraints: MediaStreamConstraints = {
        video: { facingMode, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false
      }
      const stream = await navigator.mediaDevices.getUserMedia(constraints)
      setCameraStream(stream)
      setIsCameraOpen(true)
      setTimeout(() => {
        if (videoRef.current) { videoRef.current.srcObject = stream; videoRef.current.play().catch(console.log) }
      }, 100)
    } catch (error) {
      console.log("[v0] Camera error:", error)
      setCameraError("Could not access camera. Please check permissions or use file upload.")
    }
  }

  const closeCamera = () => {
    if (cameraStream) cameraStream.getTracks().forEach(track => track.stop())
    setCameraStream(null)
    setIsCameraOpen(false)
  }

  const switchCamera = async () => {
    setFacingMode(facingMode === "user" ? "environment" : "user")
    if (isCameraOpen) {
      closeCamera()
      setTimeout(openCamera, 300)
    }
  }

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current || !currentLocation) return
    const video = videoRef.current
    const canvas = canvasRef.current
    const context = canvas.getContext("2d")
    if (!context) return
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    context.drawImage(video, 0, 0, canvas.width, canvas.height)
    const imageUrl = canvas.toDataURL("image/jpeg", 0.8)
    const newPhoto: UploadedPhoto = { id: Date.now().toString(), imageUrl, location: currentLocation, timestamp: new Date(), published: false }
    setPhotos(prev => [newPhoto, ...prev])
    closeCamera()
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file || !currentLocation) return
    const reader = new FileReader()
    reader.onload = (e) => {
      const imageUrl = e.target?.result as string
      const newPhoto: UploadedPhoto = { id: Date.now().toString(), imageUrl, location: currentLocation, timestamp: new Date(), published: false }
      setPhotos(prev => [newPhoto, ...prev])
    }
    reader.readAsDataURL(file)
    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  const deletePhoto = (id: string) => setPhotos(prev => prev.filter(photo => photo.id !== id))

  // Publish photo
  const publishPhoto = (id: string) => {
    setPhotos(prev => prev.map(p => p.id === id ? { ...p, published: true } : p))
  }

  // Share photo
  const sharePhoto = (photo: UploadedPhoto) => {
    if (navigator.share) {
      navigator.share({
        title: "Crop Photo",
        text: `Check out this crop at ${photo.location.address}`,
        url: photo.imageUrl
      }).catch(console.log)
    } else {
      alert("Share not supported, copy the photo manually!")
    }
  }

  // Calculate distance in km (Haversine formula)
  const getDistanceKm = (lat1: number, lng1: number, lat2: number, lng2: number) => {
    const R = 6371
    const dLat = (lat2-lat1) * Math.PI/180
    const dLng = (lng2-lng1) * Math.PI/180
    const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLng/2)**2
    const c = 2*Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
    return R*c
  }

  useEffect(() => {
    return () => { if (cameraStream) cameraStream.getTracks().forEach(track => track.stop()) }
  }, [cameraStream])

  // Filter nearby factories within 5 km
  const nearbyFactories = currentLocation ? factories
    .map(f => ({ ...f, distance: getDistanceKm(currentLocation.lat, currentLocation.lng, f.lat, f.lng) }))
    .filter(f => f.distance <= 5)
    .sort((a,b) => a.distance - b.distance) : []

  return (
    <div className="flex flex-col gap-4">
      <Button variant="ghost" onClick={onBack} className="self-start gap-2">
        <ArrowLeft className="h-5 w-5" /> {t("back")}
      </Button>

      <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
        <Camera className="h-7 w-7 text-primary" /> {t("geoTaggedUpload")}
      </h1>

      {/* Location Card */}
      <Card>
        <CardContent className="p-4 flex items-center gap-3">
          <MapPin className="h-5 w-5 text-accent-foreground" />
          <div className="flex-1">
            {isGettingLocation ? (
              <div className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Getting location...</span>
              </div>
            ) : (
              <p className="font-medium text-foreground">{currentLocation?.address || "Unknown"}</p>
            )}
          </div>
          <Button variant="outline" size="sm" onClick={getLocation} disabled={isGettingLocation}>Refresh</Button>
        </CardContent>
      </Card>

      {/* Camera */}
      {isCameraOpen && (
        <Card className="overflow-hidden">
          <CardContent className="p-0 relative">
            <video ref={videoRef} autoPlay playsInline muted className="w-full h-64 object-cover bg-muted" />
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4">
              <Button variant="outline" size="icon" className="h-12 w-12 rounded-full bg-background/80" onClick={switchCamera}>
                <SwitchCamera className="h-5 w-5" />
              </Button>
              <Button size="icon" className="h-16 w-16 rounded-full bg-primary" onClick={capturePhoto}>
                <Camera className="h-8 w-8" />
              </Button>
              <Button variant="outline" size="icon" className="h-12 w-12 rounded-full bg-background/80" onClick={closeCamera}>
                <X className="h-5 w-5" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <canvas ref={canvasRef} className="hidden" />
      <input ref={fileInputRef} type="file" accept="image/*" capture="environment" onChange={handleFileUpload} className="hidden" />

      {/* Action Buttons */}
      {!isCameraOpen && (
        <div className="grid grid-cols-2 gap-4">
          <Button className="h-16 text-lg flex-col gap-1" onClick={openCamera}>
            <Camera className="h-6 w-6" /> {t("takePhoto")}
          </Button>
          <Button variant="outline" className="h-16 text-lg flex-col gap-1 bg-transparent" onClick={() => fileInputRef.current?.click()}>
            <Upload className="h-6 w-6" /> {t("uploadPhoto")}
          </Button>
        </div>
      )}

      {/* Uploaded Photos */}
      {photos.length > 0 && photos.map(photo => (
        <Card key={photo.id}>
          <CardContent className="space-y-2">
            <div className="relative">
              <img src={photo.imageUrl} alt="Crop" className="w-full h-48 object-cover rounded-lg" />
              <Button variant="destructive" size="icon" className="absolute top-2 right-2 h-8 w-8" onClick={() => deletePhoto(photo.id)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex gap-2">
              {!photo.published && <Button size="sm" onClick={() => publishPhoto(photo.id)}>Publish</Button>}
              <Button size="sm" onClick={() => sharePhoto(photo)}>Share <Share2 className="h-4 w-4" /></Button>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" /> {photo.location.address}
              <Clock className="h-4 w-4" /> {photo.timestamp.toLocaleString()}
            </div>

            {/* Nearby Factories */}
            {photo.published && nearbyFactories.length > 0 && (
              <div className="space-y-2 mt-2">
                <p className="font-medium text-foreground">Nearby Factories</p>
                {nearbyFactories.map(f => (
                  <div key={f.id} className="flex items-center justify-between p-2 border rounded-lg">
                    <div>
                      <p className="font-medium">{f.name}</p>
                      <p className="text-sm text-muted-foreground">{f.distance.toFixed(2)} km away</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => window.open(`tel:${f.contact}`)}>
                        <PhoneCall className="h-4 w-4" /> Call
                      </Button>
                      <Button size="sm" onClick={() => alert(`Booked ${f.name} for your crop!`)}>
                        Book
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
