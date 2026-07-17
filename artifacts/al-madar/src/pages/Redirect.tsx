import { useEffect } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { useAppContext } from "@/store/AppProvider";
import { Lock } from "lucide-react";

export default function RedirectPage() {
  const [, setLocation] = useLocation();
  const search = new URLSearchParams(window.location.search);
  const bankId = search.get("bank");
  const { allBanks, linkBank } = useAppContext();
  
  const bank = allBanks.find(b => b.id === bankId);

  useEffect(() => {
    // Simulate SCA authentication at the bank's portal
    const timer = setTimeout(() => {
      if (bankId) {
        linkBank(bankId);
      }
      setLocation("/connect", { replace: true });
    }, 2500);
    return () => clearTimeout(timer);
  }, [bankId, linkBank, setLocation]);

  if (!bank) return null;

  return (
    <div className="flex-1 bg-background flex flex-col items-center justify-center p-6 text-center">
      <motion.div 
        className="relative w-24 h-24 mb-8 flex items-center justify-center"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
      >
        <div className="absolute inset-0 border-4 border-muted rounded-full" />
        <div className="absolute inset-0 border-4 border-primary rounded-full border-t-transparent" />
        <div className={`w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-sm ${bank.color} relative z-10`} style={{ rotate: "-360deg" }}>
          {bank.logoText}
        </div>
      </motion.div>

      <Lock className="w-8 h-8 text-primary mb-4" />
      
      <h1 className="text-xl font-bold mb-2">جاري التحويل للمصادقة</h1>
      <p className="text-muted-foreground text-sm max-w-[250px] leading-relaxed">
        يتم تحويلك بشكل آمن إلى تطبيق <span className="font-bold text-foreground">{bank.name}</span> لإكمال المصادقة بخطوتين (SCA).
      </p>
    </div>
  );
}
