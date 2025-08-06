import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { 
  Calculator, 
  Shield, 
  MapPin, 
  Timer, 
  Car, 
  Camera, 
  Phone, 
  Cloud, 
  Bell, 
  Eye, 
  Users, 
  Star,
  ArrowRight,
  ChevronRight,
  Lock,
  Heart,
  CheckCircle
} from "lucide-react";

export default function Index() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showCalculator, setShowCalculator] = useState(true);
  const [calculatorDisplay, setCalculatorDisplay] = useState("0");
  const [showSafeCab, setShowSafeCab] = useState(false);
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [estimatedFare, setEstimatedFare] = useState("$12.50");
  const [panicAlertSent, setPanicAlertSent] = useState(false);
  const [isEmergencyMode, setIsEmergencyMode] = useState(false);
  const [locationSharing, setLocationSharing] = useState(false);
  const [currentLocation, setCurrentLocation] = useState({ lat: 40.7128, lng: -74.0060 }); // NYC coordinates
  const [showTimer, setShowTimer] = useState(false);
  const [timerMinutes, setTimerMinutes] = useState(30);
  const [timerActive, setTimerActive] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [showEmergencyAlert, setShowEmergencyAlert] = useState(false);
  const [emergencyCountdown, setEmergencyCountdown] = useState(10);
  const [isDialing, setIsDialing] = useState(false);
  const [currentCall, setCurrentCall] = useState("");

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setEmail("");
    }
  };

  const handleCalculatorClick = (value: string) => {
    if (value === "C") {
      setCalculatorDisplay("0");
    } else if (value === "=") {
      try {
        const result = eval(calculatorDisplay);
        setCalculatorDisplay(result.toString());
      } catch {
        setCalculatorDisplay("Error");
      }
    } else {
      setCalculatorDisplay(prev => prev === "0" ? value : prev + value);
    }
  };

  const handlePanicAlert = () => {
    setIsEmergencyMode(true);
    setPanicAlertSent(true);

    // Simulate sending alert to guardians
    setTimeout(() => {
      // Reset emergency mode after 10 seconds
      setIsEmergencyMode(false);
      setTimeout(() => {
        setPanicAlertSent(false);
      }, 3000);
    }, 10000);
  };

  const handleLocationToggle = (checked: boolean) => {
    setLocationSharing(checked);
    if (checked) {
      // Simulate getting current location
      setTimeout(() => {
        setCurrentLocation({
          lat: 40.7128 + (Math.random() - 0.5) * 0.01,
          lng: -74.0060 + (Math.random() - 0.5) * 0.01
        });
      }, 1000);
    }
  };

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const emergencyTimerRef = useRef<NodeJS.Timeout | null>(null);

  const startTimer = () => {
    setTimeRemaining(timerMinutes * 60);
    setTimerActive(true);
    setShowTimer(false);
  };

  const stopTimer = () => {
    setTimerActive(false);
    setTimeRemaining(0);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  const handleEmergencyCancel = () => {
    setShowEmergencyAlert(false);
    setEmergencyCountdown(10);
    if (emergencyTimerRef.current) {
      clearInterval(emergencyTimerRef.current);
    }
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleQuickDial = (contactType: string, number: string) => {
    setCurrentCall(contactType);
    setIsDialing(true);

    // Simulate dialing process
    setTimeout(() => {
      setIsDialing(false);
      setCurrentCall("");
    }, 3000);
  };

  // Main timer countdown
  useEffect(() => {
    if (timerActive && timeRemaining > 0) {
      timerRef.current = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            setTimerActive(false);
            setShowEmergencyAlert(true);
            setEmergencyCountdown(10);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [timerActive, timeRemaining]);

  // Emergency alert countdown
  useEffect(() => {
    if (showEmergencyAlert && emergencyCountdown > 0) {
      emergencyTimerRef.current = setInterval(() => {
        setEmergencyCountdown(prev => {
          if (prev <= 1) {
            // Trigger emergency alert
            handlePanicAlert();
            setShowEmergencyAlert(false);
            return 10;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (emergencyTimerRef.current) {
        clearInterval(emergencyTimerRef.current);
      }
    }

    return () => {
      if (emergencyTimerRef.current) {
        clearInterval(emergencyTimerRef.current);
      }
    };
  }, [showEmergencyAlert, emergencyCountdown]);

  const calculatorButtons = [
    "C", "+/-", "%", "÷",
    "7", "8", "9", "×",
    "4", "5", "6", "-",
    "1", "2", "3", "+",
    "0", ".", "="
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section with Disguised Calculator */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background to-muted py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                  <Shield className="w-4 h-4 mr-2" />
                  Stay Safe & Secure
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight">
                  LockDown
                  <span className="block text-primary">Stay Safe</span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-xl leading-relaxed">
                  The disguised personal safety app that looks like a calculator but provides 
                  emergency protection wherever you are. Perfect for travel, walking alone, 
                  workplace, or home safety.
                </p>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  Try Demo
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button variant="outline" size="lg">
                  Get Early Access
                </Button>
              </div>

              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  <span>10,000+ users protected</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 fill-warning text-warning" />
                  <span>4.9/5 rating</span>
                </div>
              </div>
            </div>

            {/* Disguised Calculator Interface */}
            <div className="flex justify-center">
              <Card className="w-80 bg-card/80 backdrop-blur border-2">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium text-foreground">Calculator</h3>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowCalculator(!showCalculator)}
                        className="text-xs text-muted-foreground hover:text-primary"
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        {showCalculator ? 'Show Safety' : 'Show Calculator'}
                      </Button>
                    </div>
                    
                    {showCalculator ? (
                      <div className="space-y-4">
                        <div className="bg-muted/50 p-4 rounded-lg text-right text-2xl font-mono border">
                          {calculatorDisplay}
                        </div>
                        <div className="grid grid-cols-4 gap-2">
                          {calculatorButtons.map((btn, idx) => (
                            <Button
                              key={idx}
                              variant={["C", "+/-", "%", "÷", "×", "-", "+", "="].includes(btn) ? "secondary" : "outline"}
                              className={`h-12 ${btn === "0" ? "col-span-2" : ""}`}
                              onClick={() => handleCalculatorClick(btn)}
                            >
                              {btn}
                            </Button>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-3">
                          <Button
                            className="h-16 bg-red-500 hover:bg-red-600 text-white flex-col gap-1 rounded-modern shadow-soft-md hover:shadow-soft-lg transition-all"
                            onClick={handlePanicAlert}
                          >
                            <Bell className="w-6 h-6" />
                            <span className="text-xs">Panic Alert</span>
                          </Button>
                          <Button className="h-16 bg-primary hover:bg-primary/90 flex-col gap-1">
                            <MapPin className="w-6 h-6" />
                            <span className="text-xs">GPS Track</span>
                          </Button>
                          <Button
                            className="h-16 bg-success hover:bg-success/90 flex-col gap-1"
                            onClick={() => setShowSafeCab(true)}
                          >
                            <Car className="w-6 h-6" />
                            <span className="text-xs">SafeCab</span>
                          </Button>
                          <Button
                            className="h-16 bg-amber-500 hover:bg-amber-600 text-white flex-col gap-1 rounded-modern shadow-soft-md hover:shadow-soft-lg transition-all"
                            onClick={() => setShowTimer(true)}
                          >
                            <Timer className="w-6 h-6" />
                            <span className="text-xs">Safety Timer</span>
                          </Button>
                        </div>
                        <Button className="w-full bg-destructive hover:bg-destructive/90">
                          <Phone className="w-4 h-4 mr-2" />
                          Emergency Call
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Panic Alert Section */}
      <section className={`py-12 transition-all duration-500 ${isEmergencyMode ? 'bg-red-600' : 'bg-white'} border-b`}>
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            {panicAlertSent ? (
              <div className="space-y-4 animate-pulse">
                <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h2 className={`text-2xl font-bold ${isEmergencyMode ? 'text-white' : 'text-green-600'}`}>
                  Alert sent to guardians!
                </h2>
                <p className={`${isEmergencyMode ? 'text-red-100' : 'text-slate-600'}`}>
                  Emergency notification sent to your trusted contacts and local authorities.
                  Help is on the way. Stay calm and stay safe.
                </p>
                <div className={`text-sm ${isEmergencyMode ? 'text-red-200' : 'text-slate-500'}`}>
                  🚨 Emergency services have been notified • GPS location shared • Guardians alerted
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-2xl font-bold text-slate-800">Emergency Assistance</h2>
                  <p className="text-slate-600">
                    In case of emergency, use the large panic button below to instantly alert your guardians and emergency services.
                  </p>
                </div>

                <Button
                  onClick={handlePanicAlert}
                  className="w-full max-w-sm mx-auto h-20 bg-red-600 hover:bg-red-700 text-white text-xl font-bold rounded-modern-lg shadow-soft-xl hover:shadow-soft-xl hover:scale-105 transition-all duration-200 border-4 border-red-500"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <Bell className="w-8 h-8 animate-pulse" />
                    </div>
                    <div className="text-left">
                      <div className="text-xl">PANIC ALERT</div>
                      <div className="text-sm font-normal opacity-90">Tap for immediate help</div>
                    </div>
                  </div>
                </Button>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-slate-500 max-w-xl mx-auto">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span>Alerts guardians</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>Shares location</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    <span>Calls emergency</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Quick Dial Emergency Contacts */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-2">Quick Emergency Dial</h2>
              <p className="text-slate-600">
                One-tap access to your most important emergency contacts
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  label: "Guardian",
                  number: "+1 (555) 123-4567",
                  description: "Primary emergency contact",
                  icon: Users,
                  color: "bg-blue-600 hover:bg-blue-700",
                  bgColor: "bg-blue-50",
                  textColor: "text-blue-600"
                },
                {
                  label: "Police",
                  number: "911",
                  description: "Emergency services",
                  icon: Shield,
                  color: "bg-red-600 hover:bg-red-700",
                  bgColor: "bg-red-50",
                  textColor: "text-red-600"
                },
                {
                  label: "Help Center",
                  number: "+1 (555) 987-6543",
                  description: "24/7 support hotline",
                  icon: Heart,
                  color: "bg-green-600 hover:bg-green-700",
                  bgColor: "bg-green-50",
                  textColor: "text-green-600"
                }
              ].map((contact, idx) => (
                <Card key={idx} className={`border border-gray-200 rounded-modern-lg shadow-soft-md hover:shadow-soft-lg transition-all duration-300 overflow-hidden ${contact.bgColor}/50`}>
                  <CardContent className="p-6">
                    <div className="text-center space-y-4">
                      <div className={`w-16 h-16 mx-auto ${contact.bgColor} rounded-modern-lg flex items-center justify-center shadow-soft`}>
                        <contact.icon className={`w-8 h-8 ${contact.textColor}`} />
                      </div>

                      <div className="space-y-2">
                        <h3 className="text-xl font-bold text-slate-800">{contact.label}</h3>
                        <p className="text-sm text-slate-600">{contact.description}</p>
                        <div className="text-lg font-mono text-slate-700">{contact.number}</div>
                      </div>

                      <Button
                        className={`w-full h-12 ${contact.color} text-white rounded-modern shadow-soft-md hover:shadow-soft-lg transition-all duration-200 hover:scale-105 active:scale-95`}
                        onClick={() => handleQuickDial(contact.label, contact.number)}
                        disabled={isDialing}
                      >
                        {isDialing && currentCall === contact.label ? (
                          <div className="flex items-center gap-2">
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            <span>Calling...</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <Phone className="w-5 h-5" />
                            <span>Call {contact.label}</span>
                          </div>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Call Status */}
            {isDialing && (
              <div className="mt-8 max-w-md mx-auto">
                <Card className="border border-blue-200 bg-blue-50 rounded-modern-lg shadow-soft">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                        <Phone className="w-5 h-5 text-white animate-pulse" />
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-blue-800">Calling {currentCall}...</div>
                        <div className="text-sm text-blue-600">Connecting to emergency contact</div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-blue-300 text-blue-600 hover:bg-blue-100"
                          onClick={() => {
                            setIsDialing(false);
                            setCurrentCall("");
                          }}
                        >
                          End Call
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Quick Access Info */}
            <div className="mt-8 text-center">
              <div className="inline-flex items-center gap-2 bg-slate-100 rounded-modern px-4 py-2 text-sm text-slate-600">
                <Lock className="w-4 h-4" />
                <span>All calls are logged and shared with your guardian network</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Location Sharing Section */}
      <section className="py-16 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-slate-800 mb-4">Live Location Sharing</h2>
              <p className="text-slate-600 max-w-2xl mx-auto">
                Keep your guardians informed of your whereabouts with real-time location sharing.
                Toggle on to share your location securely with trusted contacts.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 items-start">
              {/* Controls */}
              <Card className="border border-blue-200/50 rounded-modern-lg shadow-soft-lg bg-white/90 backdrop-blur">
                <CardContent className="p-6 space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                        <MapPin className="w-5 h-5 text-blue-600" />
                        Share Location with Guardian
                      </Label>
                      <p className="text-sm text-slate-600">
                        Allow guardians to see your real-time location
                      </p>
                    </div>
                    <Switch
                      checked={locationSharing}
                      onCheckedChange={handleLocationToggle}
                      className="data-[state=checked]:bg-blue-600"
                    />
                  </div>

                  {locationSharing && (
                    <div className="space-y-4 animate-in slide-in-from-top-4 duration-300">
                      <div className="bg-green-50 border border-green-200 rounded-modern p-4">
                        <div className="flex items-center gap-2 text-green-700">
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                          <span className="text-sm font-medium">Location sharing active</span>
                        </div>
                        <p className="text-xs text-green-600 mt-1">
                          Your guardians can now see your real-time location
                        </p>
                      </div>

                      <div className="space-y-3">
                        <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                          <Users className="w-4 h-4 text-blue-600" />
                          Connected Guardians
                        </h3>
                        <div className="space-y-2">
                          {[
                            { name: "Mom", status: "online", lastSeen: "now" },
                            { name: "Emergency Contact", status: "online", lastSeen: "2m ago" },
                            { name: "Close Friend", status: "offline", lastSeen: "1h ago" }
                          ].map((guardian, idx) => (
                            <div key={idx} className="flex items-center justify-between p-2 bg-slate-50 rounded-modern text-sm">
                              <div className="flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full ${guardian.status === 'online' ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                                <span className="font-medium">{guardian.name}</span>
                              </div>
                              <span className="text-slate-500 text-xs">{guardian.lastSeen}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {!locationSharing && (
                    <div className="text-center py-4">
                      <div className="w-12 h-12 mx-auto bg-slate-100 rounded-full flex items-center justify-center mb-2">
                        <MapPin className="w-6 h-6 text-slate-400" />
                      </div>
                      <p className="text-sm text-slate-500">Location sharing is disabled</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Map Placeholder */}
              <Card className="border border-blue-200/50 rounded-modern-lg shadow-soft-lg bg-white overflow-hidden">
                <CardContent className="p-0">
                  <div className="relative h-96 bg-gradient-to-br from-blue-100 to-blue-200">
                    {locationSharing ? (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="space-y-4 text-center">
                          {/* GPS Icon with animation */}
                          <div className="relative mx-auto w-16 h-16">
                            <div className="absolute inset-0 bg-blue-600 rounded-full animate-ping opacity-20"></div>
                            <div className="relative w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center shadow-soft-lg">
                              <MapPin className="w-8 h-8 text-white" />
                            </div>
                          </div>

                          <div className="space-y-2">
                            <h3 className="text-lg font-semibold text-blue-800">Live Location Active</h3>
                            <p className="text-sm text-blue-600">
                              Lat: {currentLocation.lat.toFixed(6)}<br/>
                              Lng: {currentLocation.lng.toFixed(6)}
                            </p>
                            <div className="flex items-center justify-center gap-1 text-xs text-blue-500">
                              <div className="w-1 h-1 bg-blue-500 rounded-full animate-pulse"></div>
                              <span>Updating every 30 seconds</span>
                            </div>
                          </div>

                          {/* Mock map features */}
                          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur rounded-modern p-2 shadow-soft text-xs">
                            <div className="flex items-center gap-1 text-green-600">
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              <span>GPS Signal Strong</span>
                            </div>
                          </div>

                          <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur rounded-modern p-2 shadow-soft text-xs">
                            <div className="text-slate-600">
                              Accuracy: ±3m
                            </div>
                          </div>

                          {/* Mock location markers */}
                          <div className="absolute top-1/3 left-1/4 w-3 h-3 bg-red-500 rounded-full border-2 border-white shadow-soft"></div>
                          <div className="absolute bottom-1/3 right-1/3 w-2 h-2 bg-yellow-500 rounded-full border border-white"></div>
                        </div>
                      </div>
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center space-y-3">
                          <div className="w-16 h-16 mx-auto bg-white/50 rounded-full flex items-center justify-center">
                            <MapPin className="w-8 h-8 text-slate-400" />
                          </div>
                          <h3 className="text-lg font-semibold text-slate-600">Map View</h3>
                          <p className="text-sm text-slate-500 max-w-xs">
                            Enable location sharing to see your real-time position and share it with guardians
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Map grid pattern */}
                    <div className="absolute inset-0 opacity-10">
                      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
                          </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#grid)" />
                      </svg>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Essential Safety Features</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive protection disguised as everyday apps. Stay safe without drawing attention.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Eye,
                title: "Stealth Mode",
                description: "Appears as a calculator or gallery app. Nobody knows it's a safety tool.",
                color: "text-primary"
              },
              {
                icon: MapPin,
                title: "GPS Tracking",
                description: "Real-time location sharing with trusted contacts and emergency services.",
                color: "text-accent"
              },
              {
                icon: Timer,
                title: "Panic Timer",
                description: "Set safety timers that alert guardians if you don't check in.",
                color: "text-warning"
              },
              {
                icon: Car,
                title: "SafeCab Booking",
                description: "Quick access to verified safe transportation with automatic tracking.",
                color: "text-success"
              },
              {
                icon: Camera,
                title: "Camera & Mic Access",
                description: "Instant photo/video evidence recording with cloud backup.",
                color: "text-destructive"
              },
              {
                icon: Bell,
                title: "Auto-Alerts",
                description: "Intelligent alerts to guardians and authorities based on your situation.",
                color: "text-primary"
              },
              {
                icon: Cloud,
                title: "Cloud Backup",
                description: "All safety data automatically backed up and accessible from anywhere.",
                color: "text-accent"
              },
              {
                icon: Users,
                title: "Guardian Network",
                description: "Connect trusted contacts who can monitor your safety status.",
                color: "text-success"
              },
              {
                icon: Lock,
                title: "Secure & Private",
                description: "End-to-end encryption ensures your safety data stays protected.",
                color: "text-warning"
              }
            ].map((feature, idx) => (
              <Card key={idx} className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className={`w-12 h-12 rounded-lg bg-muted/50 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <feature.icon className={`w-6 h-6 ${feature.color}`} />
                    </div>
                    <h3 className="text-xl font-semibold">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">How LockDown Works</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Simple, discreet, and effective safety protection in 3 easy steps.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  step: "01",
                  title: "Download & Disguise",
                  description: "Install LockDown and choose your disguise - calculator, gallery, or notes app. Set up your guardian contacts.",
                  icon: Shield
                },
                {
                  step: "02", 
                  title: "Activate Protection",
                  description: "Enable safety features like GPS tracking, panic timer, and auto-alerts. Everything works silently in the background.",
                  icon: CheckCircle
                },
                {
                  step: "03",
                  title: "Stay Protected",
                  description: "Use the app normally. In emergencies, quick access to panic alerts, SafeCab, and instant guardian notifications.",
                  icon: Heart
                }
              ].map((step, idx) => (
                <div key={idx} className="relative group">
                  <div className="text-center space-y-6">
                    <div className="relative">
                      <div className="w-20 h-20 mx-auto bg-primary/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <step.icon className="w-10 h-10 text-primary" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                        {step.step}
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>
                  
                  {idx < 2 && (
                    <div className="hidden md:block absolute top-10 -right-4 w-8 h-8">
                      <ChevronRight className="w-8 h-8 text-muted-foreground/30" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Trusted by Thousands</h2>
            <p className="text-xl text-muted-foreground">
              Real stories from people who stayed safe with LockDown.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: "Sarah Chen",
                role: "College Student",
                content: "LockDown saved me during a late-night walk home. The panic timer automatically alerted my friends when I didn't check in. They found me quickly and I felt so much safer knowing help was on the way.",
                rating: 5,
                avatar: "SC"
              },
              {
                name: "Miguel Rodriguez", 
                role: "Solo Traveler",
                content: "As someone who travels alone frequently, LockDown gives me peace of mind. The disguised interface is genius - nobody knows I have safety features running. The GPS tracking kept my family updated throughout my trip.",
                rating: 5,
                avatar: "MR"
              },
              {
                name: "Emma Thompson",
                role: "Night Shift Worker", 
                content: "Working late shifts in the city was scary until I found LockDown. The SafeCab feature connects me with verified drivers, and my manager gets automatic safety updates. I feel protected every night.",
                rating: 5,
                avatar: "ET"
              }
            ].map((testimonial, idx) => (
              <Card key={idx} className="group hover:shadow-lg transition-all">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-warning text-warning" />
                      ))}
                    </div>
                    <p className="text-muted-foreground leading-relaxed italic">
                      "{testimonial.content}"
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-semibold">
                        {testimonial.avatar}
                      </div>
                      <div>
                        <div className="font-semibold">{testimonial.name}</div>
                        <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl lg:text-4xl font-bold">
              Ready to Stay Safe with LockDown?
            </h2>
            <p className="text-xl text-muted-foreground">
              Join thousands of users who trust LockDown for their personal safety. 
              Get early access and be among the first to experience true disguised protection.
            </p>
            
            <div className="max-w-md mx-auto">
              {isSubmitted ? (
                <div className="bg-success/10 text-success border border-success/20 rounded-lg p-4 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  <span>Thanks! We'll notify you when LockDown is ready.</span>
                </div>
              ) : (
                <form onSubmit={handleEmailSubmit} className="flex gap-2">
                  <Input
                    type="email"
                    placeholder="Enter your email for early access"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1"
                  />
                  <Button type="submit" className="bg-primary hover:bg-primary/90">
                    Get Early Access
                  </Button>
                </form>
              )}
            </div>

            <div className="flex justify-center gap-8 pt-8">
              <Button size="lg" className="bg-accent hover:bg-accent/90">
                Try Demo
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button variant="outline" size="lg">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-foreground/5 border-t">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Shield className="w-6 h-6 text-primary" />
              <span className="text-xl font-bold">LockDown</span>
              <span className="text-muted-foreground">Stay Safe</span>
            </div>
            <div className="text-sm text-slate-600">
              © 2024 LockDown. Keeping you safe, anywhere, anytime.
            </div>
          </div>
        </div>
      </footer>

      {/* SafeCab Booking Dialog */}
      <Dialog open={showSafeCab} onOpenChange={setShowSafeCab}>
        <DialogContent className="sm:max-w-md rounded-modern-lg shadow-soft-xl border border-blue-200/50">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-slate-800">
              <Car className="w-5 h-5 text-blue-600" />
              Book SafeCab
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="pickup">Pickup Location</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 w-4 h-4 text-blue-500" />
                  <Input
                    id="pickup"
                    placeholder="Enter pickup location"
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                    className="pl-10 rounded-modern border-blue-200 focus:border-blue-400 focus:ring-blue-400"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="dropoff">Drop-off Location</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 w-4 h-4 text-red-500" />
                  <Input
                    id="dropoff"
                    placeholder="Enter destination"
                    value={dropoff}
                    onChange={(e) => setDropoff(e.target.value)}
                    className="pl-10 rounded-modern border-blue-200 focus:border-blue-400 focus:ring-blue-400"
                  />
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-modern-lg space-y-3 border border-blue-200/50">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Estimated Fare</span>
                <span className="text-lg font-bold text-blue-600">{estimatedFare}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Estimated Time</span>
                <span>8-12 minutes</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Safety Features</span>
                <div className="flex gap-1">
                  <Badge variant="outline" className="text-xs bg-green-50 text-green-600 border-green-200 rounded-modern">
                    <Shield className="w-3 h-3 mr-1" />
                    Tracked
                  </Badge>
                  <Badge variant="outline" className="text-xs bg-blue-50 text-blue-600 border-blue-200 rounded-modern">
                    <Bell className="w-3 h-3 mr-1" />
                    Alerts
                  </Badge>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Button
                className="w-full bg-blue-600 hover:bg-blue-700 text-white h-12 rounded-modern shadow-soft-md hover:shadow-soft-lg transition-all"
                disabled={!pickup || !dropoff}
              >
                <Car className="w-4 h-4 mr-2" />
                Book SafeCab
              </Button>

              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" size="sm" className="rounded-modern border-blue-200 text-blue-600 hover:bg-blue-50">
                  <Phone className="w-4 h-4 mr-1" />
                  Call Driver
                </Button>
                <Button variant="outline" size="sm" className="rounded-modern border-blue-200 text-blue-600 hover:bg-blue-50">
                  <Users className="w-4 h-4 mr-1" />
                  Share Trip
                </Button>
              </div>
            </div>

            <div className="text-xs text-muted-foreground text-center">
              🛡️ All SafeCab rides include automatic GPS tracking and guardian alerts
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
