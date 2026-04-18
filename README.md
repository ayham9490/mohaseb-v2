# المحاسب البسيط (Simple Accountant)

تطبيق محاسبة بسيط بواجهة عربية (RTL) مبني كـ SPA يعمل على Cloudflare Pages + Hono، ويدعم التخزين المحلي (localStorage) ومزامنة Telegram Cloud.

## الميزات المنفّذة

- تسجيل دخول / تسجيل حساب جديد (تخزين محلي لكل مستخدم + Hash SHA-256 لكلمة المرور).
- لوحة تحكم (Dashboard) مع:
  - عدد الحسابات + الرصيد الصافي.
  - **بطاقات أرصدة العملات (USD / EUR / TRY / SYP)** — الرصيد = دائن - مدين لكل عملة.
  - آخر المعاملات (5).
- إدارة الحسابات: إضافة / حذف + عرض الرصيد لكل حساب.
- إضافة معاملات (لنا / لهم) بأربع عملات: USD, EUR, TRY, SYP.
- كشف حساب لكل عميل مع تصدير PDF (html2pdf).
- اسم شركة قابل للتعديل.
- تكامل Telegram WebApp + مزامنة CloudStorage.

## التعديلات الأخيرة (آخر تحديث)

1. **استبدال بطاقات "المستحقات (لنا) / المدفوعات (لهم)"** ببطاقات أرصدة العملات لكل من USD, EUR, TRY, SYP (في الرئيسية وصفحة الحسابات).
2. **قائمة نوع الحساب**: زبون، مندوب، شركة، مورد فقط (تم حذف "أخرى").
3. **خط اسم التطبيق**: تم تغييره إلى **Amiri** (خط عربي تقليدي واضح).
4. **زر "+" الأخضر في منتصف شريط التبويبات السفلي** (FAB): يفتح صفحة المعاملات مباشرة.
5. **استبدال جميع أيقونات Lucide بأيقونات Material Symbols Rounded** الحديثة (أكثر نعومة واحترافية).

## URI / المسارات

- `GET /` → يُعيد التوجيه إلى `/static/app`
- `GET /static/app` → الصفحة الرئيسية (SPA كاملة)
- `GET /static/app.html` → نفس الصفحة مباشرة
- `GET /api/health` → فحص صحة الخدمة

## ما لم يُنفَّذ بعد

- مزامنة سحابية متقدمة (خارج Telegram) عبر D1/KV.
- تعدد العملات في كشف PDF مع سعر صرف.
- دعم الصور / المرفقات للمعاملات.
- تقارير رسومية (Charts).

## الخطوات المقترحة التالية

- إضافة Cloudflare D1 لتخزين البيانات بشكل دائم بين الأجهزة.
- إضافة صفحة إعدادات (لإضافة/حذف العملات المدعومة).
- رسم بيانات (Chart.js) للرصيد عبر الزمن.
- دعم PWA (Service Worker + offline mode).

## نموذج البيانات (localStorage)

- **Users**: `{ [username]: { username, passwordHash, createdAt } }`
- **Session**: `{ username, loggedAt }`
- **Data** (لكل مستخدم): مصفوفة من `account` و `transaction`:
  - `account`: `{ data_type:'account', account_id, account_name, account_type, account_balance, created_at }`
  - `transaction`: `{ data_type:'transaction', transaction_id, transaction_account_id, transaction_type('credit'|'debit'), transaction_amount, transaction_currency, transaction_description, transaction_date, created_at }`
- **Settings** (لكل مستخدم): `{ company_name }`

## خدمات التخزين المستخدمة

- **localStorage** للبيانات الأساسية (أساسي ومحلي).
- **Telegram CloudStorage** عند التشغيل داخل Telegram WebApp.

## تشغيل محلي

```bash
cd /home/user/webapp
npm install
npm run build
pm2 start ecosystem.config.cjs
curl http://localhost:3000/static/app
```

## النشر (Cloudflare Pages)

```bash
npm run build
npx wrangler pages deploy dist --project-name <project-name>
```

## التقنيات

- **Backend**: Hono (Cloudflare Workers/Pages edge runtime)
- **Frontend**: HTML/CSS/JS (SPA) + TailwindCSS CDN + Material Symbols Rounded + Amiri font
- **Storage**: localStorage + Telegram CloudStorage (اختياري)
- **PDF**: html2pdf.js

## الحالة

- **Last Updated**: 2026-04-18
- **Status**: ✅ Active
