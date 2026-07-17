# المدار الذكي | Al-Madar Al-Thakie

تطبيق سعودي أولي (demo) لتجميع الحسابات البنكية الافتراضية وعرض لوحة مالية، قائمة حسابات، ومستشار مالي ذكي باسم **"ليان"**.

🔗 **معاينة مباشرة:** [https://platform-builder-lyaanmutlaq2020.replit.app](https://platform-builder-lyaanmutlaq2020.replit.app)

---

## المميزات

- **لوحة تحكم** تعرض الرصيد الإجمالي، التحليلات، التنبيهات الذكية، والتنبؤ بالعجز.
- **قائمة الحسابات** مع ربط حسابات بنكية (SNB، الراجحي، Alinma) وتحويل داخلي بينها.
- **سجل العمليات** مع تصنيفات الإنفاق ومخطط donut chart.
- **مستشار مالي ذكي "ليان"** يجيب على الأسئلة بناءً على بيانات المستخدم المباشرة.
- **صفحة About** توضح نموذج العمل والخارطة الزمنية.
- واجهة عربية، RTL، بتصميم داكن وفخم (glassmorphic + indigo/violet + gold accents).
- مُحسّن للجوال أولًا.

---

## التقنية

- **Frontend:** React + Vite + TypeScript + Tailwind CSS + shadcn/ui + Framer Motion + Recharts
- **Backend:** Express + TypeScript + Anthropic API (مع fallback محلي)
- **State:** Context API + mock JSON
- **Package manager:** pnpm workspace (monorepo)

---

## هيكل المشروع

```
artifacts/
  al-madar/        # واجهة المستخدم (React + Vite)
  api-server/      # خادم API (Express + Advisor)
  mockup-sandbox/  # لوحة تصميم Canvas
```

---

## التشغيل محليًا

```bash
# 1. تثبيت الاعتماديات
pnpm install

# 2. تشغيل الواجهة
pnpm --filter @workspace/al-madar run dev

# 3. تشغيل خادم API (في طرفية ثانية)
pnpm --filter @workspace/api-server run dev
```

- الواجهة تعمل افتراضيًا على `http://localhost:5173` (أو المنفذ الذي تُخصّصه Replit).
- الخادم يعمل على `http://localhost:8080`.

---

## ملاحظات

- البيانات الحالية وهمية (mock JSON) ولا تتصل بأنظمة بنكية حقيقية.
- "ليان" يحاول استخدام Anthropic API؛ إذا نفد الرصيد أو فشل الاتصال، يرجع إلى مولد ردود محلي مبني على بيانات المستخدم.
- لا يوجد مطالبات ترخيص SAMA؛ هذا العمل هو نموذج تقديمي فقط.

---

## المساهمة

أي تعديلات أو اقتراحات مرحب بها. يمكن فتح issue أو pull request على GitHub.
