import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { LineChart, Line, ResponsiveContainer } from "recharts";
import { CloudLightning, ArrowUpRight, Trophy, Bell, ArrowLeft, Target, ShieldAlert, Car, Landmark, Coins, Award, Star, Gift, Heart, TrendingUp, Plus } from "lucide-react";
import { useAppContext } from "@/store/AppProvider";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import mockData from "@/data/mock-data.json";

function GoalIcon({ type }: { type: string }) {
  const className = "w-6 h-6";
  if (type === "car") return <Car className={className} />;
  if (type === "umrah") return <Landmark className={className} />;
  return <ShieldAlert className={className} />;
}

function RewardIcon({ icon }: { icon: string }) {
  const className = "w-5 h-5";
  if (icon === "heart") return <Heart className={className} />;
  if (icon === "trending-up") return <TrendingUp className={className} />;
  return <Gift className={className} />;
}

function AlertIcon({ type }: { type: string }) {
  if (type === "success") return <TrendingUp className="w-5 h-5" />;
  if (type === "destructive") return <ShieldAlert className="w-5 h-5" />;
  return <Bell className="w-5 h-5" />;
}

export default function HomePage() {
  const [, setLocation] = useLocation();
  const { user, isDemoMode, totalBalance, redeemReward, allBanks, linkedBanks } = useAppContext();
  const { toast } = useToast();
  const { goal, weather } = mockData;

  const goalProgress = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100));
  const newGoalAmount = Math.max(0, goal.currentAmount - weather.deficit);
  const newGoalProgress = Math.min(100, Math.round((newGoalAmount / goal.targetAmount) * 100));

  const goalRecommendation = `تحويل ${weather.deficit.toLocaleString()} ريال من الادخار إلى الحساب الجاري يغطي العجز المتوقع قبل الراتب. ملاحظة: هذا يخفض تقدم ${goal.title} من ${goalProgress}% إلى ${newGoalProgress}%, لذا حاول تعويضها بعد الراتب.`;

  const handleRedeem = (rewardId: string) => {
    const reward = mockData.rewards.find(r => r.id === rewardId);
    if (!reward) return;

    const success = redeemReward(rewardId);
    if (success) {
      toast({
        title: "تم استبدال المكافأة",
        description: `تم خصم ${reward.costPoints} نقطة وإضافة "${reward.name}" لحسابك.`,
      });
    } else {
      toast({
        title: "نقاط غير كافية",
        description: `تحتاج ${reward.costPoints} نقطة لاستبدال "${reward.name}". لديك حاليًا ${user.points} نقطة.`,
        variant: "destructive",
      });
    }
  };

  return (
    <div className="flex-1 bg-background flex flex-col pb-24 overflow-y-auto">
      {/* Header */}
      <header className="px-6 pt-8 pb-4 flex items-center justify-between sticky top-0 bg-background/90 backdrop-blur-xl z-40 border-b border-border/50">
        <div>
          {isDemoMode && (
            <div className="glass-card text-primary text-[10px] font-bold px-2 py-0.5 rounded-md w-fit mb-1">
              حساب تجريبي
            </div>
          )}
          <h1 className="text-xl font-bold">مرحباً، {user.name.split(' ')[0] || 'سارة'}</h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-accent text-accent-foreground px-2.5 py-1 rounded-full text-xs font-bold gold-glow">
            <Coins className="w-3.5 h-3.5" />
            <span>{user.points.toLocaleString()}</span>
          </div>
          <Sheet>
            <SheetTrigger asChild>
              <button className="w-10 h-10 rounded-full glass-card flex items-center justify-center relative">
                <Bell className="w-5 h-5 text-foreground" />
                <div className="absolute top-2 right-2.5 w-2 h-2 bg-destructive rounded-full border-2 border-card" />
              </button>
            </SheetTrigger>
            <SheetContent side="bottom" className="rounded-t-[2rem] max-h-[85vh]">
              <SheetHeader className="text-right">
                <SheetTitle>الإشعارات</SheetTitle>
                <SheetDescription>آخر التحديثات والتنبيهات المالية</SheetDescription>
              </SheetHeader>
              <div className="mt-4 space-y-3 pb-6">
                {mockData.alerts.map((a) => (
                  <div key={a.id} className="flex gap-3 p-3 rounded-2xl bg-muted/50">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${a.type === "destructive" ? "bg-red-500/20 text-red-400" : a.type === "success" ? "bg-emerald-500/20 text-emerald-400" : "bg-primary/10 text-primary"}`}>
                      <AlertIcon type={a.type} />
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-sm">{a.title}</p>
                      <p className="text-xs text-muted-foreground">{a.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <div className="px-6 space-y-6">
        {/* Unified Balance Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground p-6 rounded-[2rem] premium-shadow indigo-glow relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.2),transparent_50%)]" />
          </div>
          <div className="relative z-10 flex flex-col items-center text-center">
            <p className="text-primary-foreground/70 text-sm font-medium mb-1">إجمالي الرصيد الموحد</p>
            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-4xl font-bold tracking-tight">
                {totalBalance.toLocaleString('en-US')}
              </span>
              <span className="text-lg font-medium text-primary-foreground/70">رس</span>
            </div>

            <div className="glass-card px-4 py-2 rounded-full flex items-center gap-2">
              <ArrowUpRight className="w-4 h-4 text-emerald-400" />
              <span className="text-sm font-bold text-emerald-300">+1,240 رس هذا الشهر</span>
            </div>
          </div>

          <div className="h-16 mt-6 -mx-6 mb-[-1.5rem]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockData.history}>
                <Line
                  type="monotone"
                  dataKey="balance"
                  stroke="rgba(255,255,255,0.4)"
                  strokeWidth={2}
                  dot={false}
                  isAnimationActive={true}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Goal Progress Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.05 }}
          className="glass-card-strong p-5 rounded-3xl premium-shadow"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-foreground">{goal.title}</h3>
              <p className="text-xs text-muted-foreground">
                وصلت {goalProgress}% ({goal.currentAmount.toLocaleString()} من {goal.targetAmount.toLocaleString()} ريال)
              </p>
            </div>
          </div>

          <div dir="ltr" className="mb-3">
            <Progress value={goalProgress} className="h-3 bg-muted" />
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <GoalIcon type={goal.type} />
            <span>متبقي {Math.max(0, goal.targetAmount - goal.currentAmount).toLocaleString()} ريال للوصول للهدف</span>
          </div>
        </motion.div>

        {/* Financial Weather Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="glass-card-strong p-5 rounded-3xl premium-shadow relative overflow-hidden"
        >
          <div className="absolute -left-6 -top-6 w-24 h-24 bg-red-500/20 rounded-full blur-xl pointer-events-none" />

          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center shrink-0">
                <CloudLightning className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-foreground">{weather.status}</h3>
                <p className="text-xs text-muted-foreground">باقي {weather.daysToSalary} أيام للراتب</p>
              </div>
            </div>
            <div className="text-left">
              <span className="block text-lg font-bold text-destructive">
                -{weather.deficit.toLocaleString()} رس
              </span>
              <p className="text-xs text-muted-foreground mt-0.5">
                بناءً على متوسط مصروفك آخر 3 أشهر ومواعيد فواتيرك الثابتة
              </p>
            </div>
          </div>

          <p className="text-sm text-foreground/80 mb-4 glass-card p-3 rounded-xl leading-relaxed">
            {goalRecommendation}
          </p>

          <button
            onClick={() => setLocation("/solution")}
            className="w-full bg-primary/20 text-primary font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-primary/30 transition-colors indigo-glow"
          >
            شوف الحل <ArrowLeft className="w-4 h-4" />
          </button>
        </motion.div>

        {/* Points & Rewards */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="bg-gradient-to-br from-accent via-amber-500 to-amber-600 text-accent-foreground p-5 rounded-3xl relative overflow-hidden gold-glow premium-shadow"
        >
          <div className="absolute -right-6 -top-6 w-32 h-32 bg-white/20 rounded-full blur-2xl pointer-events-none" />

          <div className="flex items-center gap-3 mb-4 relative z-10">
            <div className="w-10 h-10 rounded-full bg-black/20 flex items-center justify-center shrink-0 backdrop-blur-sm border border-white/20">
              <Award className="w-5 h-5 text-amber-100" />
            </div>
            <div>
              <h3 className="font-bold text-amber-950">نقاط المكافآت</h3>
              <p className="text-xs text-amber-900/70">اجمع نقاط واستبدلها بهدايا وخدمات</p>
            </div>
          </div>

          <div className="text-center bg-black/10 rounded-2xl py-4 backdrop-blur-sm border border-white/10 mb-4">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Coins className="w-5 h-5 text-amber-900" />
              <span className="text-3xl font-bold text-amber-950">{user.points.toLocaleString()}</span>
            </div>
            <p className="text-xs text-amber-900/70">نقطة متاحة</p>
          </div>

          <div className="space-y-2">
            {mockData.rewards.map((reward) => (
              <div
                key={reward.id}
                className="flex items-center justify-between bg-black/10 rounded-xl p-3 backdrop-blur-sm border border-white/10"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                    <RewardIcon icon={reward.icon} />
                  </div>
                  <div>
                    <p className="font-bold text-sm text-amber-950">{reward.name}</p>
                    <p className="text-[10px] text-amber-900/70">{reward.description}</p>
                  </div>
                </div>
                <button
                  onClick={() => handleRedeem(reward.id)}
                  className="shrink-0 flex items-center gap-1 bg-amber-950 text-amber-100 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-amber-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={user.points < reward.costPoints}
                >
                  <Star className="w-3 h-3" />
                  {reward.costPoints}
                </button>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bank Logos */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="glass-card-strong p-5 rounded-3xl premium-shadow"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0">
                <Landmark className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-foreground">البنوك والمحافظ</h3>
                <p className="text-xs text-muted-foreground">{linkedBanks.length} مربوط من {allBanks.length}</p>
              </div>
            </div>
            <button
              onClick={() => setLocation("/connect")}
              className="flex items-center gap-1 text-xs font-bold text-primary glass-card px-3 py-1.5 rounded-lg hover:bg-primary/20 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              ربط جديد
            </button>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-2">
            {allBanks.map((bank) => {
              const isLinked = linkedBanks.includes(bank.id);
              return (
                <div
                  key={bank.id}
                  className={`flex flex-col items-center gap-1.5 min-w-[72px] ${isLinked ? 'opacity-100' : 'opacity-40'}`}
                >
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white font-bold text-sm ${bank.color}`}>
                    {bank.logoText}
                  </div>
                  <span className="text-[10px] font-medium text-muted-foreground whitespace-nowrap">{bank.name}</span>
                  {isLinked && (
                    <span className="text-[9px] font-bold text-emerald-400 glass-card px-1.5 py-0.5 rounded-md">
                      متصل
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Weekly Achievement */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="glass-card-strong p-5 rounded-3xl flex items-center gap-4 border border-emerald-500/20"
        >
          <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-lg shadow-emerald-500/30">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-emerald-400">{mockData.achievement.title}</h3>
            <p className="text-sm text-emerald-500/80 mt-0.5">{mockData.achievement.description}</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
