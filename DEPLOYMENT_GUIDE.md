# دليل النشر والتشغيل — Free AI Gateway v2.0 Enterprise (Multi-Tenant SaaS)

> **حقوق الملكية الفكرية:** جميع الحقوق محفوظة © 2026 **Yasser Abbas Haroon**.

منصة ذكاء اصطناعي موحّدة **متعددة المستخدمين وجاهزة للتوزيع على آلاف المستخدمين** تعمل بالكامل على **Cloudflare Workers + D1 + Workers AI + R2** بتكلفة تبدأ من **$0** وتدعم:
- **عزل كامل لكل مستخدم (`Multi-Tenant`)**: حسابات مستقلة (`PBKDF2-SHA256`) + جلسات **`HttpOnly; Secure` Cookies** (لا يُخزّن أي مفتاح في `localStorage`).
- **مفاتيح OpenAI شخصية لكل مستخدم (`fag_sk_...`)**: متوافقة مع `/v1/chat/completions` (بث حي `stream=true`)، `/v1/images/generations`، و`/v1/audio/speech`.
- **خزنة BYOK مشفّرة بـ `AES-256-GCM`**: يربط كل مستخدم مفاتيحه المجانية (Google / Groq / NVIDIA / OpenRouter / Kilo / Hugging Face) ليحصل على **26,000+ طلب/يوم لحسابه وحده** دون تحميلك أي تكلفة.
- **لوحة تحكم المدير العام (`Admin Dashboard`)**: إدارة المستخدمين، ضبط الحصص اليومية لكل مستخدم، تعليق/تفعيل الحسابات، ومراقبة الكاش والتوفير.
- **بث حي حقيقي حرفاً بحرف (`True Upstream SSE Streaming`)** + **تبديل تلقائي عند الضغط (`Failover`)** + **ذاكرة تخزين مؤقت ذكية (`Smart Cache`)**.
- **روابط وسائط موقّعة بـ `HMAC-SHA256`** + حفظ صور الرؤية (`Vision`) في R2 مع حظر `SVG` + تحليل الملفات النصية والكود وCSV وPDF.
- **تطبيق ويب تقدّمي (`PWA`)** قابل للتثبيت على Android وiPhone بأيقونة وهوية **Yasser Abbas Haroon**.

---

## 1. النشر السريع عبر لوحة Cloudflare Dashboard

1. **الـ Worker**: أنشئ Worker جديد → `Edit code` → الصق محتوى [`dist/worker.js`](dist/worker.js) بالكامل → **Deploy**.
2. **قاعدة البيانات D1**: أنشئ قاعدة بيانات باسم `free-ai-db` ← افتح `Console` ← الصق [`schema.sql`](schema.sql) ← **Execute** *(ملاحظة: الـ Worker يُنشئ الجداول تلقائياً أيضاً عند أول تشغيل)*.
3. **مخزن الوسائط R2**: أنشئ Bucket باسم `free-ai-media`.
4. **ربط الـ Bindings** (`Settings` → `Bindings`):
   - `DB` → D1 Database (`free-ai-db`)
   - `AI` → Workers AI
   - `MEDIA` → R2 Bucket (`free-ai-media`)
5. **إضافة الأسرار (`Settings` → `Variables and secrets` → نوع Secret)**:
   - `GATEWAY_KEY` *(مطلوب)*: مفتاح دخول المالك المدير (Admin).
   - `ENCRYPTION_KEY` *(موصى به للتوزيع الواسع)*: سلسلة عشوائية قوية (32+ حرفاً) لتشفير خزنة BYOK وتوقيع روابط الوسائط `HMAC`.
   - `GEMINI_KEY`، `GROQ_KEY`، `OPENROUTER_KEY`، `NVIDIA_KEY` *(ومفاتيح اختيارية: `KILO_KEY`، `HF_TOKEN`)*.
   - *(اختياري للأمان المتقدم)*: `ALLOWED_ORIGINS` (نطاق موقعك)، `TURNSTILE_SITE_KEY` + `TURNSTILE_SECRET_KEY` (حماية ضد البوتات)، `ALLOW_PUBLIC_SIGNUP` (`true` أو `false`).

---

## 2. الدخول الأول ولوحة المدير

- افتح رابط الـ Worker ← اختر تبويب **«دخول المالك»** ← أدخل `GATEWAY_KEY` ← ستدخل مباشرة كـ **Admin (Yasser Abbas Haroon)** وتظهر لك **لوحة المدير** في الشريط الجانبي.
- أي مستخدم جديد يفتح الرابط يمكنه إنشاء حسابه الخاص المعزول بالكامل من تبويب **«حساب جديد»**، وتوليد مفتاح `fag_sk_...` أو إضافة مفاتيحه المجانية في **«مفاتيحي و BYOK»**.
