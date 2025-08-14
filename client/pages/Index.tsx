import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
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
  CheckCircle,
  AlertTriangle,
  Home,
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
  const [currentLocation, setCurrentLocation] = useState({
    lat: 40.7128,
    lng: -74.006,
  });
  const [showTimer, setShowTimer] = useState(false);
  const [timerMinutes, setTimerMinutes] = useState(30);
  const [timerActive, setTimerActive] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [showEmergencyAlert, setShowEmergencyAlert] = useState(false);
  const [emergencyCountdown, setEmergencyCountdown] = useState(10);
  const [isDialing, setIsDialing] = useState(false);
  const [currentCall, setCurrentCall] = useState("");
  const [activeTab, setActiveTab] = useState("home");
  const [riskLevel, setRiskLevel] = useState<"low" | "moderate" | "high">(
    "low",
  );
  const [showComingSoon, setShowComingSoon] = useState(false);
  const [comingSoonMessage, setComingSoonMessage] = useState("");
  const [showSafetyTimer, setShowSafetyTimer] = useState(false);
  const [isEmergencyCall, setIsEmergencyCall] = useState(false);
  const [passiveTriggerActive, setPassiveTriggerActive] = useState(true);
  const [passiveTriggerCountdown, setPassiveTriggerCountdown] = useState(15);
  const [showPassiveAlert, setShowPassiveAlert] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingStatus, setRecordingStatus] = useState("");
  const [mediaStream, setMediaStream] = useState<MediaStream | null>(null);
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(
    null,
  );
  const [recordedBlobs, setRecordedBlobs] = useState<Blob[]>([]);
  const [recordingStartTime, setRecordingStartTime] = useState<Date | null>(
    null,
  );
  const [secretCodeInput, setSecretCodeInput] = useState("");
  const [permissionStatus, setPermissionStatus] = useState<{
    camera: "unknown" | "granted" | "denied" | "checking";
    microphone: "unknown" | "granted" | "denied" | "checking";
  }>({ camera: "unknown", microphone: "unknown" });

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setEmail("");
    }
  };

  const handleCalculatorClick = (value: string) => {
    // Reset passive trigger on any interaction
    resetPassiveTrigger();

    // Track secret code input sequence
    const newSecretInput = secretCodeInput + value;
    setSecretCodeInput(newSecretInput);

    // Check for secret emergency codes
    const secretCodes = ["777#", "0000=", "911=", "SOS#"];
    const matchedCode = secretCodes.find((code) =>
      newSecretInput.includes(code),
    );

    if (matchedCode) {
      // Silent emergency activation - no visual indication
      activateSilentEmergency();
      // Clear the secret input to prevent repeated triggers
      setSecretCodeInput("");
      // Continue with normal calculator operation to maintain disguise
    }

    // Clear secret input if it gets too long (prevent memory buildup)
    if (newSecretInput.length > 20) {
      setSecretCodeInput(newSecretInput.slice(-10));
    }

    if (value === "C") {
      setCalculatorDisplay("0");
      setSecretCodeInput(""); // Clear secret input on calculator clear
    } else if (value === "=") {
      try {
        const result = eval(calculatorDisplay);
        setCalculatorDisplay(result.toString());
      } catch {
        setCalculatorDisplay("Error");
      }
    } else {
      setCalculatorDisplay((prev) => (prev === "0" ? value : prev + value));
    }
  };

  const handlePanicAlert = () => {
    setIsEmergencyMode(true);
    setPanicAlertSent(true);

    // Start emergency recording when panic alert is triggered
    startEmergencyRecording();

    setTimeout(() => {
      setIsEmergencyMode(false);
      setTimeout(() => {
        setPanicAlertSent(false);
      }, 3000);
    }, 10000);
  };

  const handleLocationToggle = (checked: boolean) => {
    setLocationSharing(checked);
    if (checked) {
      setTimeout(() => {
        setCurrentLocation({
          lat: 40.7128 + (Math.random() - 0.5) * 0.01,
          lng: -74.006 + (Math.random() - 0.5) * 0.01,
        });
      }, 1000);
    }
  };

  const handleQuickDial = (contactType: string, number: string) => {
    setCurrentCall(contactType);
    setIsDialing(true);

    setTimeout(() => {
      setIsDialing(false);
      setCurrentCall("");
    }, 3000);
  };

  const showComingSoonPopup = (feature: string) => {
    setComingSoonMessage(`${feature} - Coming Soon!`);
    setShowComingSoon(true);
    setTimeout(() => setShowComingSoon(false), 3000);
  };

  const handleEmergencyCall = () => {
    setIsEmergencyCall(true);
    setCurrentCall("Emergency Services");
    setIsDialing(true);

    setTimeout(() => {
      setIsDialing(false);
      setIsEmergencyCall(false);
      setCurrentCall("");
    }, 4000);
  };

  const startSafetyTimer = () => {
    setShowSafetyTimer(true);
    setTimeRemaining(timerMinutes * 60);
    setTimerActive(true);
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  const calculateRiskLevel = () => {
    const currentHour = new Date().getHours();
    const dayOfWeek = new Date().getDay();

    // Mock location risk factors (could be replaced with actual location data)
    const locationRiskFactors = ["downtown", "industrial", "residential"];
    const currentArea =
      locationRiskFactors[
        Math.floor(Math.random() * locationRiskFactors.length)
      ];

    // Risk calculation based on time and mock location
    let risk: "low" | "moderate" | "high" = "low";

    // High risk: Late night (10PM-5AM) or early morning (5AM-7AM)
    if (currentHour >= 22 || currentHour < 5) {
      risk = "high";
    }
    // Moderate risk: Evening (7PM-10PM) or very early morning (5AM-7AM)
    else if (
      (currentHour >= 19 && currentHour < 22) ||
      (currentHour >= 5 && currentHour < 7)
    ) {
      risk = "moderate";
    }
    // Weekend late hours increase risk
    else if (
      (dayOfWeek === 0 || dayOfWeek === 6) &&
      (currentHour >= 20 || currentHour < 8)
    ) {
      risk = currentHour >= 23 || currentHour < 6 ? "high" : "moderate";
    }

    // Location-based risk factors (mock)
    if (currentArea === "industrial" && risk === "low") {
      risk = "moderate";
    } else if (currentArea === "downtown" && currentHour >= 21) {
      risk = "high";
    }

    return risk;
  };

  // Update risk level periodically
  useEffect(() => {
    const updateRisk = () => {
      setRiskLevel(calculateRiskLevel());
    };

    updateRisk(); // Initial calculation
    const interval = setInterval(updateRisk, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  const getRiskConfig = (level: "low" | "moderate" | "high") => {
    switch (level) {
      case "low":
        return {
          label: "Low Risk Zone",
          description: "You're in a relatively safe area",
          bgColor: "bg-green-50",
          borderColor: "border-green-200",
          textColor: "text-green-800",
          badgeColor: "bg-green-500",
          icon: CheckCircle,
          alertNote: "Standard alert timing active",
        };
      case "moderate":
        return {
          label: "Moderate Risk Zone",
          description: "Exercise normal caution in this area",
          bgColor: "bg-orange-50",
          borderColor: "border-orange-200",
          textColor: "text-orange-800",
          badgeColor: "bg-orange-500",
          icon: AlertTriangle,
          alertNote: "Alerts trigger 25% faster in this mode",
        };
      case "high":
        return {
          label: "High Risk Zone",
          description: "You're in a potentially unsafe area",
          bgColor: "bg-red-50",
          borderColor: "border-red-200",
          textColor: "text-red-800",
          badgeColor: "bg-red-500",
          icon: AlertTriangle,
          alertNote: "Alerts trigger 50% faster in this mode",
        };
    }
  };

  const resetPassiveTrigger = () => {
    setPassiveTriggerActive(false);
    setPassiveTriggerCountdown(15);
    setShowPassiveAlert(false);
  };

  const triggerPassiveEmergency = () => {
    setPassiveTriggerActive(false);
    setShowPassiveAlert(false);
    // Activate all emergency protocols
    setLocationSharing(true);
    handlePanicAlert();
    startEmergencyRecording();
    // Simulate location sharing with guardians
    setTimeout(() => {
      setCurrentLocation({
        lat: 40.7128 + (Math.random() - 0.5) * 0.01,
        lng: -74.006 + (Math.random() - 0.5) * 0.01,
      });
    }, 1000);
  };

  const startEmergencyRecording = async () => {
    try {
      setRecordingStatus("Initializing emergency recording...");
      setIsRecording(true);
      setRecordingStartTime(new Date());

      // Check if media devices are available
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error("Media devices not supported");
      }

      // Try different permission combinations with fallbacks
      let stream: MediaStream | null = null;

      try {
        // First attempt: Video and audio
        setRecordingStatus("Requesting camera and microphone access...");
        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: "environment",
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            sampleRate: 44100,
          },
        });
        setRecordingStatus("Recording video and audio...");
      } catch (videoAudioError) {
        try {
          // Second attempt: Audio only
          setRecordingStatus("Camera denied - attempting audio recording...");
          stream = await navigator.mediaDevices.getUserMedia({
            audio: {
              echoCancellation: true,
              noiseSuppression: true,
              sampleRate: 44100,
            },
          });
          setRecordingStatus("Recording audio only...");
        } catch (audioError) {
          try {
            // Third attempt: Video only
            setRecordingStatus("Audio denied - attempting video recording...");
            stream = await navigator.mediaDevices.getUserMedia({
              video: {
                facingMode: "environment",
                width: { ideal: 1280 },
                height: { ideal: 720 },
              },
            });
            setRecordingStatus("Recording video only...");
          } catch (videoError) {
            // All recording attempts failed
            throw new Error("All recording permissions denied");
          }
        }
      }

      if (!stream) {
        throw new Error("No media stream available");
      }

      setMediaStream(stream);

      // Set up MediaRecorder with fallback MIME types
      let recorder: MediaRecorder;
      const supportedTypes = [
        "video/webm;codecs=vp9,opus",
        "video/webm;codecs=vp8,opus",
        "video/webm",
        "audio/webm;codecs=opus",
        "audio/webm",
        "video/mp4",
        "audio/mp4",
      ];

      const mimeType =
        supportedTypes.find((type) => MediaRecorder.isTypeSupported(type)) ||
        "";

      recorder = new MediaRecorder(stream, {
        mimeType: mimeType,
      });

      const blobs: Blob[] = [];

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          blobs.push(event.data);
        }
      };

      recorder.onstop = () => {
        setRecordedBlobs(blobs);
        setRecordingStatus("Processing and sending evidence...");
        sendEmergencyEvidence(blobs);
      };

      setMediaRecorder(recorder);
      recorder.start(1000); // Collect data every second

      // Automatically stop recording after 25 seconds
      setTimeout(() => {
        if (recorder.state === "recording") {
          recorder.stop();
          stream.getTracks().forEach((track) => track.stop());
          setMediaStream(null);
        }
      }, 25000);
    } catch (error) {
      console.error("Failed to start recording:", error);
      setIsRecording(false);

      // Provide specific error messages
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error";
      if (
        errorMessage.includes("Permission denied") ||
        errorMessage.includes("denied")
      ) {
        setRecordingStatus("Permissions denied - sending location alert only");
      } else if (errorMessage.includes("not supported")) {
        setRecordingStatus("Recording not supported - sending location alert");
      } else {
        setRecordingStatus("Recording failed - sending location alert");
      }

      // Always fall back to location alert
      sendLocationAlert();
    }
  };

  const sendEmergencyEvidence = async (blobs: Blob[]) => {
    try {
      // Combine all blobs into a single video file
      const videoBlob = new Blob(blobs, { type: "video/webm" });
      const videoSize = (videoBlob.size / 1024 / 1024).toFixed(2); // Size in MB

      // Simulate sending to emergency contact
      setRecordingStatus(`Sending ${videoSize}MB evidence file...`);

      // Simulate upload progress
      for (let i = 0; i <= 100; i += 20) {
        await new Promise((resolve) => setTimeout(resolve, 200));
        setRecordingStatus(`Uploading evidence: ${i}%`);
      }

      // Simulate successful transmission
      setRecordingStatus("Evidence sent successfully!");

      // Show completion message
      setTimeout(() => {
        setIsRecording(false);
        setRecordingStatus("");
      }, 3000);
    } catch (error) {
      console.error("Failed to send evidence:", error);
      setRecordingStatus("Upload failed - sending location alert");
      sendLocationAlert();
    }
  };

  const sendLocationAlert = () => {
    const timestamp = new Date().toISOString();
    const locationData = {
      latitude: currentLocation.lat,
      longitude: currentLocation.lng,
      timestamp: timestamp,
      accuracy: "±3m",
      emergency: true,
    };

    setRecordingStatus(`Emergency alert sent with location data`);

    // Simulate sending location-only alert
    setTimeout(() => {
      setIsRecording(false);
      setRecordingStatus("");
    }, 3000);
  };

  // Check current permissions status
  const checkPermissions = async () => {
    try {
      if (navigator.permissions) {
        const cameraPermission = await navigator.permissions.query({
          name: "camera" as PermissionName,
        });
        const microphonePermission = await navigator.permissions.query({
          name: "microphone" as PermissionName,
        });

        setPermissionStatus({
          camera: cameraPermission.state as "granted" | "denied",
          microphone: microphonePermission.state as "granted" | "denied",
        });
      }
    } catch (error) {
      console.log("Permission API not supported, will check during recording");
    }
  };

  // Request permissions proactively
  const requestPermissions = async () => {
    setPermissionStatus({ camera: "checking", microphone: "checking" });

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });

      // Permissions granted, stop the stream immediately
      stream.getTracks().forEach((track) => track.stop());

      setPermissionStatus({ camera: "granted", microphone: "granted" });

      setComingSoonMessage(
        "Permissions granted! Emergency recording will work when needed.",
      );
      setShowComingSoon(true);
      setTimeout(() => setShowComingSoon(false), 3000);
    } catch (error) {
      // Check what failed
      try {
        const videoStream = await navigator.mediaDevices.getUserMedia({
          video: true,
        });
        videoStream.getTracks().forEach((track) => track.stop());
        setPermissionStatus((prev) => ({ ...prev, camera: "granted" }));
      } catch {
        setPermissionStatus((prev) => ({ ...prev, camera: "denied" }));
      }

      try {
        const audioStream = await navigator.mediaDevices.getUserMedia({
          audio: true,
        });
        audioStream.getTracks().forEach((track) => track.stop());
        setPermissionStatus((prev) => ({ ...prev, microphone: "granted" }));
      } catch {
        setPermissionStatus((prev) => ({ ...prev, microphone: "denied" }));
      }

      setComingSoonMessage(
        "Some permissions denied. Emergency mode will still work with available features.",
      );
      setShowComingSoon(true);
      setTimeout(() => setShowComingSoon(false), 4000);
    }
  };

  // Check permissions on component mount
  useEffect(() => {
    checkPermissions();
  }, []);

  // Passive trigger countdown effect
  useEffect(() => {
    if (passiveTriggerActive && passiveTriggerCountdown > 0) {
      const timer = setTimeout(() => {
        setPassiveTriggerCountdown((prev) => {
          if (prev <= 1) {
            setShowPassiveAlert(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [passiveTriggerActive, passiveTriggerCountdown]);

  // Show passive alert for 5 seconds before triggering
  useEffect(() => {
    if (showPassiveAlert) {
      const timer = setTimeout(() => {
        triggerPassiveEmergency();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [showPassiveAlert]);

  const calculatorButtons = [
    "C",
    "+/-",
    "%",
    "÷",
    "7",
    "8",
    "9",
    "×",
    "4",
    "5",
    "6",
    "-",
    "1",
    "2",
    "3",
    "+",
    "0",
    ".",
    "=",
    "#",
  ];

  // Silent emergency activation function
  const activateSilentEmergency = () => {
    // Activate emergency mode silently
    setIsEmergencyMode(true);

    // Start location sharing
    setLocationSharing(true);

    // Start emergency recording
    startEmergencyRecording();

    // Set panic alert as sent (for internal tracking)
    setPanicAlertSent(true);

    // Switch to panic tab after a brief delay to avoid suspicion
    setTimeout(() => {
      setActiveTab("panic");
    }, 2000);

    // In a real app, this would also:
    // - Send silent SMS/alerts to guardians
    // - Start background location tracking
    // - Begin continuous recording
    // - Trigger any configured emergency protocols
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur border-b border-blue-200/50 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="w-8 h-8 text-blue-600" />
              <div>
                <h1 className="text-2xl font-bold text-slate-800">LockDown</h1>
                <p className="text-sm text-blue-600">Stay Safe</p>
              </div>
            </div>

            <Badge
              variant="outline"
              className="bg-green-50 text-green-600 border-green-200"
            >
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
              Protected
            </Badge>
          </div>
        </div>
      </header>

      {/* Passive Safety Trigger Countdown */}
      {passiveTriggerActive && passiveTriggerCountdown <= 10 && (
        <div className="bg-orange-100 border-b border-orange-200 py-2">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-center gap-2 text-orange-800">
              <AlertTriangle className="w-4 h-4" />
              <span className="text-sm font-medium">
                Safety trigger activates in {passiveTriggerCountdown}s - tap
                calculator to continue
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Passive Alert Dialog */}
      {showPassiveAlert && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <Card className="bg-white rounded-modern-lg shadow-soft-xl max-w-md w-full mx-auto animate-in zoom-in-95 duration-200">
            <CardContent className="p-6 text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-red-100 rounded-full flex items-center justify-center animate-pulse">
                <AlertTriangle className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-red-800">
                Safety Protocol Activating
              </h3>
              <p className="text-slate-700">
                No interaction detected. Emergency protocols will activate
                automatically:
              </p>
              <div className="text-left space-y-2 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>Location sharing with guardians</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>Emergency alert activation</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>Automatic notification to authorities</span>
                </div>
              </div>
              <Button
                onClick={resetPassiveTrigger}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-modern"
              >
                I'm Safe - Cancel Emergency
              </Button>
              <p className="text-xs text-slate-500">
                This feature protects you if your phone is taken
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <Tabs
          value={activeTab}
          onValueChange={(value) => {
            resetPassiveTrigger();
            setActiveTab(value);
          }}
          className="w-full"
        >
          <TabsList className="grid w-full grid-cols-5 mb-8 bg-white/80 backdrop-blur border border-blue-200/50 rounded-modern-lg p-2 shadow-soft">
            <TabsTrigger
              value="home"
              className="flex items-center gap-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white rounded-modern"
            >
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">Home</span>
            </TabsTrigger>
            <TabsTrigger
              value="panic"
              className="flex items-center gap-2 data-[state=active]:bg-red-600 data-[state=active]:text-white rounded-modern"
            >
              <Bell className="w-4 h-4" />
              <span className="hidden sm:inline">Panic</span>
            </TabsTrigger>
            <TabsTrigger
              value="location"
              className="flex items-center gap-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white rounded-modern"
            >
              <MapPin className="w-4 h-4" />
              <span className="hidden sm:inline">Location</span>
            </TabsTrigger>
            <TabsTrigger
              value="contacts"
              className="flex items-center gap-2 data-[state=active]:bg-green-600 data-[state=active]:text-white rounded-modern"
            >
              <Users className="w-4 h-4" />
              <span className="hidden sm:inline">Contacts</span>
            </TabsTrigger>
            <TabsTrigger
              value="safecab"
              className="flex items-center gap-2 data-[state=active]:bg-amber-600 data-[state=active]:text-white rounded-modern"
            >
              <Car className="w-4 h-4" />
              <span className="hidden sm:inline">SafeCab</span>
            </TabsTrigger>
          </TabsList>

          {/* Home Tab */}
          <TabsContent value="home" className="space-y-8">
            {/* Risk Level Indicator */}
            <Card
              className={`${getRiskConfig(riskLevel).bgColor} ${getRiskConfig(riskLevel).borderColor} border-2 rounded-modern-lg shadow-soft-lg`}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 ${getRiskConfig(riskLevel).badgeColor} rounded-full flex items-center justify-center shadow-soft`}
                    >
                      {riskLevel === "low" && (
                        <CheckCircle className="w-6 h-6 text-white" />
                      )}
                      {riskLevel === "moderate" && (
                        <AlertTriangle className="w-6 h-6 text-white" />
                      )}
                      {riskLevel === "high" && (
                        <AlertTriangle className="w-6 h-6 text-white" />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3
                          className={`text-lg font-bold ${getRiskConfig(riskLevel).textColor}`}
                        >
                          {getRiskConfig(riskLevel).label}
                        </h3>
                        <Badge
                          className={`${getRiskConfig(riskLevel).badgeColor} text-white border-0 text-xs`}
                        >
                          {riskLevel.toUpperCase()}
                        </Badge>
                      </div>
                      <p
                        className={`text-sm ${getRiskConfig(riskLevel).textColor} opacity-80`}
                      >
                        {getRiskConfig(riskLevel).description}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div
                      className={`text-xs ${getRiskConfig(riskLevel).textColor} opacity-70 mb-1`}
                    >
                      Risk Assessment
                    </div>
                    <div
                      className={`text-xs ${getRiskConfig(riskLevel).textColor} font-medium`}
                    >
                      {getRiskConfig(riskLevel).alertNote}
                    </div>
                  </div>
                </div>

                {riskLevel === "high" && (
                  <div className="mt-3 pt-3 border-t border-red-200">
                    <div className="flex items-center gap-2 text-red-700">
                      <Bell className="w-4 h-4" />
                      <span className="text-sm font-medium">
                        Enhanced safety protocols active
                      </span>
                    </div>
                    <div className="text-xs text-red-600 mt-1">
                      Passive trigger reduced to 10 seconds • Guardian alerts
                      more sensitive
                    </div>
                  </div>
                )}

                {riskLevel === "moderate" && (
                  <div className="mt-3 pt-3 border-t border-orange-200">
                    <div className="flex items-center gap-2 text-orange-700">
                      <Shield className="w-4 h-4" />
                      <span className="text-sm font-medium">
                        Increased vigilance recommended
                      </span>
                    </div>
                  </div>
                )}

                <div className="mt-3 pt-3 border-t border-slate-200">
                  <div className="text-center">
                    <span className="text-xs text-slate-500 font-medium">
                      Powered by AI Risk Engine (Beta)
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <div className="space-y-4">
                  <Badge
                    variant="outline"
                    className="bg-blue-50 text-blue-600 border-blue-200"
                  >
                    <Shield className="w-4 h-4 mr-2" />
                    Stay Safe & Secure
                  </Badge>
                  <h2 className="text-4xl font-bold text-slate-800">
                    Personal Safety at Your Fingertips
                  </h2>
                  <p className="text-lg text-slate-600">
                    The disguised personal safety app that provides emergency
                    protection wherever you are. Perfect for travel, walking
                    alone, workplace, or home safety.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Button
                    onClick={() => {
                      resetPassiveTrigger();
                      setActiveTab("panic");
                    }}
                    className="h-14 bg-red-600 hover:bg-red-700 text-white rounded-modern shadow-soft-md"
                  >
                    <Bell className="w-5 h-5 mr-2" />
                    Emergency Mode
                  </Button>
                  <Button
                    onClick={() => {
                      resetPassiveTrigger();
                      setActiveTab("location");
                    }}
                    variant="outline"
                    className="h-14 border-blue-200 text-blue-600 hover:bg-blue-50 rounded-modern"
                  >
                    <MapPin className="w-5 h-5 mr-2" />
                    Share Location
                  </Button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Button
                    onClick={() => {
                      resetPassiveTrigger();
                      showComingSoonPopup("Interactive Demo");
                    }}
                    className="h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-modern shadow-soft-md"
                  >
                    <ArrowRight className="w-4 h-4 mr-2" />
                    Try Demo
                  </Button>
                  <Button
                    onClick={() => {
                      resetPassiveTrigger();
                      showComingSoonPopup("Early Access Program");
                    }}
                    variant="outline"
                    className="h-12 border-blue-200 text-blue-600 hover:bg-blue-50 rounded-modern"
                  >
                    Get Early Access
                  </Button>
                </div>

                <div className="flex items-center gap-6 text-sm text-slate-500">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span>10,000+ users protected</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span>4.9/5 rating</span>
                  </div>
                </div>
              </div>

              {/* Disguised Calculator */}
              <Card className="glass-effect shadow-soft-xl rounded-modern-lg border border-blue-200/50">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium text-slate-800">Calculator</h3>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowCalculator(!showCalculator)}
                        className="text-xs text-slate-500 hover:text-blue-600"
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        {showCalculator ? "Show Safety" : "Show Calculator"}
                      </Button>
                    </div>

                    {showCalculator ? (
                      <div className="space-y-4">
                        <div className="bg-slate-900 text-white p-4 rounded-modern text-right text-2xl font-mono shadow-soft">
                          {calculatorDisplay}
                        </div>
                        <div className="grid grid-cols-4 gap-3">
                          {calculatorButtons.map((btn, idx) => (
                            <Button
                              key={idx}
                              variant={
                                [
                                  "C",
                                  "+/-",
                                  "%",
                                  "÷",
                                  "×",
                                  "-",
                                  "+",
                                  "=",
                                ].includes(btn)
                                  ? "default"
                                  : "outline"
                              }
                              className={`h-12 rounded-modern shadow-soft hover:shadow-soft-md transition-all duration-200 hover:scale-105 active:scale-95 ${
                                ["÷", "×", "-", "+", "="].includes(btn)
                                  ? "bg-blue-600 hover:bg-blue-700 text-white"
                                  : ["C", "+/-", "%"].includes(btn)
                                    ? "bg-blue-100 hover:bg-blue-200 text-blue-800"
                                    : "bg-white hover:bg-blue-50 text-slate-700 border-blue-200"
                              } ${btn === "0" ? "col-span-2" : ""}`}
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
                            className="h-16 bg-red-500 hover:bg-red-600 text-white flex-col gap-1 rounded-modern"
                            onClick={() => setActiveTab("panic")}
                          >
                            <Bell className="w-6 h-6" />
                            <span className="text-xs">Panic Alert</span>
                          </Button>
                          <Button
                            className="h-16 bg-blue-600 hover:bg-blue-700 text-white flex-col gap-1 rounded-modern"
                            onClick={() => setActiveTab("location")}
                          >
                            <MapPin className="w-6 h-6" />
                            <span className="text-xs">GPS Track</span>
                          </Button>
                          <Button
                            className="h-16 bg-green-500 hover:bg-green-600 text-white flex-col gap-1 rounded-modern"
                            onClick={() => setActiveTab("safecab")}
                          >
                            <Car className="w-6 h-6" />
                            <span className="text-xs">SafeCab</span>
                          </Button>
                          <Button
                            className="h-16 bg-amber-500 hover:bg-amber-600 text-white flex-col gap-1 rounded-modern"
                            onClick={startSafetyTimer}
                          >
                            <Timer className="w-6 h-6" />
                            <span className="text-xs">Safety Timer</span>
                          </Button>
                        </div>
                        <Button
                          className="w-full bg-red-600 hover:bg-red-700 text-white rounded-modern"
                          onClick={handleEmergencyCall}
                        >
                          <Phone className="w-4 h-4 mr-2" />
                          Emergency Call
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Panic Mode Tab */}
          <TabsContent value="panic" className="space-y-6">
            <div className="max-w-2xl mx-auto text-center space-y-8">
              <div className="space-y-4">
                <div className="w-20 h-20 mx-auto bg-red-100 rounded-full flex items-center justify-center">
                  <Bell className="w-10 h-10 text-red-600" />
                </div>
                <h2 className="text-3xl font-bold text-slate-800">
                  Emergency Panic Mode
                </h2>
                <p className="text-slate-600">
                  Use this in emergency situations to instantly alert your
                  guardians and authorities.
                </p>
              </div>

              {panicAlertSent ? (
                <Card className="bg-green-50 border border-green-200 rounded-modern-lg">
                  <CardContent className="p-8 text-center space-y-4">
                    <CheckCircle className="w-16 h-16 mx-auto text-green-600" />
                    <h3 className="text-2xl font-bold text-green-800">
                      Alert Sent Successfully!
                    </h3>
                    <p className="text-green-700">
                      Emergency notification sent to your trusted contacts and
                      local authorities. Help is on the way. Stay calm and stay
                      safe.
                    </p>
                    <div className="text-sm text-green-600">
                      ���� Emergency services notified • GPS location shared •
                      Guardians alerted
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-6">
                  <Button
                    onClick={handlePanicAlert}
                    className="w-full max-w-sm mx-auto h-24 bg-red-600 hover:bg-red-700 text-white text-2xl font-bold rounded-modern-lg shadow-soft-xl hover:scale-105 transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                        <Bell className="w-10 h-10 animate-pulse" />
                      </div>
                      <div className="text-left">
                        <div>PANIC ALERT</div>
                        <div className="text-lg font-normal opacity-90">
                          Tap for immediate help
                        </div>
                      </div>
                    </div>
                  </Button>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-slate-500 max-w-2xl mx-auto">
                    <div className="text-center">
                      <Users className="w-6 h-6 mx-auto mb-1" />
                      <span>Alerts guardians</span>
                    </div>
                    <div className="text-center">
                      <MapPin className="w-6 h-6 mx-auto mb-1" />
                      <span>Shares location</span>
                    </div>
                    <div className="text-center">
                      <Camera className="w-6 h-6 mx-auto mb-1" />
                      <span>Records evidence</span>
                    </div>
                    <div className="text-center">
                      <Phone className="w-6 h-6 mx-auto mb-1" />
                      <span>Calls emergency</span>
                    </div>
                  </div>

                  <Card className="bg-blue-50 border border-blue-200 rounded-modern-lg max-w-2xl mx-auto">
                    <CardContent className="p-4">
                      <h4 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
                        <Camera className="w-4 h-4" />
                        Emergency Evidence Recording
                      </h4>
                      <div className="text-sm text-blue-700 space-y-1">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-3 h-3" />
                          <span>
                            Automatically starts camera and microphone recording
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-3 h-3" />
                          <span>
                            Records 20-30 seconds of video and audio evidence
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-3 h-3" />
                          <span>
                            Sends evidence + GPS location to emergency contacts
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-3 h-3" />
                          <span>
                            Works silently in background during emergency
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Location Sharing Tab */}
          <TabsContent value="location" className="space-y-6">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-slate-800 mb-4">
                  Live Location Sharing
                </h2>
                <p className="text-slate-600">
                  Keep your guardians informed with real-time location sharing
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                {/* Controls */}
                <Card className="rounded-modern-lg shadow-soft-lg bg-white border border-blue-200/50">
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
                      <div className="space-y-4">
                        <div className="bg-green-50 border border-green-200 rounded-modern p-4">
                          <div className="flex items-center gap-2 text-green-700">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            <span className="text-sm font-medium">
                              Location sharing active
                            </span>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h3 className="font-semibold text-slate-800">
                            Connected Guardians
                          </h3>
                          {[
                            { name: "Mom", status: "online" },
                            { name: "Emergency Contact", status: "online" },
                            { name: "Close Friend", status: "offline" },
                          ].map((guardian, idx) => (
                            <div
                              key={idx}
                              className="flex items-center justify-between p-2 bg-slate-50 rounded-modern"
                            >
                              <div className="flex items-center gap-2">
                                <div
                                  className={`w-2 h-2 rounded-full ${guardian.status === "online" ? "bg-green-500" : "bg-gray-400"}`}
                                ></div>
                                <span className="font-medium">
                                  {guardian.name}
                                </span>
                              </div>
                              <span className="text-xs text-slate-500">
                                {guardian.status}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Map */}
                <Card className="rounded-modern-lg shadow-soft-lg overflow-hidden">
                  <CardContent className="p-0">
                    <div className="relative h-96 bg-gradient-to-br from-blue-100 to-blue-200">
                      {locationSharing ? (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center space-y-4">
                            <div className="relative mx-auto w-16 h-16">
                              <div className="absolute inset-0 bg-blue-600 rounded-full animate-ping opacity-20"></div>
                              <div className="relative w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                                <MapPin className="w-8 h-8 text-white" />
                              </div>
                            </div>
                            <div>
                              <h3 className="text-lg font-semibold text-blue-800">
                                Live Location Active
                              </h3>
                              <p className="text-sm text-blue-600">
                                {currentLocation.lat.toFixed(6)},{" "}
                                {currentLocation.lng.toFixed(6)}
                              </p>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center">
                            <MapPin className="w-16 h-16 mx-auto text-slate-400 mb-4" />
                            <h3 className="text-lg font-semibold text-slate-600">
                              Enable Location Sharing
                            </h3>
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Emergency Contacts Tab */}
          <TabsContent value="contacts" className="space-y-6">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-slate-800 mb-4">
                  Emergency Contacts
                </h2>
                <p className="text-slate-600">
                  One-tap access to your most important contacts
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
                  },
                  {
                    label: "Police",
                    number: "911",
                    description: "Emergency services",
                    icon: Shield,
                    color: "bg-red-600 hover:bg-red-700",
                    bgColor: "bg-red-50",
                  },
                  {
                    label: "Help Center",
                    number: "+1 (555) 987-6543",
                    description: "24/7 support hotline",
                    icon: Heart,
                    color: "bg-green-600 hover:bg-green-700",
                    bgColor: "bg-green-50",
                  },
                ].map((contact, idx) => (
                  <Card
                    key={idx}
                    className={`${contact.bgColor} border border-gray-200 rounded-modern-lg shadow-soft-md`}
                  >
                    <CardContent className="p-6 text-center space-y-4">
                      <div
                        className={`w-16 h-16 mx-auto ${contact.bgColor} rounded-modern-lg flex items-center justify-center`}
                      >
                        <contact.icon className="w-8 h-8 text-current" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-800">
                          {contact.label}
                        </h3>
                        <p className="text-sm text-slate-600">
                          {contact.description}
                        </p>
                        <div className="text-lg font-mono text-slate-700 mt-2">
                          {contact.number}
                        </div>
                      </div>
                      <Button
                        className={`w-full h-12 ${contact.color} text-white rounded-modern`}
                        onClick={() =>
                          handleQuickDial(contact.label, contact.number)
                        }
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
                    </CardContent>
                  </Card>
                ))}
              </div>

              {isDialing && (
                <Card className="max-w-md mx-auto border border-blue-200 bg-blue-50 rounded-modern-lg">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <Phone className="w-8 h-8 text-blue-600 animate-pulse" />
                      <div>
                        <div className="font-semibold text-blue-800">
                          Calling {currentCall}...
                        </div>
                        <div className="text-sm text-blue-600">
                          Connecting to emergency contact
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setIsDialing(false);
                          setCurrentCall("");
                        }}
                      >
                        End Call
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Permissions Management Section */}
              <div className="mt-12">
                <h3 className="text-2xl font-bold text-slate-800 mb-4 text-center">
                  App Permissions
                </h3>
                <p className="text-slate-600 text-center mb-6">
                  Grant permissions for enhanced emergency recording
                  capabilities
                </p>

                <Card className="max-w-2xl mx-auto rounded-modern-lg shadow-soft-lg border border-blue-200/50">
                  <CardContent className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center justify-between p-4 bg-slate-50 rounded-modern">
                        <div className="flex items-center gap-3">
                          <Camera className="w-5 h-5 text-slate-600" />
                          <div>
                            <div className="font-medium text-slate-800">
                              Camera
                            </div>
                            <div className="text-xs text-slate-500">
                              Emergency video recording
                            </div>
                          </div>
                        </div>
                        <div
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            permissionStatus.camera === "granted"
                              ? "bg-green-100 text-green-700"
                              : permissionStatus.camera === "denied"
                                ? "bg-red-100 text-red-700"
                                : permissionStatus.camera === "checking"
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {permissionStatus.camera === "granted"
                            ? "✓ Granted"
                            : permissionStatus.camera === "denied"
                              ? "✗ Denied"
                              : permissionStatus.camera === "checking"
                                ? "⋯ Checking"
                                : "? Unknown"}
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-slate-50 rounded-modern">
                        <div className="flex items-center gap-3">
                          <div className="w-5 h-5 text-slate-600">🎤</div>
                          <div>
                            <div className="font-medium text-slate-800">
                              Microphone
                            </div>
                            <div className="text-xs text-slate-500">
                              Emergency audio recording
                            </div>
                          </div>
                        </div>
                        <div
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            permissionStatus.microphone === "granted"
                              ? "bg-green-100 text-green-700"
                              : permissionStatus.microphone === "denied"
                                ? "bg-red-100 text-red-700"
                                : permissionStatus.microphone === "checking"
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {permissionStatus.microphone === "granted"
                            ? "✓ Granted"
                            : permissionStatus.microphone === "denied"
                              ? "✗ Denied"
                              : permissionStatus.microphone === "checking"
                                ? "⋯ Checking"
                                : "? Unknown"}
                        </div>
                      </div>
                    </div>

                    <div className="text-center space-y-3">
                      <Button
                        onClick={requestPermissions}
                        disabled={
                          permissionStatus.camera === "checking" ||
                          permissionStatus.microphone === "checking"
                        }
                        className="bg-blue-600 hover:bg-blue-700 text-white rounded-modern"
                      >
                        {permissionStatus.camera === "checking" ||
                        permissionStatus.microphone === "checking"
                          ? "Checking Permissions..."
                          : "Grant Camera & Microphone Access"}
                      </Button>

                      <div className="text-xs text-slate-500">
                        These permissions allow emergency recording when panic
                        mode is activated. If denied, location-only alerts will
                        still work.
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* SafeCab Tab */}
          <TabsContent value="safecab" className="space-y-6">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-slate-800 mb-4">
                  SafeCab Booking
                </h2>
                <p className="text-slate-600">
                  Book verified safe transportation with automatic tracking
                </p>
              </div>

              <Card className="rounded-modern-lg shadow-soft-lg border border-blue-200/50">
                <CardContent className="p-6 space-y-6">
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
                          className="pl-10 rounded-modern border-blue-200"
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
                          className="pl-10 rounded-modern border-blue-200"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-modern-lg space-y-3 border border-blue-200/50">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600">
                        Estimated Fare
                      </span>
                      <span className="text-lg font-bold text-blue-600">
                        {estimatedFare}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-600">Estimated Time</span>
                      <span>8-12 minutes</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-600">Safety Features</span>
                      <div className="flex gap-1">
                        <Badge
                          variant="outline"
                          className="text-xs bg-green-50 text-green-600 border-green-200 rounded-modern"
                        >
                          <Shield className="w-3 h-3 mr-1" />
                          Tracked
                        </Badge>
                        <Badge
                          variant="outline"
                          className="text-xs bg-blue-50 text-blue-600 border-blue-200 rounded-modern"
                        >
                          <Bell className="w-3 h-3 mr-1" />
                          Alerts
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Button
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white h-12 rounded-modern shadow-soft-md"
                      disabled={!pickup || !dropoff}
                    >
                      <Car className="w-4 h-4 mr-2" />
                      Book SafeCab
                    </Button>

                    <div className="grid grid-cols-2 gap-3">
                      <Button
                        variant="outline"
                        size="sm"
                        className="rounded-modern border-blue-200 text-blue-600 hover:bg-blue-50"
                      >
                        <Phone className="w-4 h-4 mr-1" />
                        Call Driver
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="rounded-modern border-blue-200 text-blue-600 hover:bg-blue-50"
                      >
                        <Users className="w-4 h-4 mr-1" />
                        Share Trip
                      </Button>
                    </div>
                  </div>

                  <div className="text-xs text-slate-500 text-center">
                    🛡️ All SafeCab rides include automatic GPS tracking and
                    guardian alerts
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Coming Soon Popup */}
      {showComingSoon && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="bg-white rounded-modern-lg shadow-soft-xl max-w-sm w-full mx-auto animate-in zoom-in-95 duration-200">
            <CardContent className="p-6 text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-blue-100 rounded-full flex items-center justify-center">
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-800">Coming Soon!</h3>
              <p className="text-slate-600">{comingSoonMessage}</p>
              <p className="text-sm text-slate-500">
                We're working hard to bring you this feature. Stay tuned for
                updates!
              </p>
              <Button
                onClick={() => setShowComingSoon(false)}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-modern"
              >
                Got it!
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Safety Timer Dialog */}
      <Dialog open={showSafetyTimer} onOpenChange={setShowSafetyTimer}>
        <DialogContent className="sm:max-w-md rounded-modern-lg shadow-soft-xl border border-blue-200/50">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-slate-800">
              <Timer className="w-5 h-5 text-amber-600" />
              Safety Timer Setup
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="timer-minutes">Timer Duration (minutes)</Label>
                <Input
                  id="timer-minutes"
                  type="number"
                  value={timerMinutes}
                  onChange={(e) => setTimerMinutes(Number(e.target.value))}
                  className="rounded-modern border-blue-200 focus:border-blue-400"
                  min="1"
                  max="240"
                />
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-modern p-4">
                <div className="text-sm text-amber-800">
                  <strong>How it works:</strong> If you don't check in when the
                  timer expires, an emergency alert will be sent to your
                  guardians automatically.
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                onClick={() => {
                  startSafetyTimer();
                  setShowSafetyTimer(false);
                }}
                className="flex-1 bg-amber-600 hover:bg-amber-700 text-white rounded-modern"
              >
                <Timer className="w-4 h-4 mr-2" />
                Start Timer
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowSafetyTimer(false)}
                className="rounded-modern border-amber-200 text-amber-600 hover:bg-amber-50"
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Emergency Call Status */}
      {isEmergencyCall && (
        <div className="fixed bottom-4 right-4 z-50">
          <Card className="bg-red-50 border border-red-200 rounded-modern-lg shadow-soft-lg">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
                  <Phone className="w-5 h-5 text-white animate-pulse" />
                </div>
                <div>
                  <div className="font-semibold text-red-800">
                    Emergency Call Active
                  </div>
                  <div className="text-sm text-red-600">
                    Connecting to 911...
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Active Timer Display */}
      {timerActive && (
        <div className="fixed top-20 left-4 right-4 z-40">
          <Card className="bg-amber-50 border border-amber-200 rounded-modern-lg shadow-soft-lg">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center">
                    <Timer className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-amber-800">
                      Safety Timer Active
                    </div>
                    <div className="text-sm text-amber-600">
                      Emergency alert in {formatTime(timeRemaining)}
                    </div>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setTimerActive(false);
                    setTimeRemaining(0);
                  }}
                  className="border-amber-300 text-amber-700 hover:bg-amber-100"
                >
                  Stop
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Emergency Recording Status */}
      {isRecording && (
        <div className="fixed top-4 left-4 right-4 z-50">
          <Card className="bg-red-50 border border-red-200 rounded-modern-lg shadow-soft-xl">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center">
                    <Camera className="w-6 h-6 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse border-2 border-white"></div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <div className="font-semibold text-red-800">
                      Emergency Recording Active
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                      <span className="text-xs text-red-600">LIVE</span>
                    </div>
                  </div>
                  <div className="text-sm text-red-600">{recordingStatus}</div>
                  {recordingStartTime && (
                    <div className="text-xs text-red-500 mt-1">
                      Started: {recordingStartTime.toLocaleTimeString()}
                    </div>
                  )}
                </div>
                <div className="flex flex-col gap-1 text-xs text-red-600">
                  <div className="flex items-center gap-1">
                    <Camera className="w-3 h-3" />
                    <span>Video</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-full border border-red-600 flex items-center justify-center">
                      <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                    </div>
                    <span>Audio</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Footer */}
      <footer className="py-8 bg-slate-50 border-t border-blue-200/50 mt-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Shield className="w-6 h-6 text-blue-600" />
              <span className="text-xl font-bold text-slate-800">LockDown</span>
              <span className="text-slate-600">Stay Safe</span>
            </div>
            <div className="text-sm text-slate-600">
              © 2024 LockDown. Keeping you safe, anywhere, anytime.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
