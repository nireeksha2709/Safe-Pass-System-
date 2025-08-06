import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Calculator as CalculatorIcon, 
  Shield, 
  MapPin, 
  Timer, 
  Car, 
  Camera, 
  Phone, 
  Bell, 
  Users, 
  Heart,
  Clock,
  AlertTriangle,
  Lock,
  Unlock
} from "lucide-react";

export default function Calculator() {
  const [display, setDisplay] = useState("0");
  const [inputSequence, setInputSequence] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showUnlockHint, setShowUnlockHint] = useState(false);
  const [lastTapTime, setLastTapTime] = useState(0);

  const secretCode = "777";

  // Reset to locked state after inactivity
  useEffect(() => {
    if (isUnlocked) {
      const timer = setTimeout(() => {
        setIsUnlocked(false);
        setDisplay("0");
        setInputSequence("");
      }, 300000); // 5 minutes
      return () => clearTimeout(timer);
    }
  }, [isUnlocked]);

  // Show hint after multiple taps on equals
  const handleEqualsPress = () => {
    const now = Date.now();
    if (now - lastTapTime < 1000) {
      setShowUnlockHint(true);
      setTimeout(() => setShowUnlockHint(false), 3000);
    }
    setLastTapTime(now);
    
    // Normal calculator behavior
    try {
      const result = eval(display.replace(/×/g, '*').replace(/÷/g, '/'));
      setDisplay(result.toString());
    } catch {
      setDisplay("Error");
    }
  };

  const handleButtonClick = (value: string) => {
    if (value === "C") {
      setDisplay("0");
      setInputSequence("");
    } else if (value === "=") {
      handleEqualsPress();
    } else if (value === "⌫") {
      setDisplay(prev => prev.length > 1 ? prev.slice(0, -1) : "0");
      setInputSequence(prev => prev.slice(0, -1));
    } else {
      // Track number sequence for secret code
      if (/[0-9]/.test(value)) {
        const newSequence = inputSequence + value;
        setInputSequence(newSequence);
        
        // Check for secret code
        if (newSequence.includes(secretCode)) {
          setIsUnlocked(true);
          setInputSequence("");
          return;
        }
        
        // Keep only last 10 characters to prevent memory issues
        if (newSequence.length > 10) {
          setInputSequence(newSequence.slice(-10));
        }
      }
      
      // Normal calculator display
      setDisplay(prev => {
        if (prev === "0" || prev === "Error") return value;
        return prev + value;
      });
    }
  };

  const calculatorButtons = [
    "C", "⌫", "%", "÷",
    "7", "8", "9", "×", 
    "4", "5", "6", "-",
    "1", "2", "3", "+",
    "0", ".", "="
  ];

  if (isUnlocked) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-muted p-4">
        <div className="max-w-md mx-auto space-y-6">
          {/* Header */}
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center gap-2">
              <Shield className="w-6 h-6 text-success" />
              <h1 className="text-2xl font-bold">Emergency Panel</h1>
              <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                <Unlock className="w-3 h-3 mr-1" />
                Active
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">Quick access to safety features</p>
          </div>

          {/* Quick Actions */}
          <Card className="border-destructive/20 bg-destructive/5">
            <CardHeader className="pb-3">
              <h2 className="text-lg font-semibold text-destructive flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Emergency Actions
              </h2>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full h-14 bg-destructive hover:bg-destructive/90 text-lg">
                <Phone className="w-5 h-5 mr-2" />
                Call 911
              </Button>
              <div className="grid grid-cols-2 gap-3">
                <Button className="h-12 bg-accent hover:bg-accent/90 flex-col gap-1">
                  <Bell className="w-5 h-5" />
                  <span className="text-xs">Panic Alert</span>
                </Button>
                <Button className="h-12 bg-warning hover:bg-warning/90 flex-col gap-1">
                  <MapPin className="w-5 h-5" />
                  <span className="text-xs">Share Location</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Safety Features */}
          <Card>
            <CardHeader className="pb-3">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                Safety Tools
              </h2>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" className="h-16 flex-col gap-1">
                  <Car className="w-6 h-6 text-success" />
                  <span className="text-xs">SafeCab</span>
                </Button>
                <Button variant="outline" className="h-16 flex-col gap-1">
                  <Timer className="w-6 h-6 text-warning" />
                  <span className="text-xs">Safety Timer</span>
                </Button>
                <Button variant="outline" className="h-16 flex-col gap-1">
                  <Camera className="w-6 h-6 text-accent" />
                  <span className="text-xs">Evidence Cam</span>
                </Button>
                <Button variant="outline" className="h-16 flex-col gap-1">
                  <Users className="w-6 h-6 text-primary" />
                  <span className="text-xs">Guardians</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Status */}
          <Card className="bg-muted/50">
            <CardContent className="pt-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Safety Status</span>
                  <Badge className="bg-success/10 text-success border-success/20">
                    <Heart className="w-3 h-3 mr-1" />
                    Protected
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Last Check-in</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    2 min ago
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Guardians Online</span>
                  <span className="text-success font-medium">3/3</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Lock Button */}
          <Button 
            variant="outline" 
            className="w-full"
            onClick={() => {
              setIsUnlocked(false);
              setDisplay("0");
              setInputSequence("");
            }}
          >
            <Lock className="w-4 h-4 mr-2" />
            Lock Emergency Panel
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <Card className="shadow-xl bg-white/95 backdrop-blur">
          <CardHeader className="text-center pb-4">
            <div className="flex items-center justify-center gap-2 mb-2">
              <CalculatorIcon className="w-6 h-6 text-slate-600" />
              <h1 className="text-xl font-semibold text-slate-800">Calculator</h1>
            </div>
            <p className="text-xs text-slate-500">Scientific Calculator v2.1</p>
          </CardHeader>
          
          <CardContent className="space-y-4">
            {/* Display */}
            <div className="bg-slate-900 text-white p-4 rounded-lg">
              <div className="text-right text-3xl font-mono min-h-[48px] flex items-center justify-end">
                {display}
              </div>
            </div>
            
            {/* Hint */}
            {showUnlockHint && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-center animate-pulse">
                <p className="text-xs text-blue-700">
                  💡 Tip: Try entering a special number sequence...
                </p>
              </div>
            )}
            
            {/* Calculator Buttons */}
            <div className="grid grid-cols-4 gap-2">
              {calculatorButtons.map((btn, idx) => {
                const isOperator = ["÷", "×", "-", "+", "="].includes(btn);
                const isSpecial = ["C", "⌫", "%"].includes(btn);
                
                return (
                  <Button
                    key={idx}
                    variant="outline"
                    className={`
                      h-14 text-lg font-semibold
                      ${btn === "0" ? "col-span-2" : ""}
                      ${isOperator 
                        ? "bg-blue-500 hover:bg-blue-600 text-white border-blue-500" 
                        : isSpecial 
                        ? "bg-slate-200 hover:bg-slate-300 text-slate-700"
                        : "bg-white hover:bg-slate-50 text-slate-800"
                      }
                      transition-all duration-200 hover:scale-105 active:scale-95
                    `}
                    onClick={() => handleButtonClick(btn)}
                  >
                    {btn}
                  </Button>
                );
              })}
            </div>
            
            {/* Footer */}
            <div className="text-center text-xs text-slate-400 pt-2">
              Double-tap = for help
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
