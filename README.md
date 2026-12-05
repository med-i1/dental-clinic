# موقع عيادة أسنان

موقع عربي/إنجليزي (RTL و LTR) لعيادة أسنان، والهدف الأساسي منه طلبات الحجز.

**التقنيات:** Next.js 16 (App Router) و TypeScript و Tailwind CSS 4 و Lucide. التخزين على Supabase عن طريق REST من غير SDK، وهو اختياري.

> **قبل النشر:** كل بيانات العيادة لسه placeholders بين `[ ]`. لحد ما الاسم والتليفون والعنوان يتضافوا:
> - شريط "نسخة معاينة" بيظهر أعلى كل صفحة.
> - محركات البحث ممنوعة (`noindex` و `robots.txt` بيمنع كل حاجة).
> - الـ structured data مش بتتولد.
> - أزرار التليفون والواتساب والخريطة مش بتظهر. مكانها بيظهر نص placeholder واضح.

## التشغيل على جهازك

محتاج Node.js 20.9 أو أحدث.

```bash
npm install
cp .env.example .env.local   # وعدّل القيم
npm run dev                  # http://localhost:3000
```

| الأمر | وظيفته |
|---|---|
| `npm run build` ثم `npm start` | نسخة الإنتاج |
| `npm test` | اختبارات التحقق من البيانات والـ API |
| `npm run typecheck` | فحص TypeScript |
| `npm run lint` | ESLint |

لتجربة الحجز على جهازك من غير Supabase، اكتب `STORAGE_DRIVER=file` في `.env.local`. الطلبات هتتخزن في `.data/*.jsonl`، والمجلد ده متجاهَل في git. **ما تستخدمش الوضع ده في الإنتاج**: بيانات مرضى في ملف على السيرفر مش آمنة، وأغلب منصات الاستضافة بتمسح الملفات أصلًا.

## الصفحات

| المسار (ونظيره تحت `/en`) | المحتوى |
|---|---|
| `/ar` | الرئيسية: الهيرو وكارت الحجز السريع، وعن العيادة، والخدمات، وليه تختارنا، وخطوات أول زيارة، والأطباء، وقبل وبعد، والآراء، وفورم الحجز، والأسئلة الشائعة، والعنوان |
| `/ar/services` | كل الخدمات |
| `/ar/services/<slug>` | صفحة تفصيلية لكل خدمة: الوصف، ومين تناسبه، والمميزات، والاعتبارات، والخطوات، والأسئلة، وزرار حجز |
| `/ar/about` | القصة، والرسالة والرؤية، والفريق، والتجهيزات، والأجهزة، والاعتمادات |
| `/ar/contact` | فورم تواصل، وبيانات التواصل، والمواعيد، والخريطة |
| `/ar/appointment` | طلب حجز. `?service=<slug>&date=YYYY-MM-DD` بيملا الخدمة واليوم تلقائيًا |
| `/ar/privacy` | سياسة خصوصية **مبدئية**، لازم تتراجع قانونيًا |

`/` بيحوّل على العربي، إلا لو الزائر اختار الإنجليزي قبل كده (الاختيار بيتحفظ في cookie).

## إضافة بيانات العيادة الحقيقية

| اللي هتغيّره | الملف |
|---|---|
| الاسم، التليفون، الواتساب، الإيميل، العنوان، الخريطة، المواعيد، أيام الإجازة، السوشيال، رابط تقييمات Google، طرق الدفع، سنين الخبرة وعدد المرضى، سنة التأسيس، الاعتمادات | `src/config/clinic.ts` |
| الأطباء (الصور في `public/team/`) | `src/content/doctors.ts` |
| آراء المرضى وحالات قبل/بعد (الصور في `public/cases/`) | `src/content/social-proof.ts` |
| الصور | `src/content/media.ts` |
| الخدمات ومحتواها | `src/content/services.ts` (ولو ضفت خدمة، ضيف الـ slug في `src/content/service-slugs.ts`) |
| الأسئلة العامة | `src/content/faq.ts` |
| نصوص الواجهة، وقصة العيادة، والتجهيزات، والأجهزة | `src/i18n/ar.ts` و `src/i18n/en.ts` |

مثال:

```ts
name: { ar: "عيادة ...", en: "... Dental Clinic" },
phone: "+201XXXXXXXXX",
whatsapp: "+201XXXXXXXXX",
address: { ar: "...", en: "..." },
addressDetails: { street: "...", locality: "...", region: "...", postalCode: "", country: "EG" },
mapQuery: "اسم العيادة، الشارع، المدينة",
hours: [{ label: { ar: "السبت – الخميس", en: "Sat – Thu" },
          days: ["Saturday","Sunday","Monday","Tuesday","Wednesday","Thursday"],
          opens: "12:00", closes: "21:00" }],
closedWeekdays: [5], // الجمعة: الفورم هيرفض الأيام دي
stats: { yearsOfExperience: 12, patientsTreated: 8000 }, // بيظهر في الهيرو بس لو الرقمين حقيقيين
```

### قواعد المحتوى
- **ما تخترعش أي معلومة عن العيادة.** الحقول الفاضية بتتعرض كـ placeholder واضح ومش بتتملا بأرقام تقريبية.
- **آراء المرضى:** بس الآراء الحقيقية، وبموافقة المريض.
- **صور قبل/بعد:** بموافقة مكتوبة من المريض على النشر.
- **الصور الحالية** من Unsplash، وجنبها ملاحظة "صورة توضيحية". لما تحط صور العيادة الحقيقية خلّي `stock: false`.
- **الصياغة الطبية:** ما تكتبش وعود بنتائج مضمونة أو مدد أو أسعار ما اتأكدتش.

## ربط الحجوزات بـ Supabase

1. اعمل مشروع على [supabase.com](https://supabase.com).
2. افتح **SQL Editor** وشغّل `supabase/migrations/0001_forms.sql`. ده بيعمل جدولين: `appointment_requests` و `contact_messages`. الـ RLS بيكون شغّال ومن غير أي policies، فالمفتاح العام (anon) مش بيقدر يقرا ولا يكتب.
3. من **Project Settings → API** خد الـ URL والـ `service_role` key.
4. ضيف المتغيرات دي في الاستضافة (أو `.env.local`):

   ```
   STORAGE_DRIVER=supabase
   SUPABASE_URL=https://xxxx.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=...
   ```

   مفتاح `service_role` بيتقري بس في السيرفر، جوه `src/lib/storage.ts`. **أوعى تحطله بادئة `NEXT_PUBLIC_`**.
5. الطلبات هتظهر في **Table Editor**. عمود `status` فيه `new` و `contacted` و `confirmed` و `cancelled` و `no_show` عشان فريق العيادة يتابع.

**لو التخزين مش متظبط:** الـ API بيرجّع `503 not_configured`، والموقع بيقول للزائر صراحةً إن الطلب ما اتبعتش، وبيعرضله التليفون والواتساب لو موجودين. الموقع مش بيدّعي أبدًا إن الحجز اتسجّل وهو ما اتسجّلش.

### الحماية في الفورمات
- التحقق بيحصل مرتين: في المتصفح عشان الرد يبقى فوري، وفي السيرفر وهو اللي بيتعتمد عليه. الاتنين بيستخدموا نفس الكود (`src/lib/validation.ts`).
- تنظيف النصوص: بيشيل الـ control characters و `< >` وبيحدد أطوال الحقول.
- الموبايل بيتوحّد على صيغة `+20...`، وبيقبل الأرقام العربية (٠١٠...).
- التاريخ لازم يكون بين النهارده و 90 يوم قدام، بتوقيت القاهرة، ومش في يوم إجازة.
- الطلب لازم يكون من نفس الدومين (فحص `Origin`).
- حقل honeypot مخفي، ولازم يعدّي وقت أدنى بين ظهور الفورم والإرسال.
- حد أقصى 5 طلبات كل 10 دقايق لكل IP. ده بيتحفظ في الذاكرة لكل instance، فلو هتشغّل أكتر من instance استخدم Upstash Redis.
- **حماية أقوى (اختياري):** ضيف [Cloudflare Turnstile](https://developers.cloudflare.com/turnstile/). اعرض الـ widget في `form-kit.tsx` واتحقق من الـ token في `src/lib/guard.ts`.
- **تنبيه بالحجوزات الجديدة (اختياري):** اعمل Database Webhook في Supabase يبعت إيميل أو رسالة لفريق العيادة.

## تتبع التحويلات

الأحداث دي بتتبعت لـ `window.dataLayer`، ولـ `gtag` لو موجود:

| الحدث | إمتى |
|---|---|
| `appointment_submit` | طلب حجز اتحفظ بنجاح |
| `contact_submit` | رسالة تواصل اتحفظت |
| `whatsapp_click` | ضغطة على أي رابط واتساب (مع `placement`) |
| `phone_click` | ضغطة على أي رابط تليفون (مع `placement`) |
| `booking_start` | ضغطة على زرار حجز أو كارت الحجز السريع |

اكتب `NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX` وGoogle Tag Manager هيتحمّل لوحده. لو عايز تتبع أي عنصر جديد، ضيفله `data-track="<event>"`.

## SEO

- عنوان ووصف لكل صفحة، و canonical، و `hreflang` للغتين و `x-default`، و Open Graph و Twitter card.
- صورة Open Graph متولدة (`/ar/opengraph-image`).
- `sitemap.xml` فيه كل الصفحات بالغتين.
- `robots.txt` بيمنع الفهرسة لحد ما البيانات تكتمل.
- Structured data:
  - `Dentist` + `MedicalClinic` من بيانات `clinic.ts` بس.
  - `FAQPage` في الرئيسية وصفحات الخدمات.
  - `MedicalWebPage` لكل خدمة.
- الصور بـ `next/image` (AVIF/WebP و lazy loading)، والصفحات كلها static ما عدا الـ API.

## النشر

### Vercel (الأسهل)
1. ارفع المشروع على GitHub واعمل import في Vercel.
2. ضيف المتغيرات: `NEXT_PUBLIC_SITE_URL` و `STORAGE_DRIVER=supabase` و `SUPABASE_URL` و `SUPABASE_SERVICE_ROLE_KEY`، و `NEXT_PUBLIC_GTM_ID` لو هتستخدمه.
3. Deploy، وبعدها اربط الدومين.

### أي سيرفر Node
```bash
npm ci
npm run build
NODE_ENV=production npm start -- -p 3000
```
وحط قدامه reverse proxy بـ HTTPS (زي Nginx أو Caddy). لازم يعدّي هيدر `Host`، أو `X-Forwarded-Host`، عشان فحص الـ Origin يشتغل.

### قائمة مراجعة قبل الإطلاق
- [ ] بيانات العيادة كاملة في `clinic.ts`، وشريط "نسخة معاينة" اختفى.
- [ ] الأطباء ببياناتهم وصورهم الحقيقية.
- [ ] الصور المخزنة اتبدلت أو اتقبلت كصور توضيحية.
- [ ] Supabase متربط، وحجز تجريبي وصل الجدول.
- [ ] سياسة الخصوصية اتراجعت قانونيًا.
- [ ] `NEXT_PUBLIC_SITE_URL` هو الدومين النهائي.
- [ ] الخريطة بتفتح على مكان العيادة الصح.
