# العرض التقديمي ودليل التشغيل: Free AI Gateway v2.0

> **حقوق الملكية الفكرية:** `© 2026 Yasser Abbas Haroon — جميع الحقوق محفوظة`  
> **الإصدار:** `v2.0.0` (متعدد المستخدمين) · **البنية:** `Cloudflare Workers + D1 + R2 + Workers AI`  
> **الهوية البصرية:** `Emerald Precision` (مع تبديل فوري بين الوضع الليلي والنهاري)

---

## 1. ملخّص المشروع والغرض منه

**Free AI Gateway v2.0** هو نظام بوابة ذكاء اصطناعي موحّدة واستوديو عربي متكامل (RTL) يعمل مباشرةً على شبكة **Cloudflare Workers** بتكلفة تشغيلية تبدأ من **\$0**. يجمع التطبيق **6 مزوّدين عالميين** و**13 نموذجاً نصياً** في واجهة واحدة، إلى جانب توليد الصور (**FLUX.1-schnell**)، الفيديو (**LTX-Video**)، والتعليق الصوتي العربي (**Gemini TTS**).

![البنية المعمارية لنظام Free AI Gateway v2.0 — Yasser Abbas Haroon](images/gateway_architecture.jpg)

> [!IMPORTANT]
> تم بناء الإصدار الثاني ليكون جاهزاً لاستضافة آلاف المستخدمين بعزل كامل لكل حساب، وخزنة مفاتيح شخصية مشفّرة بـ **AES-256-GCM (BYOK)**، وبث مباشر للنصوص عبر **SSE**، وإمكانية التثبيت كتطبيق مستقل على **Windows و Android و iPhone**.

---

## 2. المعمارية وتدفق الطلبات

```mermaid
flowchart TD
    U["المستخدمون وتطبيقات API (Windows / Android / iPhone / Python / Cursor)"] --> CF["Cloudflare Edge Worker (Free AI Gateway v2.0)"]
    CF --> SEC["طبقة الحماية: PBKDF2-SHA256 + HttpOnly Cookie + Turnstile + RPM Guard"]
    SEC --> CACHE{"ذاكرة Smart Cache (D1)"}
    CACHE -->|نتيجة مخبأة| RESP["إجابة فورية دون استهلاك الحصة"]
    CACHE -->|طلب جديد| CLS["المصنّف ثنائي اللغة (Chat / Code / Document / Vision / Image / Video)"]
    CLS --> BYOK["استخدام مفاتيح BYOK المشفّرة (AES-256-GCM) إن وُجدت"]
    BYOK --> ROUTER["موجّه التبديل التلقائي (Auto-Failover Router)"]
    ROUTER --> P1["Google AI Studio (Gemma 4 31B / Gemini 2.5)"]
    ROUTER --> P2["Groq LPU (GPT-OSS 120B / Llama 3.3 70B)"]
    ROUTER --> P3["NVIDIA NIM (Nemotron 550B / Qwen Coder 32B)"]
    ROUTER --> P4["OpenRouter Free Pool"]
    ROUTER --> P5["Cloudflare Workers AI (Llama / Qwen / FLUX.1)"]
    ROUTER --> P6["Hugging Face Space (Lightricks LTX-Video + Gemini TTS)"]
    ROUTER --> D1[("Cloudflare D1 (12 جدولاً معزولاً)")]
    ROUTER --> R2[("Cloudflare R2 (روابط HMAC-SHA256 موقّعة + 206 Range)")]
```

---

## 3. المميزات العملية للمستخدمين والمطورين

| المحور | البنية التقنية | الفائدة المباشرة |
|---|---|---|
| **التوجيه والتبديل التلقائي** | تصنيف تلقائي لنوع الطلب + آلية تهدئة (Circuit Breaker) لكل نموذج | عند امتلاء حصة أي مزوّد ينتقل الطلب تلقائياً للمزوّد التالي دون انقطاع |
| **البث الحي (Live SSE)** | بث التوكنات لحظياً داخل الاستوديو وفي نقطة `/v1/chat/completions` | عرض النص أثناء توليده مباشرةً دون انتظار اكتمال الرد |
| **تعدد المستخدمين والعزل** | حسابات مستقلة معزولة بـ `user_id` عبر 12 جدول D1 + لوحة إدارة | أمان كامل لكل مستخدم على مشاريعه ومحادثاته وحصته اليومية |
| **خزنة BYOK المشفّرة** | تشفير مفاتيح المزوّدين الشخصية بخوارزمية `AES-256-GCM` | استخدام الحصص المجانية الخاصة بكل مستخدم دون تحميل صاحب المنصة أي كلفة |
| **توافق OpenAI API** | إصدار مفاتيح شخصية `fag_sk_*` لنقاط `/v1/chat/completions` و `/v1/models` | ربط مباشر مع Python SDK و VS Code و Cursor و n8n |
| **أدوات الوسائط والتصميم** | صور `FLUX.1-schnell` + طبقة نص عربي عبر Canvas + فيديو `LTX-Video` + صوت `Gemini TTS` | كتابة عربية سليمة فوق الصور ودمج الفيديو مع التعليق الصوتي في ملف `WebM` |
| **المعاينة الحية وتصدير PDF** | لوحة جانبية معزولة (`sandbox`) لمعاينة HTML/CSS/JS وتصدير A4 PDF | بناء صفحات وسير ذاتية عربية ومعاينتها وطباعتها فوراً |
| **الرؤية وتحليل الملفات** | تحليل الصور (`Vision` مع حظر SVG) وقراءة ملفات الكود و CSV و PDF | فحص لقطات الشاشة والبيانات البرمجية في نفس المحادثة |

---

## 4. تسلسل البث المباشر والتبديل التلقائي

```mermaid
sequenceDiagram
    actor User as المستخدم (Web / API)
    participant GW as Free AI Gateway (Worker)
    participant D1 as Cloudflare D1
    participant P1 as المزوّد الأساسي (Groq / Google)
    participant P2 as المزوّد الاحتياطي (NVIDIA / CF AI)

    User->>GW: إرسال رسالة (HttpOnly Cookie أو fag_sk_*)
    GW->>D1: التحقق من الحصة اليومية + فحص Smart Cache
    alt توجد إجابة في Smart Cache
        D1-->>GW: استرجاع الإجابة المخبأة
        GW-->>User: بث فوري (cache_hit = true)
    else طلب جديد
        GW->>P1: بث SSE مباشر (stream: true)
        alt خطأ 429 أو نفاد الحصة
            P1-->>GW: HTTP 429 Rate Limit
            GW->>D1: تسجيل Cooldown للمزوّد الأول
            GW->>P2: تحويل تلقائي للمزوّد التالي
            P2-->>GW: بث التوكنات الحيّة
            GW-->>User: event: token (لحظة بلحظة)
        else نجاح مباشر
            P1-->>GW: بث التوكنات الحيّة
            GW-->>User: event: token (لحظة بلحظة)
        end
        GW->>D1: حفظ الرسالة وتحديث العدادات والتحليلات
    end
```

---

## 5. مخطط قاعدة البيانات (Cloudflare D1)

```mermaid
erDiagram
    USERS ||--o{ SESSIONS : "يمتلك"
    USERS ||--o{ USER_API_KEYS : "يُصدر"
    USERS ||--o{ USER_PROVIDER_KEYS : "يخزّن BYOK مشفّر"
    USERS ||--o{ USER_USAGE : "يُحاسب يومياً"
    USERS ||--o{ PROJECTS : "يدير مشاريع معزولة"
    PROJECTS ||--o{ MESSAGES : "يحتوي رسائل"

    USERS {
        string id PK
        string email UK
        string password_hash
        string role
        string status
        int daily_text_limit
        int daily_media_limit
    }
    PROJECTS {
        string id PK
        string user_id FK
        string title
        string system_prompt
    }
    MESSAGES {
        string id PK
        string project_id FK
        string role
        string content
        string model
        string media_meta
    }
    USER_PROVIDER_KEYS {
        string user_id FK
        string provider
        string encrypted_key
    }
```

---

## 6. التثبيت على Windows و Android و iPhone

![استعراض تثبيت Free AI Gateway على Windows و Android و iPhone — Yasser Abbas Haroon](images/cross_platform_showcase.jpg)

```mermaid
flowchart LR
    URL["فتح رابط المنصة على Cloudflare Workers"] --> BTN["الضغط على زر: تثبيت 📲"]
    BTN --> WIN["Windows 10/11: تحميل مثبّت windows.bat أو التثبيت من Edge/Chrome"]
    BTN --> AND["Android: زر التثبيت الفوري WebAPK أو القائمة ⋮ ثم تثبيت التطبيق"]
    BTN --> IOS["iPhone / iPad: متصفح Safari ثم زر المشاركة ثم إضافة إلى الشاشة الرئيسية"]
    WIN --> DONE["تطبيق مستقل بملء الشاشة + أيقونة PNG + اختصارات سريعة"]
    AND --> DONE
    IOS --> DONE
```

### خطوات التثبيت حسب الجهاز

1. **Windows 10 / 11:**
   - افتح نافذة **`تثبيت 📲`** داخل المنصة وحمّل ملف **`Install-FreeAI-Gateway-Windows.bat`** (من المسار `/install/windows.bat`). تشغيل الملف ينشئ اختصاراً على **سطح المكتب** وفي **قائمة ابدأ** ويفتح التطبيق بنافذة مستقلة (`--app`) بدون شريط متصفح.
   - أو اضغط أيقونة التثبيت `(⊕)` في شريط عنوان **Edge** أو **Chrome**.
2. **Android:**
   - افتح الرابط عبر **Google Chrome** أو **Samsung Internet**.
   - اضغط زر **«تثبيت فوري كتطبيق Android»** أو من قائمة المتصفح `(⋮)` اختر **«تثبيت التطبيق»** لتثبيته كـ WebAPK بأيقونة `PNG 512×512`.
3. **iPhone / iPad:**
   - افتح الرابط في متصفح **Safari**.
   - اضغط زر **المشاركة (`Share`)** في الأسفل ← **«إضافة إلى الشاشة الرئيسية»** ← **«إضافة»**.
   - التطبيق مزوّد بأيقونة `apple-touch-icon.png` بدقة `180×180` ووضع ملء الشاشة الأصلي (`black-translucent`).

---

## 7. خطوات الاستخدام العملي

1. **إنشاء الحساب أو الدخول:** استخدم تبويب **`حساب جديد`** للتسجيل كـ مستخدم عادي، أو تبويب **`دخول المالك`** باستخدام `GATEWAY_KEY` للدخول بصلاحيات المدير.
2. **التبديل بين الوضع الليلي والنهاري:** اضغط زر **`☀️ / 🌙`** في الأعلى للتنقل بين مظهر **Emerald Precision Dark** والمظهر النهاري مع حفظ التفضيل تلقائياً.
3. **اختيار نوع المهمة:**
   - **`ذكي تلقائي`:** يختار النموذج الأنسب ويبث الرد مباشرةً.
   - **`برمجة وتطبيقات`:** يولّد الأكواد ويفتح معاينة فورية في اللوحة الجانبية.
   - **`سيرة ذاتية / PDF`:** يصمم مستندات عربية جاهزة للطباعة أو الحفظ بصيغة PDF A4.
   - **`صورة FLUX`:** يولّد الصورة مع أداة إضافة نص عربي دقيق فوقها عبر Canvas.
   - **`فيديو + تعليق صوتي`:** ينشئ فيديو مع تعليق صوتي عربي وخيار دمجهما في ملف واحد (`WebM`).
4. **إرفاق الصور والملفات:** ارفع صوراً للتحليل البصري (Vision)، أو ملفات نصية وبرمجية (`CSV / JSON / PY / JS / MD / PDF`)، أو استخدم الإملاء الصوتي بالمايكروفون.
5. **مفاتيحي وخزنة BYOK:** أنشئ مفتاح API شخصياً (`fag_sk_*`) لربط برامجك، أو أضف مفاتيح المزوّدين الخاصة بك مشفّرةً بـ `AES-256-GCM`.

---

## 8. نتائج التدقيق الأمني والتقني

| البند | الحالة | التفاصيل |
|---|---|---|
| **تخزين الجلسات** | ناجح | كوكيز `HttpOnly; Secure; SameSite=Lax` بدون أي أسرار في `localStorage` |
| **تشفير كلمات المرور و BYOK** | ناجح | `PBKDF2-SHA256` (100,000 دورة) + تشفير `AES-256-GCM` |
| **عزل المستخدمين** | ناجح | شرط `user_id` إلزامي على كل استعلام قراءة وتعديل وحذف وتصدير في D1 |
| **حماية الوسائط و XSS** | ناجح | روابط R2 موقّعة بـ `HMAC-SHA256`، حظر ملفات `SVG`، وسياسة `CSP` صارمة |
| **حماية الدخول** | ناجح | قفل مؤقت `429` بعد 10 محاولات فاشلة + دعم `Cloudflare Turnstile` |
| **التثبيت متعدد الأنظمة** | ناجح | أيقونات `PNG` (180/192/512) + مثبّت Windows `.bat` + Android/iOS PWA |
| **الاختبارات الآلية** | 8 / 8 | تغطي الأمان، العزل، البث، الكاش، الـ API، والمثبّتات بنجاح كامل |
| **حقوق الملكية** | 100% | موثّقة في كل ملف ومستند وواجهة باسم **Yasser Abbas Haroon** |

---

> **© 2026 Yasser Abbas Haroon — جميع الحقوق محفوظة.**
