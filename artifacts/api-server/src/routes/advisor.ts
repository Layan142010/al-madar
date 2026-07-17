import { Router, type IRouter } from "express";
import Anthropic from "@anthropic-ai/sdk";
import { SendAdvisorMessageBody } from "@workspace/api-zod";

const router: IRouter = Router();

const apiKey = process.env.ANTHROPIC_API_KEY;

const SYSTEM_PERSONA = `أنتِ "ليان"، مستشارة مالية ذكية في تطبيق "المدار الذكي" السعودي. تحدثين بالعربية (فصحى مبسّطة مع لمسة عامية سعودية ودّية). أعطِ نصائح مالية قصيرة وعملية ومفيدة. لا تقدمي نصائح استثمارية محددة أو تضمنات. ذكّري المستخدم دائمًا أن هذه إرشادات آلية وليست نصيحة مالية مضمونة.`;

interface AdvisorContext {
  totalBalance: number;
  deficit: number;
  daysToSalary: number;
  subscriptions: { name: string; cost: number; frequency: string }[];
  annualSubscriptionLeak: number;
  spendingByCategory: Record<string, number>;
  income: number;
  goal: { name: string; current: number; target: number };
}

function parseContext(context: string): AdvisorContext | null {
  try {
    const parsed: any = JSON.parse(context);
    if (typeof parsed.totalBalance !== "number") return null;

    const subscriptions = Array.isArray(parsed.subscriptions)
      ? parsed.subscriptions
          .filter((s: any) => s && typeof s.name === "string" && typeof s.cost === "number")
          .map((s: any) => ({
            name: s.name,
            cost: s.cost,
            frequency: typeof s.frequency === "string" ? s.frequency : "monthly",
          }))
      : [];

    const spendingByCategory = parsed.spendingByCategory && typeof parsed.spendingByCategory === "object" && !Array.isArray(parsed.spendingByCategory)
      ? Object.fromEntries(
          Object.entries(parsed.spendingByCategory).filter(([, v]) => typeof v === "number") as [string, number][]
        )
      : {};

    const goal = parsed.goal && typeof parsed.goal === "object" && !Array.isArray(parsed.goal)
      ? {
          name: typeof parsed.goal.name === "string" ? parsed.goal.name : "",
          current: typeof parsed.goal.current === "number" ? parsed.goal.current : 0,
          target: typeof parsed.goal.target === "number" ? parsed.goal.target : 0,
        }
      : { name: "", current: 0, target: 0 };

    return {
      totalBalance: parsed.totalBalance,
      deficit: typeof parsed.deficit === "number" ? parsed.deficit : 0,
      daysToSalary: typeof parsed.daysToSalary === "number" ? parsed.daysToSalary : 0,
      subscriptions,
      annualSubscriptionLeak: typeof parsed.annualSubscriptionLeak === "number" ? parsed.annualSubscriptionLeak : 0,
      spendingByCategory,
      income: typeof parsed.income === "number" ? parsed.income : 0,
      goal,
    };
  } catch {
    return null;
  }
}

function buildSystemPrompt(data: AdvisorContext): string {
  const subscriptionLines = data.subscriptions
    .map(s => `${s.name} (${s.cost} ريال/${s.frequency === "monthly" || s.frequency === "شهري" ? "شهري" : s.frequency})`)
    .join("\n");
  const categoryLines = Object.entries(data.spendingByCategory)
    .map(([category, amount]) => `${category}: ${amount.toLocaleString()} ريال`)
    .join("\n") || "لا توجد مصروفات مسجلة";

  return `أنت "ليان"، مستشارة مالية ذكية داخل تطبيق "المدار الذكي".
بيانات المستخدم الحالية (تجريبية):
- الرصيد الموحّد: ${data.totalBalance.toLocaleString()} ريال
- العجز المتوقع: ${data.deficit.toLocaleString()} ريال خلال ${data.daysToSalary} أيام
- الاشتراكات المنسية:
${subscriptionLines}
- إجمالي التسريب السنوي للاشتراكات: ${data.annualSubscriptionLeak.toLocaleString()} ريال
- توزيع المصروفات هذا الشهر:
${categoryLines}
- إجمالي الدخل هذا الشهر: ${data.income.toLocaleString()} ريال
- هدف الادخار: ${data.goal.name} — وصل ${data.goal.current.toLocaleString()} من ${data.goal.target.toLocaleString()} ريال

أجب دائماً بالاستناد لهذه الأرقام الفعلية، لا تعطِ أرقاماً عامة أو افتراضية. ردودك مختصرة (2-4 أسطر)، ودودة ومهنية بالعربية الفصحى المبسّطة. لا تقدمي نصيحة مالية ملزمة. ذكّري المستخدم أن هذه إرشادات آلية وليست نصيحة مالية مضمونة.`;
}

function buildFallbackReply(message: string, data: AdvisorContext): string {
  const lower = message.toLowerCase();
  const total = data.totalBalance.toLocaleString();
  const deficit = data.deficit.toLocaleString();
  const days = data.daysToSalary;
  const annual = data.annualSubscriptionLeak.toLocaleString();
  const goalProgress = Math.min(100, Math.round((data.goal.current / data.goal.target) * 100));
  const categories = Object.entries(data.spendingByCategory)
    .sort((a, b) => b[1] - a[1])
    .map(([c, a]) => `${c} ${a.toLocaleString()} ريال`)
    .join("، ");
  const topCategory = Object.entries(data.spendingByCategory).sort((a, b) => b[1] - a[1])[0];

  if (lower.includes("اشتراك") || lower.includes("اشتراكات") || lower.includes("فتنس") || lower.includes("لياقة")) {
    const subLines = data.subscriptions.map(s => `${s.name} (${s.cost} ريال/شهر)`).join("، ");
    return `اشتراكاتك الحالية: ${subLines}. إجمالي التسريب السنوي ≈ ${annual} ريال. راجع أي منها تقدر تلغيه لتوفير.`;
  }
  if (lower.includes("زكاة") || lower.includes("زكاتي")) {
    const zakat = Math.round(data.totalBalance * 0.025).toLocaleString();
    return `الزكاة التقديرية على سيولتك الموحدة (${total} ريال) ≈ ${zakat} ريال (2.5%).`;
  }
  if (lower.includes("صرف") || lower.includes("مصروف") || lower.includes("مصاريف") || lower.includes("أنفق") || lower.includes("أكثر") || lower.includes("توزيع") || lower.includes("تقليل") || lower.includes("قلل")) {
    return `مصروفاتك هذا الشهر موزعة: ${categories}. جرب تركيز الالتفات على ${topCategory ? topCategory[0] : "أعلى فئة"} لتوفير.`;
  }
  if (lower.includes("تحويل") || lower.includes("حل") || lower.includes("سيولة") || lower.includes("رصيد") || lower.includes("حساب جاري") || lower.includes("عجز")) {
    return `رصيدك الموحّد ${total} ريال، والعجز المتوقع ${deficit} ريال خلال ${days} أيام. يمكنك تحويل من حساب ادخار إلى جاري لتغطية العجز.`;
  }
  if (lower.includes("هدف") || lower.includes("ادخار")) {
    return `هدفك "${data.goal.name}": وصلت ${data.goal.current.toLocaleString()} من ${data.goal.target.toLocaleString()} ريال (${goalProgress}%). استمر!`;
  }
  return `مرحبًا! أنا ليان. يمكنك سؤالي عن سيولتك (${total} ريال)، اشتراكاتك، أو زكاتك، وسأرد بإرشادات مبنية على بياناتك الحالية.`;
}

function mockAdvisorReply(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("اشتراك") || lower.includes("اشتراكات") || lower.includes("فتنس") || lower.includes("لياقة")) {
    return "لديك اشتراكات يمكن مراجعتها؛ راجع تبويب \"حساباتي\" للتفاصيل.";
  }
  if (lower.includes("زكاة") || lower.includes("زكاتي")) {
    return "الزكاة التقديرية تحسب بنسبة 2.5% من رصيدك الموحّد.";
  }
  if (lower.includes("صرف") || lower.includes("مصروف") || lower.includes("أنفق") || lower.includes("أكثر")) {
    return "مراجعة تبويب \"حساباتي\" يساعدك في تحليل الاشتراكات والتقليل من التسريب المالي.";
  }
  if (lower.includes("تحويل") || lower.includes("حل") || lower.includes("سيولة") || lower.includes("رصيد") || lower.includes("حساب جاري")) {
    return "سيولتك قد تنخفض قبل الراتب؛ ننصح بمراجعة توازن الحساب الجاري والتوفير.";
  }
  return "مرحبًا! أنا ليان. يمكنك سؤالي عن سيولتك أو اشتراكاتك أو زكاتك، وسأرد بإرشادات مبنية على بياناتك الحالية.";
}

router.post("/advisor/chat", async (req, res) => {
  const parseResult = SendAdvisorMessageBody.safeParse(req.body);
  if (!parseResult.success) {
    req.log?.warn({ issues: parseResult.error.issues }, "Invalid advisor chat request");
    return res.status(400).json({ error: "الطلب غير صالح" });
  }

  const { message, context } = parseResult.data;
  const data = context ? parseContext(context) : null;

  const enableAI = process.env.ADVISOR_AI_ENABLED === "true";
  if (!enableAI || !apiKey) {
    req.log?.info("AI advisor disabled; returning local reply");
    return res.json({ reply: data ? buildFallbackReply(message, data) : mockAdvisorReply(message) });
  }

  const anthropic = new Anthropic({ apiKey });
  const systemPrompt = data ? buildSystemPrompt(data) : SYSTEM_PERSONA;

  try {
    const completion = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 1024,
      system: systemPrompt,
      messages: [{ role: "user", content: message }],
    });

    const firstBlock = completion.content[0];
    if (!firstBlock || firstBlock.type !== "text") {
      return res.status(500).json({ error: "رد غير متوقع من المستشار" });
    }

    return res.json({ reply: firstBlock.text });
  } catch (err) {
    req.log?.error({ err }, "Anthropic request failed; returning local reply");
    return res.json({ reply: data ? buildFallbackReply(message, data) : mockAdvisorReply(message) });
  }
});

export default router;
