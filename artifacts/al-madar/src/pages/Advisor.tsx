import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Send, Bot, User as UserIcon, Sparkles } from "lucide-react";
import { useSendAdvisorMessage } from "@workspace/api-client-react";
import { useAppContext } from "@/store/AppProvider";
import mockData from "@/data/mock-data.json";

function buildAdvisorContext(totalBalance: number) {
  const latestTx = mockData.transactions.reduce((latest, t) => {
    const d = new Date(t.date);
    return d > latest ? d : latest;
  }, new Date(mockData.transactions[0].date));
  const currentMonth = latestTx.getMonth();
  const currentYear = latestTx.getFullYear();

  const monthTransactions = mockData.transactions.filter(t => {
    const d = new Date(t.date);
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });

  const spendingByCategory: Record<string, number> = {};
  let income = 0;
  monthTransactions.forEach(t => {
    if (t.type === "credit") {
      income += t.amount;
      return;
    }
    spendingByCategory[t.category] = (spendingByCategory[t.category] || 0) + t.amount;
  });

  const subscriptions = mockData.subscriptions.map(s => ({
    name: s.name,
    cost: s.cost,
    frequency: s.frequency
  }));
  const annualSubscriptionLeak = subscriptions.reduce((sum, s) => sum + s.cost * 12, 0);

  return JSON.stringify({
    totalBalance,
    deficit: mockData.weather.deficit,
    daysToSalary: mockData.weather.daysToSalary,
    subscriptions,
    annualSubscriptionLeak,
    spendingByCategory,
    income,
    goal: {
      name: mockData.goal.title,
      current: mockData.goal.currentAmount,
      target: mockData.goal.targetAmount
    }
  });
}

export default function AdvisorPage() {
  const { totalBalance } = useAppContext();
  const [messages, setMessages] = useState<{ role: 'ai' | 'user', text: string }[]>([
    { role: 'ai', text: 'أهلاً بك. أنا ليان، مستشارتك المالية المعتمدة على الذكاء الاصطناعي. كيف يمكنني مساعدتك اليوم في إدارة أموالك؟' }
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const sendMessageMutation = useSendAdvisorMessage();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, sendMessageMutation.isPending]);

  const handleSend = (text?: string) => {
    const userText = text?.trim() || input.trim();
    if (!userText) return;

    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setInput("");

    const contextStr = buildAdvisorContext(totalBalance);

    sendMessageMutation.mutate({
      data: {
        message: userText,
        context: contextStr
      }
    }, {
      onSuccess: (data) => {
        setMessages(prev => [...prev, { role: 'ai', text: data.reply }]);
      },
      onError: () => {
        setMessages(prev => [...prev, { role: 'ai', text: 'عذراً، أواجه مشكلة في الاتصال حالياً. يرجى المحاولة لاحقاً.' }]);
      }
    });
  };

  const quickQuestions = [
    "كيف أقلل مصاريفي هذا الشهر؟",
    "هل ميزانيتي تسمح بشراء سيارة؟",
    "احسب لي زكاة أموالي"
  ];

  return (
    <div className="flex-1 bg-background flex flex-col pb-[80px] h-[100dvh] sm:h-full relative overflow-hidden">
      <header className="px-6 py-4 border-b border-border/50 bg-background/90 backdrop-blur-xl sticky top-0 z-40 flex items-center gap-4">
        <div className="relative">
          <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary indigo-glow">
            <Bot className="w-6 h-6" />
          </div>
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-background" />
        </div>
        <div>
          <h1 className="font-bold text-lg">ليان</h1>
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-accent" /> مستشار مالي ذكي
          </p>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <div className="glass-card p-3 rounded-xl text-[10px] text-accent text-center mb-6 border border-accent/20">
          إخلاء مسؤولية: الردود تعتمد على التحليل الآلي لبياناتك المرتبطة ولا تعتبر استشارة قانونية ملزمة.
        </div>

        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'mr-auto flex-row-reverse' : 'ml-auto'}`}
          >
            <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center ${msg.role === 'user' ? 'glass-card' : 'bg-primary/20 text-primary'}`}>
              {msg.role === 'user' ? <UserIcon className="w-4 h-4 text-foreground/50" /> : <Bot className="w-4 h-4" />}
            </div>
            <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
              msg.role === 'user' 
                ? 'bg-gradient-to-br from-primary to-primary/90 text-primary-foreground rounded-tl-sm indigo-glow' 
                : 'glass-card-strong text-foreground rounded-tr-sm'
            }`}>
              {msg.text}
              {msg.role === 'ai' && (
                <p className="mt-2 pt-2 border-t border-border/30 text-[10px] text-muted-foreground/70">
                  بناءً على بيانات حساباتك المربوطة والعمليات الحالية
                </p>
              )}
            </div>
          </motion.div>
        ))}

        {sendMessageMutation.isPending && (
          <div className="flex gap-3 max-w-[85%] ml-auto">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div className="p-4 rounded-2xl glass-card-strong rounded-tr-sm flex items-center gap-1">
              <div className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-background/90 backdrop-blur-xl border-t border-border/50 mt-auto">
        <div className="flex gap-2 overflow-x-auto pb-4 hide-scrollbar snap-x">
          {quickQuestions.map((q, i) => (
            <button
              key={i}
              onClick={() => handleSend(q)}
              className="shrink-0 glass-card hover:bg-muted/30 text-foreground text-xs font-medium px-4 py-2 rounded-full snap-start whitespace-nowrap transition-colors"
            >
              {q}
            </button>
          ))}
        </div>

        <div className="relative flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="اكتب سؤالك هنا..."
            className="w-full glass-card border-none rounded-full py-3.5 pr-5 pl-14 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-muted-foreground"
            disabled={sendMessageMutation.isPending}
          />
          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || sendMessageMutation.isPending}
            className="absolute left-2 w-9 h-9 bg-primary text-white rounded-full flex items-center justify-center disabled:opacity-50 disabled:glass-card disabled:text-muted-foreground transition-all indigo-glow"
          >
            <Send className="w-4 h-4 -mr-0.5 mt-0.5 rotate-180" />
          </button>
        </div>
      </div>
    </div>
  );
}
