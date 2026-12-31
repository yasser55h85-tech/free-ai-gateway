# العرض التقديمي الشامل ودليل الاستخدام — Free AI Gateway v2.0 Enterprise

> **تطوير وملكية فكرية:** `© 2026 Yasser Abbas Haroon — جميع الحقوق محفوظة`  
> **الإصدار:** `v2.0.0 Enterprise Multi-Tenant SaaS` · **البنية:** `Cloudflare Workers + D1 + R2 + Workers AI`

---

## 1. نظرة تنفيذية على المنصة (Executive Overview)

منصة **Free AI Gateway v2.0** هي بوابة ذكاء اصطناعي موحّدة (Unified AI Gateway) واستوديو عربي متكامل من اليمين إلى اليسار (RTL)، صُمّمت لتعمل على الحافة العالمية لـ **Cloudflare Workers** بتكلفة تشغيلية **\$0** للطبقة المجانية، مع دمج **6 مزوّدين عالميين** وتوفير **13 نموذجاً نصياً** بالإضافة إلى توليد الصور (**FLUX.1-schnell**)، الفيديو (**LTX-Video**)، والتعليق الصوتي العربي (**Gemini TTS**).

![البنية المعمارية الشاملة لمنصة Free AI Gateway v2.0 — Yasser Abbas Haroon](images/gateway_architecture.jpg)

> [!IMPORTANT]
> **الفرق الجوهري عن النموذج الأساسي:** تم تطوير المنصة لتنتقل من مجرد أداة فردية إلى **نظام مؤسسي متعدد المستخدمين (Multi-Tenant SaaS)** يتحمّل آلاف المستخدمين بعزل تام للبيانات، خزنة مفاتيح مشفّرة **AES-256-GCM (BYOK)**، بثّ حيّ حرفياً بالتوكن (**SSE Streaming**)، وحماية أمنية شاملة مع تثبيت مباشر على **Windows و Android و iPhone**.

---

## 2. المعمارية الهندسية وتدفق البيانات (System Architecture)

```mermaid
flowchart TD
    U["المستخدمون وتطبيقات API (Windows / Android / iPhone / Python / Cursor)"] --> CF["Cloudflare Edge Worker (Free AI Gateway v2.0)"]
    CF --> SEC["طبقة الأمان: PBKDF2-SHA256 + HttpOnly Cookie + Turnstile + RPM Guard"]
    SEC --> CACHE{"ذاكرة Smart Cache (D1)"}
    CACHE -->|مطابقة فورية| RESP["إجابة فورية دون استهلاك الحصة"]
    CACHE -->|طلب جديد| CLS["المصنّف الذكي ثنائي اللغة (Chat / Code / Document / Vision / Image / Video)"]
    CLS --> BYOK["فك تشفير خزنة BYOK (AES-256-GCM) إن وُجدت"]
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

## 3. المميزات والخصائص الجوهرية (Key Features & Capabilities)

| المحور | الميزة التقنية | الفائدة العملية للمستخدمين |
|---|---|---|
| **التوجيه الذكي والتبديل التلقائي** | تصنيف تلقائي للنصوص والبرمجة والمستندات والوسائط + Circuit Breaker ذكي | استمرارية 99.9%؛ إذا امتلأ مزوّد يتحول فوراً للمزوّد التالي خلال أجزاء من الثانية |
| **بثّ مباشر حقيقي (Live SSE)** | بثّ التوكنات لحظياً في واجهة الاستوديو وفي نقطة `/v1/chat/completions` | سرعة استجابة فورية مطابقة لتجربة ChatGPT و Claude |
| **تعدد المستخدمين والعزل التام** | حسابات مستقلة معزولة بـ `user_id` عبر 12 جدول D1 + لوحة المدير العام | أمان كامل لتوزيع التطبيق على آلاف المستخدمين دون تداخل المشاريع |
| **خزنة BYOK المشفّرة** | تشفير مفاتيح المستخدمين الشخصية بخوارزمية `AES-256-GCM` | يتجاوز المستخدم حدود المنصة اليومية باستخدام مفاتيحه الخاصة بأمان مطلق |
| **توافق OpenAI الكامل** | إصدار مفاتيح شخصية `fag_sk_*` لنقاط `/v1/chat/completions` و `/v1/models` | ربط مباشر مع Python SDK و VS Code و Cursor و n8n وتطبيقاتك الخاصة |
| **الاستوديو الإبداعي والوسائط** | صور `FLUX.1-schnell` + طبقة نص عربي واضحة (Canvas) + فيديو `LTX-Video` + تعليق صوتي `Gemini TTS` | إنتاج تصاميم عربية دقيقة وفيديوهات ناطقة مع دمج صوتي مباشر `WebM` |
| **المعاينة الحية وتصدير PDF** | درج جانبي معزول (`sandbox`) لتشغيل HTML/CSS/JS وتصدير السير الذاتية بصيغة PDF A4 | بناء تطبيقات ويب وسير ذاتية احترافية ومعاينتها وطباعتها فوراً |
| **الرؤية الحاسوبية والملفات** | تحليل الصور (`Vision` مع حظر SVG) وقراءة ملفات الكود والـ CSV والنصوص و PDF | تحليل لقطات الشاشة والبيانات البرمجية في نفس المحادثة |

---

## 4. آلية البث المباشر والتبديل التلقائي (Auto-Failover & SSE Sequence)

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
            GW->>P2: تبديل صامت وتلقائي للمزوّد التالي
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

## 5. مخطط قاعدة البيانات متعددة المستخدمين (D1 Multi-Tenant Schema)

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

## 6. التثبيت على جميع الأنظمة (Windows · Android · iPhone)

![استعراض تثبيت Free AI Gateway على Windows و Android و iPhone — Yasser Abbas Haroon](images/cross_platform_showcase.jpg)

```mermaid
flowchart LR
    URL["فتح رابط المنصة المنشور على Cloudflare Workers"] --> BTN["الضغط على زر: تثبيت 📲"]
    BTN --> WIN["🖥️ Windows 10/11: تحميل مثبّت windows.bat أو زر التثبيت في Edge/Chrome"]
    BTN --> AND["🤖 Android: زر التثبيت الفوري WebAPK أو القائمة ⋮ ثم تثبيت التطبيق"]
    BTN --> IOS["🍎 iPhone / iPad: متصفح Safari ثم زر المشاركة ⬆️ ثم إضافة إلى الشاشة الرئيسية"]
    WIN --> DONE["تطبيق مستقل بملء الشاشة + أيقونة PNG عالية الدقة + اختصارات سريعة"]
    AND --> DONE
    IOS --> DONE
```

### خطوات التثبيت التفصيلية لكل نظام:

1. **نظام Windows 10 / 11 (كمبيوتر ومكتبي):**
   - **الطريقة الأولى (مثبّت بضغطة واحدة):** من نافذة **`تثبيت 📲`** داخل التطبيق اضغط **«تحميل مثبّت سطح المكتب لويندوز (.bat)»** (المسار `/install/windows.bat`). عند تشغيله يُنشئ تلقائياً أيقونة على **سطح المكتب** وفي **قائمة ابدأ (Start Menu)** ويفتح المنصة كبرنامج ويندوز مستقل تماماً (`--app`) بدون شريط متصفح.
   - **الطريقة الثانية (PWA Native):** اضغط أيقونة التثبيت `(⊕)` في شريط عنوان **Microsoft Edge** أو **Google Chrome**.
2. **نظام Android (الهواتف والأجهزة اللوحية):**
   - افتح رابط المنصة في **Google Chrome** أو **Samsung Internet**.
   - اضغط زر **«تثبيت فوري كتطبيق Android»** داخل نافذة التثبيت، أو من قائمة المتصفح `(⋮)` اختر **«تثبيت التطبيق»**.
   - يُثبّت التطبيق كـ **WebAPK** بأيقونة `PNG 512×512` مع اختصارات الضغط المطوّل (محادثة جديدة / صورة FLUX / سيرة ذاتية PDF).
3. **نظام iPhone / iPad (iOS / iPadOS):**
   - افتح رابط المنصة عبر متصفح **Safari**.
   - اضغط زر **المشاركة (`⬆️ Share`)** في الشريط السفلي.
   - اختر **«إضافة إلى الشاشة الرئيسية» (`Add to Home Screen`)** ثم اضغط **«إضافة»**.
   - مهيّأ بالكامل بأيقونة `apple-touch-icon.png` بدقة `180×180` ووضع شاشة كاملة أصلي (`black-translucent`).

---

## 7. دليل الاستخدام السريع للمستخدمين (Step-by-Step User Guide)

1. **تسجيل الدخول أو إنشاء حساب:** افتح التطبيق واختر **`حساب جديد`** لإنشاء حسابك المعزول (أو **`دخول المالك`** للإدارة عبر `GATEWAY_KEY`).
2. **اختيار وضع المهمة (Task Chips):**
   - **`✨ ذكي تلقائي`:** يختار أسرع وأقوى نموذج متاح ويبثّ الإجابة لحظة بلحظة.
   - **`💻 برمجة وتطبيقات`:** يولّد تطبيقات وصفحات تفاعلية ويفتحها تلقائياً في **درج المعاينة الحية (Live Preview)**.
   - **`📄 سيرة ذاتية / PDF`:** يصمّم مستندات وسير ذاتية عربية جاهزة للتصدير بصيغة **PDF A4** بضغطة زر.
   - **`🎨 صورة FLUX`:** يولّد صور عالية الدقة مع أداة **إضافة نص عربي نقي** فوق الصورة بدقة كاملة عبر Canvas.
   - **`🎬 فيديو + تعليق صوتي`:** ينتج فيديو سينمائي مع تعليق صوتي عربي وإمكانية دمجهما وتنزيلهما كفيديو واحد (`WebM`).
3. **إرفاق الصور والملفات:** استخدم زر 🖼️ لتحليل الصور (Vision) أو 📎 لقراءة وتحليل ملفات الكود والبيانات (`CSV / JSON / PY / JS / MD / PDF`)، أو 🎙️ للإملاء الصوتي العربي المباشر.
4. **مفاتيحي وخزنة BYOK:** افتح **`مفاتيحي و BYOK`** لإصدار مفتاح OpenAI شخصي (`fag_sk_*`) لربطه مع تطبيقاتك، أو حفظ مفاتيحك الخاصة (Google / Groq / NVIDIA / OpenRouter) مشفّرة بـ `AES-256-GCM` لحصة غير محدودة.
5. **لوحة المدير العام (للمالك فقط):** من زر **`المدير`** يمكنك مراقبة جميع المستخدمين، تعديل الحصص اليومية لكل مستخدم، إيقاف أو تفعيل الحسابات، ومتابعة إحصائيات الكاش وزمن الاستجابة.

---

## 8. تقرير التدقيق الأمني والهندسي النهائي (Final Audit Scorecard)

| معيار التدقيق | الحالة | التفصيل التقني المعتمد |
|---|---|---|
| **تخزين الجلسات والأسرار** | ✅ ممتاز (100%) | كوكيز `HttpOnly; Secure; SameSite=Lax` — **صفر** أسرار في `localStorage` |
| **تشفير كلمات المرور و BYOK** | ✅ ممتاز (100%) | `PBKDF2-SHA256` (100,000 دورة) + تشفير `AES-256-GCM` للمفاتيح |
| **عزل المستأجرين (Multi-Tenancy)** | ✅ ممتاز (100%) | فلترة `user_id` إلزامية على كل استعلام قراءة/تعديل/حذف/تصدير |
| **أمان الوسائط و XSS** | ✅ ممتاز (100%) | روابط R2 موقّعة بـ `HMAC-SHA256` (مؤقتة)، حظر `SVG`، سياسة `CSP` صارمة |
| **الحماية من البوتات والتخمين** | ✅ ممتاز (100%) | قفل تلقائي `429` بعد 10 محاولات فاشلة + `Cloudflare Turnstile` مشروط |
| **التوافق عبر الأنظمة** | ✅ ممتاز (100%) | أيقونات `PNG` حقيقية (180/192/512) + مثبّت Windows `.bat` + PWA Android/iOS |
| **الاختبارات الآلية** | ✅ 8 / 8 ناجح | حزمة اختبارات شاملة (`742ms`) تغطي الأمان، البث، العزل، الكاش، والمثبّتات |
| **حقوق الملكية الفكرية** | ✅ 100% مغطاة | جميع الملفات المصدرية والواجهات والـ API والمستندات باسم **Yasser Abbas Haroon** |

---

## 9. مقترحات الهوية البصرية وتصميم الواجهة (UI Theme Proposals)

تم إعداد 4 تصورات بصرية احترافية متكاملة (خالية من التشتيت والأنماط المستهلكة) لتختار منها التصميم الذي تريده للتنفيذ النهائي:

![مقارنة 4 تصورات بصرية لواجهة Free AI Gateway — Yasser Abbas Haroon](images/ui_theme_concepts.jpg)

1. **Obsidian & Copper (سبج ونحاس تنفيذي) — *الموصى به*:** خلفية فحمية زرقاء داكنة (`#080d16`) مع لمسات نحاسية دافئة (`#e67e22`) تمنح فخامة وراحة بصرية عالية لساعات العمل الطويلة.
2. **Royal Navy & Gold (كحلي ملكي وذهبي شامبين):** عمق ليلي فخم (`#071226`) مع تفاصيل ذهبية هادئة (`#d4a84f`) بطابع مؤسسي رفيع.
3. **Emerald Precision (زمردي علمي دقيق):** خلفية داكنة محايدة (`#0a1412`) مع أخضر زمردي (`#10b981`) مثالي للمبرمجين والبيانات والتحليلات الهندسية.
4. **Porcelain Academic Light (بورسلين نهاري أنيق + تبديل ليلي/نهاري):** واجهة نهارية دافئة مريحة للعين (`#f8f7f4`) مع زر تبديل فوري بين الوضعين النهاري والليلي.

---

> **© 2026 Yasser Abbas Haroon — جميع الحقوق محفوظة.**
