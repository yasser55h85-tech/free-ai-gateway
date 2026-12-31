# Free AI Gateway v2.0 — Yasser Abbas Haroon

> **© 2026 Yasser Abbas Haroon. All Rights Reserved.**  
> منصة وبوابة الذكاء الاصطناعي الموحّدة متعددة المستخدمين على **Cloudflare Workers + D1 + R2 + Workers AI** بهوية **Emerald Precision** (الوضع الليلي والنهاري) وتثبيت مباشر على **Windows و Android و iPhone**.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/yasser55h85-tech/free-ai-gateway)

![Free AI Gateway Architecture](docs/images/gateway_architecture.jpg)

---

## أبرز المميزات (Key Features)

- **توحيد 6 مزوّدين عالميين و13 نموذجاً نصياً + وسائط:** Google AI Studio (`Gemma 4 31B`, `Gemini 2.5 Flash/Lite`, `Gemini Arabic TTS`), Groq (`GPT-OSS 120B`, `Llama 3.3 70B`), NVIDIA NIM (`Nemotron 550B`, `Qwen Coder 32B`), OpenRouter Free, Cloudflare Workers AI (`Llama`, `Qwen`, `FLUX.1-schnell`), و Hugging Face (`Lightricks LTX-Video`).
- **تعدد المستخدمين والعزل الصارم (Multi-Tenant SaaS):** حسابات مستقلة محمية بـ `PBKDF2-SHA256` (100,000 دورة)، جلسات `HttpOnly; Secure; SameSite=Lax` بدون أي أسرار في `localStorage`، وعزل تام للمشاريع والرسائل عبر 12 جدولاً في **Cloudflare D1**.
- **خزنة BYOK المشفّرة ومفاتيح API شخصية:** تشفير مفاتيح المستخدمين الشخصية بخوارزمية `AES-256-GCM`، وإصدار مفاتيح `fag_sk_*` متوافقة كلياً مع **OpenAI API (`/v1/chat/completions`, `/v1/models`)**.
- **بثّ حيّ بالتوكن (True SSE Streaming) و Smart Cache:** استجابة فورية كلمة بكلمة مع تبديل تلقائي فوري عند امتلاء أي مزوّد (Auto-Failover) وذاكرة تخزين مؤقت ذكية لتوفير الحصة اليومية.
- **استوديو عربي RTL متكامل بهوية Emerald Precision:** وضع ليلي فحمي زمردي + وضع نهاري أنيق مع زر تبديل فوري، درج معاينة حية (`sandbox`) وتصدير PDF A4، صور FLUX مع طبقة نص عربي واضحة عبر Canvas، تحليل الصور والملفات (`Vision` + `CSV/Code/PDF`)، وإملاء صوتي عربي.
- **تثبيت مباشر على Windows و Android و iPhone:** أيقونات `PNG` حقيقية (180/192/512px)، مثبّت سطح مكتب لويندوز بضغطة واحدة (`/install/windows.bat`)، وتوافق كامل مع Android WebAPK و iOS Safari Add to Home Screen.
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
