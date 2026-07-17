import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "wouter";
import { ArrowRight, Check, Plus, ShieldAlert } from "lucide-react";
import { useAppContext } from "@/store/AppProvider";

export default function ConnectPage() {
  const [, setLocation] = useLocation();
  const { allBanks, linkedBanks, linkBank } = useAppContext();
  const [selectedBank, setSelectedBank] = useState<string | null>(null);

  const handleConnect = (id: string) => {
    setSelectedBank(id);
    // Move to consent
    setTimeout(() => {
      setLocation(`/consent?bank=${id}`);
    }, 400);
  };

  return (
    <div className="flex-1 bg-background flex flex-col">
      <header className="px-6 py-6 flex items-center gap-4 border-b border-border/50">
        <button
          onClick={() => setLocation("/accounts")}
          className="w-10 h-10 glass-card rounded-full flex items-center justify-center text-foreground hover:bg-primary/20 hover:text-primary transition-colors"
        >
          <ArrowRight className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-bold">ربط الحسابات</h1>
      </header>

      <div className="flex-1 px-6 pb-8 flex flex-col overflow-y-auto">
        <p className="text-muted-foreground text-sm mb-6">
          اختر البنوك التي ترغب بربطها لتقديم تحليلات مالية دقيقة وفقاً لسياسات المصرفية المفتوحة.
        </p>

        <div className="space-y-4">
          {allBanks.map((bank, i) => {
            const isLinked = linkedBanks.includes(bank.id);
            return (
              <motion.div
                key={bank.id}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className="glass-card-strong p-4 rounded-2xl flex items-center justify-between premium-shadow"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-sm ${bank.color}`}>
                    {bank.logoText}
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground text-sm">{bank.name}</h3>
                    <p className="text-xs text-muted-foreground">{bank.type}</p>
                  </div>
                </div>

                {isLinked ? (
                  <div className="glass-card text-emerald-400 px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> متصل
                  </div>
                ) : (
                  <button
                    onClick={() => handleConnect(bank.id)}
                    className="w-8 h-8 rounded-full glass-card flex items-center justify-center text-foreground hover:bg-primary/20 hover:text-primary transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>

        <div className="mt-8 glass-card-strong rounded-xl p-4 flex gap-3 text-primary border border-primary/20">
          <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" />
          <p className="text-xs leading-relaxed">
            بياناتك محمية بتشفير بنكي ولا يتم تخزين أرقام حساباتك أو كلمات المرور. جميع العمليات تتم عبر منصة ساما للمصرفية المفتوحة.
          </p>
        </div>

        <div className="mt-auto pt-8">
          <button 
            onClick={() => setLocation("/home")}
            disabled={linkedBanks.length === 0}
            className="w-full bg-primary text-primary-foreground font-bold py-4 rounded-2xl premium-shadow indigo-glow disabled:opacity-50 transition-all"
          >
            المتابعة ({linkedBanks.length})
          </button>
        </div>
      </div>
    </div>
  );
}
