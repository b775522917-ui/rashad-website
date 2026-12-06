# موقع رشاد بكيل

موقع شخصي احترافي مبني بـ **Next.js 16 + React 19 + TypeScript**، مع **Framer Motion** للحركات و**Embla Carousel** للسلايدرات.

## التشغيل محليًا
```bash
npm install
npm run dev      # http://localhost:3000
```

## البناء والنشر
```bash
npm run build    # ينتج موقعًا ثابتًا في مجلد out/
```
- **Vercel** (الأسهل): ارفع المشروع إلى GitHub ثم استورده في vercel.com، وسيُنشر تلقائيًا.
- **Netlify** أو أي استضافة عادية: ارفع محتويات مجلد `out/` بعد البناء.

## الصفحات
`/` الرئيسية · `/about` من أنا · `/services` الخدمات · `/services/web|design|marketing` تفاصيل كل تخصص · `/packages` الباقات · `/work` الأعمال · `/work/[id]` صفحة كل مشروع · `/contact` تواصل

## نسخة معاينة تعمل من أي مسار
```bash
NEXT_PUBLIC_PREVIEW=1 PREVIEW=1 npx next build && python3 scripts/make-preview.py out preview
```

## أين أعدّل المحتوى؟
- `lib/data.ts`: كل النصوص، الخدمات، الباقات والأسعار، الأعمال، الأسئلة، وبيانات التواصل.
- `lib/mockups.ts`: صور واجهات الأنظمة المرسومة (SVG). استبدلها بلقطات حقيقية عند توفرها.
- `app/globals.css`: الألوان والتنسيق (هوية Olive Elegance في أول السطر).
- `components/`: أقسام الموقع (Hero, Nav, Sections).
