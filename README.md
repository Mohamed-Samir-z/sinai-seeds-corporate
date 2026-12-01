# سينا سيدز — الموقع التعريفي (Corporate Site)

الموقع التعريفي لشركة **سينا سيدز** (Sinai Seeds)، الوكيل الحصري في مصر للشركة الروسية لتهجين وإنتاج بذور الخضروات.

> تنبيه مهم: هذا المستودع للموقع **التعريفي** فقط. متجر البذور له مستودع ونشر منفصلان تمامًا
> (`sinai-seeds-store-concept`) — لا يتم لمسه من هنا نهائيًا.

## المعاينة المباشرة

- الرابط المنشور: https://sinai-seeds-corporate.mo2868417.workers.dev/

## فكرة التصميم (اتجاه «ج» — السينمائي الداكن)

- ثيم داكن (`#07130f`) مع تدرج ذهبي وبطاقات زجاجية (glass).
- خط **Readex Pro** من Google Fonts، واجهة عربية RTL بالكامل.
- هيرو بخلفية Parallax خفيفة وكلمة مميزة بلون ذهبي.
- خط زمني (Timeline) يترسم مع التمرير، وأرقام Count-up، وبطاقات تظهر بتتابع.
- زر ثابت أسفل الشاشة للتواصل، يختفي تلقائيًا عند الوصول للفوتر وفي صفحة التواصل.
- احترام `prefers-reduced-motion` (كل الحركات تتعطل لمن يفضل تقليل الحركة).

## التقنية

- صفحة واحدة (SPA) بجافاسكربت خالص بدون أي إطار عمل ولا خطوة بناء.
- توجيه بالهاش: `#/` الرئيسية، `#/about`، `#/products`، `#/product/:id`، `#/gallery`، `#/videos`، `#/ceo`، `#/contact`.
- الملفات:
  - `index.html` — الهيكل، الهيدر، الفوتر، نافذة عرض الصور (Lightbox).
  - `style.css` — كل التنسيقات (الثيم الداكن في آخر الملف مع الوسوم `-- dark theme --` و`-- polish --`).
  - `data.js` — بيانات الأصناف والأقسام والصور والفيديوهات (مصدرها الموقع الأصلي sinai-seeds.com).
  - `app.js` — الراوتر والقوالب والحركات.
  - `img/` — شعار الشركة وصور الأصناف والمعرض والفيديوهات (من موقع الشركة الأصلي).

## التشغيل محليًا

أي خادم ملفات ثابت يكفي، مثلاً:

```bash
python3 -m http.server 8080
# ثم افتح http://localhost:8080/
```

## النشر

- النشر على Cloudflare Workers (Static Assets) على الرابط أعلاه، بنسخ محتويات هذا المستودع كما هي.
- حسب قاعدة العمل المتفق عليها: أي تعديل يُدفع إلى هذا المستودع أولًا ثم يُنشر على نفس الرابط.

## ملاحظات المحتوى

- كل النصوص والصور وروابط الفيديو مأخوذة من موقع الشركة الأصلي، والموقع للعرض فقط:
  لا يوجد سلة شراء ولا طلبات؛ بيانات التواصل تظهر كمعلومات فقط.
- الهاتف: ‎+20 122 220 6513 — البريد: info@sinai-seeds.com

---

## Sinai Seeds — Corporate site (English)

Single-page Arabic RTL corporate site for Sinai Seeds, exclusive Egyptian agent of the Russian
vegetable-seed breeding company. Vanilla JS hash router, dark cinematic theme, Readex Pro,
no build step. Deployed as static assets on Cloudflare Workers. Display-only content from the
company's original site. The seed store lives in a separate repo/deployment and is never touched here.
