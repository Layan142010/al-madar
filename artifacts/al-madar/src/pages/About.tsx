import { motion } from "framer-motion";
import { Building2, Map, ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";

export default function AboutPage() {
  const [, setLocation] = useLocation();

  return (
    <div className="flex-1 bg-background flex flex-col pb-24 overflow-y-auto">
      <header className="px-6 pt-8 pb-4 sticky top-0 bg-background/90 backdrop-blur-xl z-40 border-b border-border/50 flex items-center gap-4">
        <button
          onClick={() => setLocation("/more")}
          className="w-10 h-10 rounded-full glass-card flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-2xl font-bold">عن المدار الذكي</h1>
      </header>

      <div className="px-6 space-y-6 mt-6">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="glass-card-strong p-5 rounded-3xl premium-shadow"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5" />
            </div>
            <h2 className="font-bold text-lg">كيف نعمل؟</h2>
          </div>
          <p className="text-sm text-foreground/80 mb-4 leading-relaxed">
            المدار الذكي منصة تجميع مالي ذكية. نموذج عملنا يعتمد على:
          </p>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 text-sm text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
              <span>اشتراك Premium شهري يفتح نصائح متقدمة ومكافآت أكبر</span>
            </li>
            <li className="flex items-start gap-3 text-sm text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
              <span>شراكات مع شركات (لياقة، تأمين، تسوق) ترعى المكافآت داخل نظام النقاط مقابل عرض عروضها للمستخدمين</span>
            </li>
            <li className="flex items-start gap-3 text-sm text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
              <span>لا نبيع بيانات المستخدم لأي طرف ثالث</span>
            </li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="glass-card-strong p-5 rounded-3xl premium-shadow"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-accent/20 text-accent flex items-center justify-center shrink-0">
              <Map className="w-5 h-5" />
            </div>
            <h2 className="font-bold text-lg">خارطة الطريق</h2>
          </div>
          <p className="text-sm text-foreground/80 leading-relaxed">
            حالياً تعمل المنصة على بيانات تجريبية لأغراض العرض. الخطوة القادمة هي الربط الفعلي بالبنوك عبر خدمة Open Banking، مما يتيح تحديث الأرصدة والحركات لحظياً وبأمان كامل.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
