
# 🐾 GamingMonster-Nexus: ZooVibes Sound Library

مكتبة أصوات حيوانات تفاعلية مدعومة بالذكاء الاصطناعي ونظام أرشفة سحابي ذكي.

## 🚀 الميزات الرئيسية
- **محرك الأرشفة التلقائي**: سحب الأصوات من Wikipedia Commons وتخزينها في Supabase بضغطة واحدة.
- **AI Fact Generator**: تعزيز بيانات الحيوانات باستخدام Gemini API.
- **Quota Guard**: نظام حماية الحصة المجانية (1GB) لمنع تجاوز الحدود.
- **واجهة GamingMonster**: تصميم عصري داكن مع مؤثرات بصرية مذهلة.

## 🛠️ كيف تبدأ؟

### 1. إعداد Supabase
1. أنشئ مشروعاً جديداً في [Supabase](https://supabase.com).
2. افتح **SQL Editor** وانسخ محتويات ملف `setup-db.sql` لتجهيز الجدول.
3. انتقل إلى **Storage** وأنشئ Bucket باسم `animal-sounds` واجعله عاماً (Public).

### 2. الربط البرمجي
عند النشر على GitHub Pages أو أي استضافة، تأكد من توفير متغيرات البيئة التالية:
- `SUPABASE_URL`: رابط مشروعك في Supabase.
- `SUPABASE_KEY`: مفتاح الـ Anon Key الخاص بك.
- `API_KEY`: مفتاح Google Gemini API.

### 3. النشر على GitHub
هذا المشروع جاهز للنشر الفوري. يدعم `ESM Modules` ولا يحتاج لعملية بناء (Build) معقدة إذا استخدمت روابط CDN.

## 🛡️ Quota Guard
يقوم النظام تلقائياً بحساب إجمالي حجم الملفات المرفوعة في قاعدة البيانات. إذا اقترب الحجم من **900MB**، سيظهر تحذير للمستخدم وسيتوقف محرك الرفع التلقائي لحماية حسابك المجاني من التعطيل.

---
*Developed for the GamingMonster-Nexus Ecosystem.*
