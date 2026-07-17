import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { ArrowRight, Info, CheckCircle2, Target } from "lucide-react";
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer } from "recharts";
import { Slider } from "@/components/ui/slider";
import { useAppContext } from "@/store/AppProvider";
import { useToast } from "@/hooks/use-toast";
import mockData from "@/data/mock-data.json";

export default function SolutionPage() {
  const [, setLocation] = useLocation();
  const { allBanks, linkedBanks, transfer } = useAppContext();
  const { toast } = useToast();
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const [transferAmount, setTransferAmount] = useState(mockData.weather.deficit);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const { goal, weather } = mockData;
  const goalProgress = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100));
  const newGoalAmount = Math.max(0, goal.currentAmount - transferAmount);
  const newGoalProgress = Math.min(100, Math.round((newGoalAmount / goal.targetAmount) * 100));

  // Generate chart data based on slider
  const chartData = [
    { day: "اليوم", current: mockData.banks[0].balance, projected: mockData.banks[0].balance },
    { day: "بعد يومين", current: mockData.banks[0].balance - 800, projected: mockData.banks[0].balance - 800 + (transferAmount * 0.3) },
    { day: "بعد 5 أيام", current: mockData.banks[0].balance - 1500, projected: mockData.banks[0].balance - 1500 + (transferAmount * 0.7) },
    { day: "الراتب", current: mockData.banks[0].balance - weather.deficit, projected: mockData.banks[0].balance - weather.deficit + transferAmount },
  ];

  const handleTransfer = () => {
    const activeBanks = allBanks.filter(b => linkedBanks.includes(b.id));
    const sourceBank = activeBanks.find(b => b.type.includes("ادخار") || b.type.includes("توفير")) || activeBanks[0];
    const targetBank = activeBanks.find(b => b.type.includes("جاري")) || activeBanks[1] || activeBanks[0];

    if (!sourceBank || !targetBank || sourceBank.id === targetBank.id) {
      toast({
        title: "لا يمكن التحويل",
        description: "يجب ربط حساب ادخار وحساب جاري مختلفين.",
        variant: "destructive",
      });
      return;
    }

    const success = transfer(sourceBank.id, targetBank.id, transferAmount);
    if (success) {
      setIsSuccess(true);
      timerRef.current = setTimeout(() => {
        setLocation("/home");
      }, 2500);
    } else {
      toast({
        title: "فشل التحويل",
        description: "تأكد من توفر الرصيد الكافي في حساب الادخار.",
        variant: "destructive",
      });
    }
  };

  if (isSuccess) {
    return (
      <div className="flex-1 bg-primary text-primary-foreground flex flex-col items-center justify-center p-6 text-center z-50">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", bounce: 0.5 }}
          className="w-24 h-24 bg-white text-primary rounded-full flex items-center justify-center mb-6"
        >
          <CheckCircle2 className="w-12 h-12" />
        </motion.div>
        <h1 className="text-2xl font-bold mb-2">تم التحويل بنجاح!</h1>
        <p className="text-primary-foreground/80 mb-4">
          تم نقل {transferAmount.toLocaleString()} رس من حساب الادخار إلى الحساب الجاري. أنت الآن في أمان حتى نزول الراتب.
        </p>
        <div className="bg-white/10 rounded-2xl p-4 max-w-xs w-full border border-white/20">
          <div className="flex items-center gap-2 mb-2 justify-center">
            <Target className="w-5 h-5" />
            <span className="font-bold">تأثير {goal.title}</span>
          </div>
          <p className="text-sm text-primary-foreground/90">
            {goal.title} من {goal.currentAmount.toLocaleString()} إلى {newGoalAmount.toLocaleString()} ريال ({newGoalProgress}%)
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-background flex flex-col">
      <header className="px-6 py-6 flex items-center gap-4 border-b border-border/50">
        <button onClick={() => setLocation("/home")} className="w-10 h-10 glass-card rounded-full flex items-center justify-center text-foreground hover:bg-muted/30">
          <ArrowRight className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-bold">محاكي الحلول</h1>
      </header>

      <div className="flex-1 px-6 pb-8 flex flex-col overflow-y-auto">
        <div className="glass-card-strong rounded-3xl p-5 mb-6 premium-shadow">
          <h2 className="text-sm font-bold text-muted-foreground mb-4">تأثير التحويل على الحساب الجاري</h2>
          <div className="h-48 w-full -ml-4" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#888' }} />
                <Tooltip
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                  formatter={(value: number) => [`${value} رس`, 'الرصيد']}
                />
                <Line type="monotone" dataKey="current" name="بدون تحويل" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                <Line type="monotone" dataKey="projected" name="بعد التحويل" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981', strokeWidth: 0 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center gap-6 mt-4 text-xs font-medium">
            <div className="flex items-center gap-2">
              <div className="w-3 h-1 rounded bg-red-500" />
              <span className="text-muted-foreground">المسار الحالي</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-1 rounded bg-emerald-500" />
              <span className="text-foreground">بعد التحويل</span>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold">المبلغ المقترح للتحويل</h3>
              <span className="text-xl font-bold text-primary">{transferAmount.toLocaleString()} رس</span>
            </div>
            <Slider
              defaultValue={[transferAmount]}
              max={10000}
              step={100}
              onValueChange={(val) => setTransferAmount(val[0])}
              className="my-6"
            />
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>0 رس</span>
              <span>من حساب الادخار (الراجحي)</span>
              <span>10,000 رس</span>
            </div>
          </div>

          <div className="glass-card-strong rounded-xl p-4 flex gap-3 text-primary border border-primary/20">
            <Info className="w-5 h-5 shrink-0 mt-0.5" />
            <p className="text-xs leading-relaxed">
              تحويل هذا المبلغ سيضمن تغطية التزاماتك المجدولة (مثل فواتير الكهرباء واشتراكات التطبيقات) دون الدخول في السالب. تأثير {goal.title}: {goal.currentAmount.toLocaleString()} ريال ({goalProgress}%) إلى {newGoalAmount.toLocaleString()} ريال ({newGoalProgress}%).
            </p>
          </div>
        </div>

        <div className="mt-auto pt-8">
          <button
            onClick={handleTransfer}
            className="w-full bg-primary text-primary-foreground font-bold py-4 rounded-2xl premium-shadow indigo-glow hover:bg-primary/90 transition-all"
          >
            نفّذ التحويل الآن
          </button>
        </div>
      </div>
    </div>
  );
}
