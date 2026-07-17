import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";
import { useAppContext } from "@/store/AppProvider";
import { ShieldCheck, CloudLightning, MessageCircle, Orbit } from "lucide-react";

export default function WelcomePage() {
  const { setDemoMode } = useAppContext();
  const [, setLocation] = useLocation();

  const handleDemoMode = () => {
    setDemoMode(true);
    setLocation("/home");
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-between bg-gradient-to-br from-primary via-primary/90 to-primary/70 p-6 relative overflow-hidden">
      {/* Background Orbits */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/5 rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-white/5 rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] border border-white/10 rounded-full pointer-events-none" />

      <div className="flex-1 flex flex-col items-center justify-center w-full z-10 space-y-8 mt-12">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative"
        >
          <div className="w-24 h-24 bg-gradient-to-br from-accent via-amber-500 to-amber-600 rounded-3xl shadow-[0_0_60px_rgba(251,191,36,0.4)] flex items-center justify-center rotate-45 gold-glow">
            <Orbit className="text-amber-950 w-12 h-12 -rotate-45" strokeWidth={2} />
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center space-y-4"
        >
          <h1 className="text-4xl font-bold text-white tracking-tight">المدار الذكي</h1>
          <p className="text-white/70 text-lg leading-relaxed max-w-[280px] mx-auto font-medium">
            كل بنوكك في مدار واحد — ذكاءٌ يتوقّع خطرك، يصحّح مسارك، ويحرّك أموالك بذكاء.
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="w-full space-y-6 z-10 pb-8"
      >
        <div className="grid grid-cols-3 gap-2 px-2 text-center">
          <div className="flex flex-col items-center gap-2 text-white/60">
            <CloudLightning className="w-5 h-5 text-accent" />
            <span className="text-[10px] font-medium">توقع المخاطر</span>
          </div>
          <div className="flex flex-col items-center gap-2 text-white/60 border-x border-white/10">
            <ShieldCheck className="w-5 h-5 text-accent" />
            <span className="text-[10px] font-medium">متوافق مع ساما</span>
          </div>
          <div className="flex flex-col items-center gap-2 text-white/60">
            <MessageCircle className="w-5 h-5 text-accent" />
            <span className="text-[10px] font-medium">المستشارة ليان</span>
          </div>
        </div>

        <div className="space-y-3">
          <Link href="/register" className="w-full bg-accent text-accent-foreground font-bold py-4 rounded-2xl gold-glow premium-shadow flex items-center justify-center hover:bg-amber-400 transition-colors">
            أنشئ حسابك
          </Link>
          <button 
            onClick={handleDemoMode}
            className="w-full glass-card text-white font-medium py-4 rounded-2xl backdrop-blur-sm hover:bg-white/20 transition-colors"
          >
            جرّب حساب سارة التجريبي
          </button>
        </div>
      </motion.div>
    </div>
  );
}
