import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { Check, Fingerprint, Loader2 } from "lucide-react";

export default function VerifyPage() {
  const [, setLocation] = useLocation();
  const [status, setStatus] = useState<"loading" | "success">("loading");

  useEffect(() => {
    const timer = setTimeout(() => {
      setStatus("success");
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex-1 bg-background flex flex-col items-center justify-center p-6 text-center">
      <motion.div 
        className="relative w-32 h-32 mb-8 flex items-center justify-center"
        animate={status === "loading" ? { scale: [1, 1.05, 1] } : { scale: 1 }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        {/* Pulsing background */}
        {status === "loading" && (
          <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping" />
        )}
        
        <div className={`relative z-10 w-24 h-24 rounded-full flex items-center justify-center transition-colors duration-500 ${status === "success" ? "bg-emerald-500 shadow-lg shadow-emerald-500/30" : "glass-card-strong"}`}>
          {status === "loading" ? (
            <Fingerprint className="w-12 h-12 text-primary animate-pulse" />
          ) : (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", bounce: 0.5 }}
            >
              <Check className="w-12 h-12 text-white" strokeWidth={3} />
            </motion.div>
          )}
        </div>
      </motion.div>

      <h1 className="text-2xl font-bold mb-2">
        {status === "loading" ? "جاري التحقق عبر نفاذ" : "تم التحقق بنجاح"}
      </h1>
      <p className="text-muted-foreground text-sm max-w-[250px] mb-12">
        {status === "loading" 
          ? "يرجى الموافقة على الطلب في تطبيق نفاذ للمتابعة." 
          : "تم مطابقة هويتك. يمكنك الآن ربط حساباتك البنكية."}
      </p>

      {status === "success" && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={() => setLocation("/connect")}
          className="w-full bg-primary text-primary-foreground font-bold py-4 rounded-2xl premium-shadow indigo-glow mt-auto"
        >
          تم
        </motion.button>
      )}
    </div>
  );
}
