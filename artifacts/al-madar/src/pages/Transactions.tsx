import { useMemo } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { ArrowLeft, Utensils, ShoppingBag, Bus, Receipt, Briefcase, Banknote, ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { useAppContext } from "@/store/AppProvider";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import mockData from "@/data/mock-data.json";

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "مطاعم": Utensils,
  "تسوق": ShoppingBag,
  "مواصلات": Bus,
  "فواتير": Receipt,
  "دخل": Briefcase,
  "تسليف": Banknote,
};

const categoryColors: Record<string, string> = {
  "مطاعم": "#f59e0b",
  "تسوق": "#3b82f6",
  "مواصلات": "#8b5cf6",
  "فواتير": "#ef4444",
  "دخل": "#10b981",
  "تسليف": "#64748b",
};

export default function TransactionsPage() {
  const [, setLocation] = useLocation();
  const { allBanks } = useAppContext();

  const transactions = mockData.transactions;

  const income = useMemo(
    () => transactions.filter((t) => t.type === "credit").reduce((sum, t) => sum + t.amount, 0),
    [transactions]
  );
  const expenses = useMemo(
    () => transactions.filter((t) => t.type === "debit").reduce((sum, t) => sum + t.amount, 0),
    [transactions]
  );

  const categoryData = useMemo(() => {
    const map = new Map<string, number>();
    transactions
      .filter((t) => t.type === "debit")
      .forEach((t) => {
        map.set(t.category, (map.get(t.category) || 0) + t.amount);
      });
    return Array.from(map.entries()).map(([name, value]) => ({
      name,
      value,
      color: categoryColors[name] || "#94a3b8",
    }));
  }, [transactions]);

  return (
    <div className="flex-1 bg-background flex flex-col pb-24 overflow-y-auto">
      <header className="px-6 pt-8 pb-4 sticky top-0 bg-background/90 backdrop-blur-xl z-40 border-b border-border/50">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setLocation("/home")}
            className="p-2 rounded-full glass-card hover:bg-muted transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-bold">سجل العمليات</h1>
        </div>
      </header>

      <div className="px-6 space-y-6 mt-4">
        {/* Summary */}
        <div className="grid grid-cols-2 gap-3">
          <div className="glass-card-strong p-4 rounded-2xl premium-shadow">
            <p className="text-xs text-muted-foreground">الإجمالي الوارد</p>
            <p className="text-xl font-bold text-emerald-400">{income.toLocaleString()} رس</p>
          </div>
          <div className="glass-card-strong p-4 rounded-2xl premium-shadow">
            <p className="text-xs text-muted-foreground">الإجمالي المنصرف</p>
            <p className="text-xl font-bold text-red-400">{expenses.toLocaleString()} رس</p>
          </div>
        </div>

        {/* Chart */}
        {categoryData.length > 0 && (
          <div className="glass-card-strong p-5 rounded-3xl premium-shadow">
            <h2 className="font-bold text-sm mb-4">توزيع المصروفات</h2>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={4}
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "12px",
                    }}
                    itemStyle={{ color: "hsl(var(--foreground))" }}
                    formatter={(value: number) => `${value.toLocaleString()} رس`}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap justify-center gap-3 mt-4">
              {categoryData.map((c) => (
                <div key={c.name} className="flex items-center gap-1.5 text-xs">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c.color }} />
                  <span className="text-muted-foreground">{c.name}</span>
                  <span className="font-bold">{c.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Transactions List */}
        <section>
          <h2 className="font-bold text-sm mb-3">آخر العمليات</h2>
          <div className="space-y-3">
            {transactions.map((t, i) => {
              const Icon = categoryIcons[t.category] || Briefcase;
              const bank = allBanks.find((b) => b.id === t.bankId);
              const isCredit = t.type === "credit";
              return (
                <motion.div
                  key={t.id}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="glass-card-strong p-4 rounded-2xl flex items-center justify-between premium-shadow"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold"
                      style={{ backgroundColor: categoryColors[t.category] || "#94a3b8" }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold text-sm">{t.title}</p>
                      <p className="text-[10px] text-muted-foreground">
                        {t.category} • {bank?.name} • {t.date}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 font-bold text-sm">
                    {isCredit ? (
                      <ArrowDownLeft className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <ArrowUpRight className="w-4 h-4 text-red-400" />
                    )}
                    <span className={isCredit ? "text-emerald-400" : "text-foreground"}>
                      {isCredit ? "+" : "-"}
                      {t.amount.toLocaleString()} رس
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
