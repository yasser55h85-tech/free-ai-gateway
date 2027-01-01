# Free AI Gateway v3.0 — Yasser Abbas Haroon

> **© 2026 Yasser Abbas Haroon. All Rights Reserved.**  
> بوابة الذكاء الاصطناعي الموحّدة متعددة المستخدمين على **Cloudflare Workers + D1 + R2 + Workers AI** بهوية **Emerald Precision** (الوضع الليلي والنهاري) وتثبيت مباشر على **Windows و Android و iPhone**.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/yasser55h85-tech/free-ai-gateway)

![Free AI Gateway Architecture](docs/images/gateway_architecture.jpg)

---

## أبرز المميزات (Key Features)

- **نماذج الجيل الجديد 2026/2027 مجاناً عبر Cloudflare Workers AI ومزوّدين خارجيين:** `Gemma 4 26B Vision`، `Qwen 3.8 27B Vision + Deep Reasoning`، `GPT-OSS 120B`، `Llama 4 Scout 109B Vision`، `GLM 4.7 Flash`، `Llama 3.3 70B`، و `Qwen 2.5 Coder 32B` (بالإضافة إلى Google AI Studio و Groq و NVIDIA NIM و OpenRouter).
- **استوديو الصور الاحترافي (Pro Image Studio):** توليد فوري عبر 3 محركات عالية الدقة (`FLUX.1 Schnell 12B`، `Leonardo Lucid Origin HD`، `Leonardo Phoenix 1.0`) مع 6 أنماط فنية، أبعاد متعددة (`1:1`, `16:9`, `9:16`, `4:3`)، طبقة نص عربي نقي بخط Cairo عبر Canvas، ومعرض جلسة مدمج.
- **رؤية بصرية حقيقية (Native Multimodal Vision):** رفع الصور من الهاتف أو الحاسوب (`accept="image/*"`), السحب والإفلات، أو اللصق المباشر `Ctrl+V` مع ضغط ذكي على المتصفح وتحليل فوري عبر `Gemma 4 26B` و `Qwen 3.8 27B` و `Llama 4 Scout`.
- **بحث الويب الحي بالمصادر والتفكير العميق:** تفعيل البحث الحي على الإنترنت (`webSearch`) مع بطاقات مصادر قابلة للنقر، وعرض مسار التفكير الاستدلالي الحي (`Deep Thinking`)، و6 شخصيات خبراء متخصصة.
- **ساحة المقارنة الحية (Dual-Model Battle Arena):** تشغيل نموذجين عالميين بالتوازي على نفس السؤال أو الصورة ومقارنة الدقة والسرعة والتفكير جنباً إلى جنب.
- **تعدد المستخدمين والعزل الصارم (Multi-Tenant SaaS):** حسابات مستقلة محمية بـ `PBKDF2-SHA256` (100,000 دورة)، جلسات `HttpOnly; Secure; SameSite=Lax`، خزنة BYOK مشفّرة بـ `AES-256-GCM`، ومفاتيح `fag_sk_*` متوافقة مع **OpenAI API (`/v1/chat/completions`, `/v1/models`)**.
- **تثبيت مباشر على Windows و Android و iPhone:** أيقونات `PNG` حقيقية (180/192/512px)، مثبّت سطح مكتب لويندوز (`/install/windows.bat`)، وتوافق كامل مع Android WebAPK و iOS Safari.
- **لوحة تحكم المدير العام (Admin Control Panel):** إدارة المستخدمين، تخصيص الحصص اليومية، إيقاف الحسابات، ومراقبة التحليلات.

---

## النشر السريع على Cloudflare Workers

### 1. عبر لوحة Cloudflare (نسخ ولصق مباشر)
1. أنشئ Worker جديداً وانسخ محتوى الملف المجمّع [`dist/worker.js`](dist/worker.js).
2. اربط قاعدة بيانات D1 باسم `DB` (ونفّذ [`schema.sql`](schema.sql))، واربط Workers AI باسم `AI`، و R2 Bucket باسم `MEDIA`.
3. أضف الأسرار (Secrets): `GATEWAY_KEY`, `ENCRYPTION_KEY`, ومفاتيح المزوّدين (`GEMINI_KEY`, `GROQ_KEY`, `NVIDIA_KEY`, `OPENROUTER_KEY`).

### 2. عبر سطر الأوامر (Wrangler CLI)
```bash
npm install
npm run build
npm test
npm run db:init:remote
npm run deploy
```

راجع دليل النشر المفصّل في [`DEPLOYMENT_GUIDE.md`](DEPLOYMENT_GUIDE.md) والعرض التقديمي الشامل في [`docs/Free_AI_Gateway_Presentation.md`](docs/Free_AI_Gateway_Presentation.md) و [`docs/Free_AI_Gateway_Slides.html`](docs/Free_AI_Gateway_Slides.html).

---

## التثبيت على الأجهزة

![Cross-Platform Showcase](docs/images/cross_platform_showcase.jpg)

- **Windows 10/11:** من زر `تثبيت 📲` داخل التطبيق، حمّل وشغّل `Install-FreeAI-Gateway-Windows.bat` أو ثبّت من Edge/Chrome.
- **Android:** افتح الرابط في Chrome واضغط `تثبيت 📲` ← «تثبيت التطبيق».
- **iPhone / iPad:** افتح الرابط في Safari ← زر المشاركة ⬆️ ← «إضافة إلى الشاشة الرئيسية».

---

## الترخيص وحقوق الملكية

`Copyright (c) 2026 Yasser Abbas Haroon. All Rights Reserved.` — راجع [`LICENSE`](LICENSE).
