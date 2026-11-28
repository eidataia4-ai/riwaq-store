# البنية المعمارية

```text
Customer Browser ──> Next.js Storefront ──┐
                                          ├──> NestJS API ──> PostgreSQL
Admin Flutter App ────────────────────────┘        │
                                                   ├── Object Storage (product images)
                                                   ├── Payment Provider (later)
                                                   └── Push Notifications (later)
```

- واجهة المتجر وتطبيق الإدارة لا يتصلان بقاعدة البيانات مباشرة.
- جميع قواعد العمل والتحقق والصلاحيات في Backend.
- الصور تحفظ في تخزين ملفات متوافق مع S3، وتخزن روابطها وبياناتها في PostgreSQL.
- الدفع الإلكتروني يتم عبر مزود دفع معتمد، مع تحقق الخادم من إشعارات الدفع.
