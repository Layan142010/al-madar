import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Plus, Trash2, Ban, ArrowLeftRight } from "lucide-react";
import { useAppContext } from "@/store/AppProvider";
import { useToast } from "@/hooks/use-toast";
import mockData from "@/data/mock-data.json";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";

export default function AccountsPage() {
  const { allBanks, linkedBanks, transfer } = useAppContext();
  const { toast } = useToast();
  const [subscriptions, setSubscriptions] = useState(mockData.subscriptions);

  const [selectedBankId, setSelectedBankId] = useState<string | null>(null);
  const [transferOpen, setTransferOpen] = useState(false);
  const [sourceId, setSourceId] = useState("");
  const [targetId, setTargetId] = useState("");
  const [amount, setAmount] = useState("");

  const activeBanksList = allBanks.filter(b => linkedBanks.includes(b.id));
  const unlinkedBanksList = allBanks.filter(b => !linkedBanks.includes(b.id));
  const totalLeak = subscriptions.reduce((sum, sub) => sum + (sub.cost * 12), 0);

  const selectedBank = activeBanksList.find(b => b.id === selectedBankId);
  const availableTargets = activeBanksList.filter(b => b.id !== sourceId);

  const cancelSubscription = (id: number) => {
    setSubscriptions(subscriptions.filter(s => s.id !== id));
  };

  const openTransfer = (fromId: string) => {
    const firstTarget = activeBanksList.find(b => b.id !== fromId);
    setSourceId(fromId);
    setTargetId(firstTarget?.id || "");
    setAmount("");
    setTransferOpen(true);
  };

  const handleTransfer = () => {
    const value = parseFloat(amount);
    if (Number.isNaN(value) || value <= 0) {
      toast({
        title: "مبلغ غير صالح",
        description: "أدخل مبلغًا أكبر من صفر.",
        variant: "destructive",
      });
      return;
    }
    const success = transfer(sourceId, targetId, value);
    if (success) {
      const from = allBanks.find(b => b.id === sourceId);
      const to = allBanks.find(b => b.id === targetId);
      toast({
        title: "تم التحويل",
        description: `تم تحويل ${value.toLocaleString()} رس من ${from?.name} إلى ${to?.name}.`,
      });
      setTransferOpen(false);
      setAmount("");
    } else {
      toast({
        title: "فشل التحويل",
        description: "تأكد من توفر الرصيد الكافي واختيار حسابات مختلفة.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="flex-1 bg-background flex flex-col pb-24 overflow-y-auto">
      <header className="px-6 pt-8 pb-4 sticky top-0 bg-background/90 backdrop-blur-xl z-40 border-b border-border/50">
        <h1 className="text-2xl font-bold">الحسابات</h1>
      </header>

      <div className="px-6 space-y-8">
        {/* Linked Banks */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-foreground">الحسابات المتصلة</h2>
            <span className="text-xs font-bold text-emerald-400 glass-card px-2 py-1 rounded-md">
              {activeBanksList.length} حساب
            </span>
          </div>

          <div className="space-y-3">
            {activeBanksList.map((bank, i) => (
              <motion.div
                key={bank.id}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className="glass-card-strong p-4 rounded-2xl premium-shadow"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-sm ${bank.color}`}>
                      {bank.logoText}
                    </div>
                    <div>
                      <h3 className="font-bold text-sm">{bank.name}</h3>
                      <p className="text-xs text-muted-foreground">{bank.type}</p>
                    </div>
                  </div>
                  <div className="text-left">
                    <span className="block font-bold">{bank.balance.toLocaleString()}</span>
                    <span className="text-xs text-muted-foreground">رس</span>
                  </div>
                </div>

                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => setSelectedBankId(bank.id)}
                    className="flex-1 py-2 rounded-xl bg-muted/50 text-foreground text-xs font-bold hover:bg-muted transition-colors"
                  >
                    تفاصيل
                  </button>
                  <button
                    onClick={() => openTransfer(bank.id)}
                    disabled={activeBanksList.length < 2}
                    className="flex-1 py-2 rounded-xl bg-primary/10 text-primary text-xs font-bold hover:bg-primary/20 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    تحويل
                  </button>
                </div>
              </motion.div>
            ))}

            {unlinkedBanksList.length > 0 && (
              <Link href="/connect" className="block w-full border-2 border-dashed border-border rounded-2xl p-4 text-center text-muted-foreground hover:bg-muted/30 hover:text-foreground transition-colors flex flex-col items-center justify-center gap-2">
                <Plus className="w-6 h-6" />
                <span className="text-sm font-bold">ربط حساب جديد</span>
              </Link>
            )}
          </div>
        </section>

        {/* Forgotten Subscriptions */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-bold text-foreground">اشتراكات منسية</h2>
              <p className="text-xs text-muted-foreground mt-1">تستهلك {totalLeak.toLocaleString()} رس سنوياً</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
              <Trash2 className="w-5 h-5 text-red-400" />
            </div>
          </div>

          <div className="space-y-3">
            {subscriptions.length === 0 ? (
              <div className="text-center p-6 glass-card rounded-2xl text-muted-foreground text-sm">
                لا توجد اشتراكات نشطة
              </div>
            ) : (
              subscriptions.map((sub) => (
                <motion.div
                  key={sub.id}
                  layout
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0, height: 0 }}
                  className="glass-card-strong p-4 rounded-2xl flex items-center justify-between"
                >
                  <div>
                    <h3 className="font-bold text-sm">{sub.name}</h3>
                    <p className="text-xs text-muted-foreground">{sub.cost} رس / {sub.frequency}</p>
                  </div>
                  <button
                    onClick={() => cancelSubscription(sub.id)}
                    className="text-xs font-bold text-red-400 bg-red-500/20 px-3 py-2 rounded-xl flex items-center gap-1.5 hover:bg-red-500/30 transition-colors"
                  >
                    <Ban className="w-3.5 h-3.5" />
                    إلغاء
                  </button>
                </motion.div>
              ))
            )}
          </div>
        </section>
      </div>

      {/* Account Details Sheet */}
      <Sheet open={!!selectedBankId} onOpenChange={() => setSelectedBankId(null)}>
        <SheetContent side="bottom" className="rounded-t-[2rem] max-h-[85vh]">
          <SheetHeader className="text-right">
            <SheetTitle>تفاصيل الحساب</SheetTitle>
            <SheetDescription>معلومات الحساب البنكي المربوط</SheetDescription>
          </SheetHeader>
          {selectedBank && (
            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-4">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white font-bold text-lg ${selectedBank.color}`}>
                  {selectedBank.logoText}
                </div>
                <div>
                  <p className="font-bold text-lg">{selectedBank.name}</p>
                  <p className="text-sm text-muted-foreground">{selectedBank.type}</p>
                </div>
              </div>

              <div className="glass-card p-4 rounded-2xl">
                <p className="text-xs text-muted-foreground mb-1">الرصيد الحالي</p>
                <p className="text-2xl font-bold">
                  {selectedBank.balance.toLocaleString()}{" "}
                  <span className="text-sm text-muted-foreground">رس</span>
                </p>
              </div>

              <div className="glass-card p-4 rounded-2xl">
                <p className="text-xs text-muted-foreground mb-1">رقم الحساب (تجريبي)</p>
                <p className="text-sm font-medium" dir="ltr">
                  SA44 {selectedBank.id.toUpperCase()}00 0000 1234 5678
                </p>
              </div>

              <button
                onClick={() => {
                  setSelectedBankId(null);
                  openTransfer(selectedBank.id);
                }}
                disabled={activeBanksList.length < 2}
                className="w-full bg-primary text-primary-foreground font-bold py-3 rounded-2xl hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                تحويل من هذا الحساب
              </button>
            </div>
          )}
        </SheetContent>
      </Sheet>

      {/* Transfer Sheet */}
      <Sheet open={transferOpen} onOpenChange={setTransferOpen}>
        <SheetContent side="bottom" className="rounded-t-[2rem] max-h-[85vh]">
          <SheetHeader className="text-right">
            <SheetTitle className="flex items-center gap-2">
              <ArrowLeftRight className="w-5 h-5" />
              تحويل مبلغ
            </SheetTitle>
            <SheetDescription>اختر الحساب المصدر والوجهة والمبلغ</SheetDescription>
          </SheetHeader>
          <div className="mt-6 space-y-4">
            {activeBanksList.length < 2 ? (
              <p className="text-center text-muted-foreground text-sm py-8">
                يجب ربط حسابين على الأقل لإجراء تحويل.
              </p>
            ) : (
              <>
                <div>
                  <label className="text-sm font-bold mb-1.5 block">من</label>
                  <select
                    value={sourceId}
                    onChange={(e) => {
                      const newSource = e.target.value;
                      setSourceId(newSource);
                      const firstTarget = activeBanksList.find(b => b.id !== newSource);
                      setTargetId(firstTarget?.id || "");
                    }}
                    className="w-full h-10 rounded-xl border border-border bg-background px-3 text-sm"
                  >
                    {activeBanksList.map(b => (
                      <option key={b.id} value={b.id}>{b.name} — {b.balance.toLocaleString()} رس</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-sm font-bold mb-1.5 block">إلى</label>
                  <select
                    value={targetId}
                    onChange={(e) => setTargetId(e.target.value)}
                    className="w-full h-10 rounded-xl border border-border bg-background px-3 text-sm"
                  >
                    {availableTargets.map(b => (
                      <option key={b.id} value={b.id}>{b.name} — {b.balance.toLocaleString()} رس</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-sm font-bold mb-1.5 block">المبلغ</label>
                  <Input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="text-lg font-bold"
                  />
                </div>

                <button
                  onClick={handleTransfer}
                  disabled={!sourceId || !targetId || !amount}
                  className="w-full bg-primary text-primary-foreground font-bold py-3 rounded-2xl disabled:opacity-50 hover:opacity-90 transition-opacity"
                >
                  تأكيد التحويل
                </button>
              </>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
