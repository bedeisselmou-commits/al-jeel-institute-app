import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Mail, Phone, MessageCircle, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACT_INFO, CONTACT_LINKS } from "@shared/contact-config";

export default function Support() {
  return (
    <div className="container py-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">الدعم الفني</h1>
        <p className="text-muted-foreground mt-2">
          نحن هنا لمساعدتك في أي وقت
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle>البريد الإلكتروني</CardTitle>
                <CardDescription>تواصل معنا عبر البريد</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                للاستفسارات والدعم الفني
              </p>
              <a
                href={CONTACT_LINKS.email}
                className="text-lg font-semibold text-primary hover:underline block"
              >
                {CONTACT_INFO.email}
              </a>
            </div>
            <Button className="w-full" asChild>
              <a href={CONTACT_LINKS.email}>
                <Mail className="ml-2 h-4 w-4" />
                إرسال بريد إلكتروني
              </a>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-3 bg-green-100 rounded-lg">
                <Phone className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <CardTitle>الهاتف</CardTitle>
                <CardDescription>اتصل بنا مباشرة</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                متاح من السبت إلى الخميس (9 صباحاً - 5 مساءً)
              </p>
              <a
                href={CONTACT_LINKS.phone}
                className="text-lg font-semibold text-green-600 hover:underline block"
                dir="ltr"
              >
                {CONTACT_INFO.phone}
              </a>
            </div>
            <Button className="w-full bg-green-600 hover:bg-green-700" asChild>
              <a href={CONTACT_LINKS.phone}>
                <Phone className="ml-2 h-4 w-4" />
                اتصل الآن
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-100 rounded-lg">
              <MessageCircle className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <CardTitle>أوقات العمل</CardTitle>
              <CardDescription>نحن متاحون للرد على استفساراتك</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <h3 className="font-semibold">أيام العمل</h3>
              <p className="text-sm text-muted-foreground">
                السبت - الخميس: 9:00 صباحاً - 5:00 مساءً
              </p>
              <p className="text-sm text-muted-foreground">
                الجمعة: مغلق
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold">وقت الاستجابة</h3>
              <p className="text-sm text-muted-foreground">
                البريد الإلكتروني: خلال 24 ساعة
              </p>
              <p className="text-sm text-muted-foreground">
                الهاتف: فوري خلال أوقات العمل
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-amber-100 rounded-lg">
              <HelpCircle className="h-6 w-6 text-amber-600" />
            </div>
            <div>
              <CardTitle>الأسئلة الشائعة</CardTitle>
              <CardDescription>
                إجابات سريعة للأسئلة الأكثر شيوعاً
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="p-4 border rounded-lg">
              <h4 className="font-semibold mb-2">
                كيف يمكنني إضافة طالب جديد؟
              </h4>
              <p className="text-sm text-muted-foreground">
                من قائمة "الطلاب"، اضغط على "إضافة طالب جديد" وأدخل
                معلوماته الأساسية.
              </p>
            </div>

            <div className="p-4 border rounded-lg">
              <h4 className="font-semibold mb-2">
                كيف يمكنني إصدار شهادة لطالب؟
              </h4>
              <p className="text-sm text-muted-foreground">
                من صفحة "الشهادات"، اضغط على "إصدار شهادة جديدة"، اختر
                الطالب والدورة، وسيتم توليد الشهادة تلقائياً بالذكاء
                الاصطناعي.
              </p>
            </div>

            <div className="p-4 border rounded-lg">
              <h4 className="font-semibold mb-2">
                كيف يمكنني جدولة حصة مباشرة؟
              </h4>
              <p className="text-sm text-muted-foreground">
                من صفحة "الحصص المباشرة"، اضغط على "إضافة حصة جديدة"، أدخل
                التفاصيل ورابط الاجتماع، وسيتم إرسال إشعارات تلقائية
                للطلاب.
              </p>
            </div>

            <div className="p-4 border rounded-lg">
              <h4 className="font-semibold mb-2">
                كيف يمكنني تخصيص تصميم الشهادات؟
              </h4>
              <p className="text-sm text-muted-foreground">
                من صفحة "الشهادات"، اضغط على "إعدادات التصميم" واختر
                الألوان والخطوط المناسبة. النظام يستخدم الذكاء الاصطناعي
                لتوليد تصاميم احترافية.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
        <CardHeader>
          <CardTitle>معلومات المعهد</CardTitle>
          <CardDescription>معهد الجيل الصاعد لتعليم القرآن والعلوم الشرعية</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">{CONTACT_INFO.email}</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm" dir="ltr">{CONTACT_INFO.phone}</span>
          </div>
          <p className="text-sm text-muted-foreground mt-4">
            نسعى لتقديم أفضل تجربة تعليمية في القرآن الكريم والعلوم الشرعية
            باستخدام أحدث التقنيات والذكاء الاصطناعي.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

