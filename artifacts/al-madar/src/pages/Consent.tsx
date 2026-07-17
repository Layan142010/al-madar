import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { Shield, Eye, Clock, FileText } from "lucide-react";
import { useAppContext } from "@/store/AppProvider";

export default function ConsentPage() {
  const [location, setLocation] = useLocation();
  const search = new URLSearchParams(window.location.search);
  const bankId = search.get("bank");
  const { allBanks, linkBank } = useAppContext();
  
  const bank = allBanks.find(b => b.id === bankId);

  const handleAccept = () => {
    if (bankId) {
      setLocation(`/redirect?bank=${bankId}`);
    } else {
      setLocation("/connect");
    }
  };

  if (!bank) return null;

  return (
    <div className="absolute inset-0 bg-black/60 z-50 flex flex-col justify-end">
      <motion.div 
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="bg-background rounded-t-[2rem] w-full max-h-[85vh] flex flex-col overflow-hidden"
      >
        <div className="p-6 overflow-y-auto flex-1">
          <div className="w-12 h-1.5 bg-muted rounded-full mx-auto mb-6" />
          
          <div className="flex flex-col items-center mb-8">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white font-bold text-xl mb-4 ${bank.color}`}>
              {bank.logoText}
            </div>
            <h2 className="text-xl font-bold text-center">مشاركة بيانات {bank.name}</h2>
            <p className="text-sm text-muted-foreground text-center mt-2 max-w-[280px]">
              تطبيق "المدار الذكي" يطلب صلاحية الوصول لبياناتك البنكية.
            </p>
          </div>

          <div className="space-y-4 mb-8">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                <Eye className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm">البيانات المطلوبة</h4>
                <p className="text-xs text-muted-foreground mt-1">الرصيد، كشف الحساب، تفاصيل العمليات للـ 6 أشهر الماضية.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm">الغرض</h4>
                <p className="text-xs text-muted-foreground mt-1">تحليل المصروفات، تقديم استشارات مالية، توقع العجز المالي.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-accent/20 text-accent flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm">المدة</h4>
                <p className="text-xs text-muted-foreground mt-1">365 يوماً (يمكنك الإلغاء في أي وقت).</p>
              </div>
            </div>
          </div>

          <div className="glass-card p-4 rounded-xl flex items-start gap-3">
            <Shield className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              بموافقتك، أنت تقر بأنك تمنح الصلاحية لمزود الخدمة (المدار الذكي) بالوصول لبياناتك وفقاً لضوابط البنك المركزي السعودي للمصرفية المفتوحة.
            </p>
          </div>
        </div>

        <div className="p-6 border-t border-border/50 bg-background/90 backdrop-blur-xl">
          <button 
            onClick={handleAccept}
            className="w-full bg-primary text-primary-foreground font-bold py-4 rounded-2xl premium-shadow indigo-glow hover:bg-primary/90 transition-all mb-3"
          >
            أوافق وأتابع
          </button>
          <button 
            onClick={() => setLocation("/connect")}
            className="w-full bg-transparent text-muted-foreground font-bold py-3 rounded-2xl hover:bg-muted/30 transition-all"
          >
            إلغاء
          </button>
        </div>
      </motion.div>
    </div>
  );
}
