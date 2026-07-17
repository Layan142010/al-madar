import { motion } from "framer-motion";
import { User, Settings, Shield, LogOut, Calculator, Info } from "lucide-react";
import { useAppContext } from "@/store/AppProvider";
import { useLocation } from "wouter";
import mockData from "@/data/mock-data.json";

export default function MorePage() {
  const { user, totalBalance, resetApp } = useAppContext();
  const [, setLocation] = useLocation();

  const zakatAmount = totalBalance * mockData.zakat.rate;

  const handleLogout = () => {
    resetApp();
    setLocation("/");
  };

  return (
    <div className="flex-1 bg-background flex flex-col pb-24 overflow-y-auto">
      <header className="px-6 pt-8 pb-4 sticky top-0 bg-background/90 backdrop-blur-xl z-40 border-b border-border/50">
        <h1 className="text-2xl font-bold">المزيد</h1>
      </header>

      <div className="px-6 space-y-8 mt-2">
        {/* Profile Card */}
        <div className="flex items-center gap-4 p-4 glass-card-strong rounded-2xl premium-shadow">
          <div className="w-14 h-14 bg-primary/20 text-primary rounded-full flex items-center justify-center shrink-0">
            <User className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-bold text-lg">{user.name || 'مستخدم غير مسجل'}</h2>
            <p className="text-muted-foreground text-sm">{user.phone || '05X XXX XXXX'} • حساب نشط</p>
          </div>
        </div>

        {/* Zakat Estimator */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-gradient-to-br from-emerald-600 to-emerald-800 text-white p-5 rounded-3xl relative overflow-hidden premium-shadow"
        >
          <div className="absolute -right-6 -top-6 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none" />

          <div className="flex items-center gap-3 mb-4 relative z-10">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0 backdrop-blur-sm border border-white/20">
              <Calculator className="w-5 h-5 text-emerald-100" />
            </div>
            <div>
              <h3 className="font-bold">حاسبة الزكاة التقريبية</h3>
              <p className="text-xs text-emerald-100/70">بناءً على إجمالي رصيدك الموحد (2.5%)</p>
            </div>
          </div>

          <div className="text-center bg-black/10 rounded-2xl py-4 backdrop-blur-sm border border-white/10">
            <span className="block text-3xl font-bold mb-1">{zakatAmount.toLocaleString()} رس</span>
            <button className="text-xs font-bold text-emerald-100 hover:text-white transition-colors underline underline-offset-4 decoration-emerald-300/50">
              عرض التفاصيل والحول
            </button>
          </div>
        </motion.div>

        {/* Menu Items */}
        <div className="space-y-3">
          <div className="glass-card-strong rounded-2xl overflow-hidden premium-shadow">
            <button
              onClick={() => setLocation("/about")}
              className="w-full flex items-center justify-between p-4 hover:bg-muted/30 transition-colors border-b border-border/50"
            >
              <div className="flex items-center gap-3">
                <Info className="w-5 h-5 text-muted-foreground" />
                <span className="font-medium text-sm">عن المدار الذكي</span>
              </div>
            </button>
            <button className="w-full flex items-center justify-between p-4 hover:bg-muted/30 transition-colors border-b border-border/50">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-muted-foreground" />
                <span className="font-medium text-sm">إدارة الصلاحيات والموافقات</span>
              </div>
            </button>
            <button className="w-full flex items-center justify-between p-4 hover:bg-muted/30 transition-colors">
              <div className="flex items-center gap-3">
                <Settings className="w-5 h-5 text-muted-foreground" />
                <span className="font-medium text-sm">إعدادات التطبيق</span>
              </div>
            </button>
          </div>

          <div className="glass-card-strong rounded-2xl overflow-hidden premium-shadow">
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-between p-4 hover:bg-red-500/10 transition-colors text-red-400"
            >
              <div className="flex items-center gap-3">
                <LogOut className="w-5 h-5" />
                <span className="font-medium text-sm">تسجيل الخروج</span>
              </div>
            </button>
          </div>
        </div>

        <div className="text-center pb-8">
          <p className="text-xs text-muted-foreground">المدار الذكي الإصدار 1.0.0</p>
        </div>
      </div>
    </div>
  );
}
