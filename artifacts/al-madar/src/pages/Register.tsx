import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";
import { ArrowRight } from "lucide-react";
import { useAppContext } from "@/store/AppProvider";

export default function RegisterPage() {
  const [, setLocation] = useLocation();
  const { setUser } = useAppContext();
  
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const handleNext = () => {
    if (step === 1 && name) setStep(2);
    else if (step === 2 && phone) {
      setUser({ name, phone, points: 0 });
      setLocation("/verify");
    }
  };

  return (
    <div className="flex-1 bg-background flex flex-col">
      {/* Header */}
      <header className="px-6 py-6 flex items-center gap-4 border-b border-border/50">
        <Link href="/" className="w-10 h-10 glass-card rounded-full flex items-center justify-center text-foreground hover:bg-muted/30">
          <ArrowRight className="w-5 h-5" />
        </Link>
        <div className="flex-1 flex gap-2">
          <div className={`h-1.5 flex-1 rounded-full ${step >= 1 ? 'bg-primary indigo-glow' : 'glass-card'}`} />
          <div className={`h-1.5 flex-1 rounded-full ${step >= 2 ? 'bg-primary indigo-glow' : 'glass-card'}`} />
          <div className="h-1.5 flex-1 rounded-full glass-card" />
        </div>
      </header>

      <div className="flex-1 px-6 pt-8 flex flex-col">
        <motion.div
          key={step}
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="space-y-6"
        >
          {step === 1 ? (
            <>
              <div>
                <h1 className="text-3xl font-bold mb-2 text-foreground">ما هو اسمك؟</h1>
                <p className="text-muted-foreground text-sm">نحتاج اسمك كما هو مسجل في هويتك الوطنية.</p>
              </div>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="الاسم الكامل"
                className="w-full bg-transparent border-b-2 border-border pb-4 text-2xl font-medium focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/50"
                autoFocus
              />
            </>
          ) : (
            <>
              <div>
                <h1 className="text-3xl font-bold mb-2 text-foreground">رقم جوالك</h1>
                <p className="text-muted-foreground text-sm">سنرسل لك رمز التحقق للبدء.</p>
              </div>
              <input 
                type="tel" 
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="05X XXX XXXX"
                dir="ltr"
                className="w-full bg-transparent border-b-2 border-border pb-4 text-2xl font-medium focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/50 text-right"
                autoFocus
              />
            </>
          )}
        </motion.div>

        <div className="mt-auto pb-8">
          <button 
            onClick={handleNext}
            disabled={(step === 1 && !name) || (step === 2 && !phone)}
            className="w-full bg-primary text-primary-foreground font-bold py-4 rounded-2xl premium-shadow indigo-glow disabled:opacity-50 disabled:shadow-none transition-all"
          >
            متابعة
          </button>
        </div>
      </div>
    </div>
  );
}
