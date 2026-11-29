# NOVARO | نوفارو Marketplace

منصة تجارة إلكترونية متعددة البائعين (Multi-Vendor Marketplace):
- `apps/storefront`: متجر NOVARO للعملاء (Next.js + TypeScript)
- `apps/admin-mobile`: تطبيق الإدارة (Flutter، Android وiOS)
- `apps/backend`: واجهة API (NestJS + Prisma + PostgreSQL)
- `docs`: توثيق المشروع

## المتطلبات
- Node.js 20+
- npm 10+
- Docker Desktop أو Docker Engine (لتشغيل PostgreSQL محليًا)
- Flutter stable (لبناء تطبيق الهاتف)
- Git

## التشغيل المحلي

### 1) قاعدة البيانات
من جذر المشروع:
```bash
docker compose up -d db
```

### 2) Backend
```bash
cd apps/backend
cp .env.example .env
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run start:dev
```
الخادم يعمل افتراضيًا على `http://localhost:4000`.

### 3) موقع العملاء
في نافذة طرفية أخرى:
```bash
cd apps/storefront
cp .env.example .env.local
npm install
npm run dev
```
الموقع يعمل افتراضيًا على `http://localhost:3000`.

### 4) تطبيق الإدارة
```bash
cd apps/admin-mobile
flutter pub get
flutter run
```
عدّل عنوان API في `lib/config/app_config.dart` حسب بيئة التشغيل.
- Android Emulator: استخدم `http://10.0.2.2:4000`
- هاتف فعلي: استخدم عنوان IP المحلي لجهاز التطوير، مع وجود الهاتف والكمبيوتر على الشبكة نفسها.
- iOS Simulator: استخدم `http://localhost:4000`

## ملاحظات مهمة
- هذا تأسيس أولي (scaffold)، وليس متجرًا جاهزًا للبيع بعد.
- لا تضع كلمات مرور أو مفاتيح دفع حقيقية داخل GitHub.
- قبل استقبال مدفوعات حقيقية، يجب دمج بوابة دفع مصرية واختبار webhooks والتحقق من حالة الدفع من الخادم.
- يلزم إعداد HTTPS، نسخ احتياطية، ومراجعة أمنية قبل الإطلاق.
