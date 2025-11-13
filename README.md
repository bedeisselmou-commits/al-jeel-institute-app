# معهد الجيل الصاعد - نظام إدارة التعليم
## Al-Jeel Al-Saed Institute - Educational Management System

<div align="center">
  <img src="client/public/logo.svg" alt="معهد الجيل الصاعد" width="200"/>
  
  ### نظام تعليمي متكامل لتعليم القرآن الكريم والعلوم الشرعية
  
  [![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
  [![tRPC](https://img.shields.io/badge/tRPC-2596BE?style=for-the-badge&logo=trpc&logoColor=white)](https://trpc.io/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
</div>

---

## 📋 نظرة عامة

نظام إدارة تعليمي شامل مصمم خصيصاً لمعهد الجيل الصاعد لتعليم القرآن الكريم والعلوم الشرعية. يوفر النظام لوحة إدارة متقدمة للمعلمين والإداريين، بالإضافة إلى واجهة ويب تفاعلية للطلاب.

### ✨ المميزات الرئيسية

#### 🎓 للإدارة والمعلمين
- **إدارة الطلاب**: تسجيل الطلاب، متابعة التقدم، إدارة الملفات الشخصية
- **إدارة الدورات**: إنشاء وتحديث الدورات التعليمية (حفظ، تجويد، تفسير)
- **الحصص المباشرة**: جدولة وإدارة الحصص المباشرة مع المعلمين
- **نظام الشهادات**: إصدار شهادات تلقائية عند إتمام الدورات
- **نظام الإنجازات**: 6 أوسمة تحفيزية للطلاب المتميزين
- **إدارة الاشتراكات**: متابعة الاشتراكات والمدفوعات
- **تقارير شاملة**: إحصائيات وتقارير تفصيلية عن الأداء

#### 👨‍🎓 للطلاب
- **لوحة تحكم شخصية**: متابعة التقدم والإنجازات
- **الدورات التعليمية**: الوصول إلى المحتوى التعليمي
- **تصحيح التلاوة بالذكاء الاصطناعي**: تقييم فوري للتلاوة (رواية حفص وورش)
- **نظام النقاط والأوسمة**: تحفيز الطلاب على التميز
- **الشهادات الرقمية**: تحميل الشهادات عند إتمام الدورات
- **التواصل مع المعلمين**: نظام رسائل مباشر

---

## 🛠️ التقنيات المستخدمة

### Frontend
- **React 19**: أحدث إصدار من React
- **TypeScript**: لكتابة كود آمن ومنظم
- **Tailwind CSS 4**: تصميم عصري ومتجاوب
- **shadcn/ui**: مكونات UI احترافية
- **Wouter**: توجيه خفيف وسريع
- **React Query**: إدارة حالة البيانات

### Backend
- **Node.js**: بيئة تشغيل JavaScript
- **Express 4**: خادم ويب سريع
- **tRPC 11**: API آمن من النوع (Type-safe)
- **Drizzle ORM**: تفاعل آمن مع قاعدة البيانات
- **MySQL/TiDB**: قاعدة بيانات قوية وموثوقة

### الأمان
- **JWT Authentication**: مصادقة آمنة
- **Input Validation**: التحقق من جميع المدخلات
- **XSS Protection**: حماية من هجمات XSS باستخدام DOMPurify
- **SQL Injection Protection**: حماية تلقائية عبر Drizzle ORM
- **Prepared Statements**: استعلامات آمنة

### الذكاء الاصطناعي
- **OpenAI Whisper**: تحويل الصوت إلى نص
- **GPT-4**: تصحيح وتقييم التلاوة
- **دعم روايتي حفص وورش**: تقييم دقيق حسب الرواية

---

## 📁 هيكل المشروع

```
admin-dashboard/
├── client/                 # Frontend (React)
│   ├── public/            # ملفات ثابتة
│   │   └── logo.svg       # شعار المعهد
│   └── src/
│       ├── components/    # مكونات قابلة لإعادة الاستخدام
│       ├── pages/         # صفحات التطبيق
│       │   ├── Home.tsx                # لوحة الإدارة الرئيسية
│       │   ├── Students.tsx            # إدارة الطلاب
│       │   ├── Teachers.tsx            # إدارة المعلمين
│       │   ├── Courses.tsx             # إدارة الدورات
│       │   ├── LiveSessions.tsx        # الحصص المباشرة
│       │   ├── Certificates.tsx        # الشهادات
│       │   ├── Achievements.tsx        # الإنجازات
│       │   ├── Subscriptions.tsx       # الاشتراكات
│       │   ├── StudentLogin.tsx        # تسجيل دخول الطالب
│       │   ├── StudentRegister.tsx     # تسجيل طالب جديد
│       │   ├── StudentDashboard.tsx    # لوحة تحكم الطالب
│       │   ├── StudentCourses.tsx      # دورات الطالب
│       │   ├── RecitationCheck.tsx     # تصحيح التلاوة
│       │   └── Support.tsx             # الدعم الفني
│       ├── lib/           # مكتبات مساعدة
│       └── App.tsx        # نقطة الدخول الرئيسية
│
├── server/                # Backend (Node.js + tRPC)
│   ├── routers.ts        # API endpoints
│   ├── db.ts             # وظائف قاعدة البيانات
│   ├── validation.ts     # التحقق من المدخلات
│   └── _core/            # ملفات النظام الأساسية
│
├── drizzle/              # Database schema
│   └── schema.ts         # تعريف الجداول
│
├── shared/               # ملفات مشتركة
│   └── contact-config.ts # معلومات الاتصال
│
└── README.md             # هذا الملف
```

---

## 🚀 التثبيت والتشغيل

### المتطلبات الأساسية
- Node.js 22.x أو أحدث
- pnpm (مدير الحزم)
- MySQL أو TiDB

### خطوات التثبيت

1. **استنساخ المشروع**
```bash
git clone https://github.com/bedeisselmou-commits/al-jeel-institute-app.git
cd al-jeel-institute-app
```

2. **تثبيت الحزم**
```bash
pnpm install
```

3. **إعداد قاعدة البيانات**
```bash
# إنشاء ملف .env وإضافة معلومات الاتصال
cp .env.example .env

# تحديث DATABASE_URL في ملف .env
# DATABASE_URL=mysql://user:password@host:port/database

# تطبيق schema على قاعدة البيانات
pnpm db:push
```

4. **تشغيل المشروع**
```bash
# وضع التطوير
pnpm dev

# الوصول إلى التطبيق على http://localhost:3000
```

---

## 🔐 الأمان

تم تطبيق أفضل ممارسات الأمان:

### ✅ الحماية المطبقة
- **Input Validation**: التحقق من جميع المدخلات باستخدام Zod schemas
- **XSS Protection**: تنظيف المدخلات باستخدام DOMPurify
- **SQL Injection Protection**: استخدام Drizzle ORM مع Prepared Statements
- **Authentication**: JWT tokens آمنة
- **Password Security**: متطلبات قوة كلمة المرور
- **Type Safety**: TypeScript في جميع أنحاء المشروع

### 📝 Validation Rules
- **Email**: تحقق من صحة البريد الإلكتروني
- **Password**: 8 أحرف على الأقل، حرف كبير، حرف صغير، ورقم
- **Phone**: تنسيق رقم هاتف صحيح
- **Name**: أحرف عربية وإنجليزية فقط

---

## 📊 قاعدة البيانات

### الجداول الرئيسية
- `users`: المستخدمين (إداريين ومعلمين)
- `students`: الطلاب
- `teachers`: المعلمين
- `courses`: الدورات التعليمية
- `enrollments`: تسجيلات الطلاب في الدورات
- `live_sessions`: الحصص المباشرة
- `certificates`: الشهادات
- `achievements`: الإنجازات والأوسمة
- `subscriptions`: الاشتراكات
- `payments`: المدفوعات

---

## 🎨 التصميم

- **الألوان الرئيسية**: أخضر وذهبي (تعكس الهوية الإسلامية)
- **الخط**: خطوط عربية واضحة وسهلة القراءة
- **التجاوب**: يعمل على جميع الأجهزة (هاتف، تابلت، كمبيوتر)
- **الوضع الداكن**: دعم كامل للوضع الداكن

---

## 📱 تطبيق الهاتف

يوجد تطبيق Flutter منفصل للطلاب:
- **Repository**: [al_jeel_student_app](https://github.com/bedeisselmou-commits/al-jeel-student-app)
- **المنصات**: Android و iOS
- **الميزات**: نفس ميزات الواجهة الويب مع تجربة أفضل على الهاتف

---

## 📞 الاتصال والدعم

**معهد الجيل الصاعد**
- 📧 البريد الإلكتروني: med.medelmhmod@gmail.com
- 📱 الهاتف: +222 41 18 00 64
- 💬 واتساب: [اضغط هنا](https://wa.me/22241180064)

---

## 📄 الترخيص

هذا المشروع ملك لمعهد الجيل الصاعد. جميع الحقوق محفوظة © 2025

---

## 🙏 شكر وتقدير

- **معهد الجيل الصاعد**: على الثقة والدعم
- **OpenAI**: لتوفير تقنيات الذكاء الاصطناعي
- **المجتمع المفتوح**: لجميع المكتبات والأدوات المستخدمة

---

## 📈 الإصدارات

### v1.0.0 (2025-01-15)
- ✅ إطلاق النسخة الأولى
- ✅ لوحة إدارة كاملة
- ✅ واجهة ويب للطلاب
- ✅ تصحيح التلاوة بالذكاء الاصطناعي
- ✅ نظام الشهادات والإنجازات
- ✅ نظام الاشتراكات والمدفوعات
- ✅ إصلاحات أمنية شاملة

---

<div align="center">
  <p>صُنع بـ ❤️ لخدمة كتاب الله</p>
  <p><strong>معهد الجيل الصاعد لتعليم القرآن والعلوم الشرعية</strong></p>
</div>

