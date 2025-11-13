import { trpc } from "@/lib/trpc";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, BookOpen, GraduationCap, Award } from "lucide-react";

export default function Dashboard() {
  const { data: stats, isLoading } = trpc.stats.get.useQuery();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">جارٍ تحميل الإحصائيات...</p>
        </div>
      </div>
    );
  }

  const statsCards = [
    {
      title: "إجمالي الطلاب",
      value: stats?.totalStudents || 0,
      description: "عدد الطلاب المسجلين",
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "إجمالي الدورات",
      value: stats?.totalCourses || 0,
      description: "عدد الدورات المتاحة",
      icon: BookOpen,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "إجمالي المعلمين",
      value: stats?.totalTeachers || 0,
      description: "عدد المعلمين النشطين",
      icon: GraduationCap,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      title: "إجمالي الشهادات",
      value: stats?.totalCertificates || 0,
      description: "عدد الشهادات الصادرة",
      icon: Award,
      color: "text-amber-600",
      bgColor: "bg-amber-50",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">لوحة التحكم</h1>
        <p className="text-muted-foreground mt-2">
          نظرة عامة على معهد الجيل الصاعد لتعليم القرآن والعلوم الشرعية
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statsCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>مرحباً بك في لوحة الإدارة</CardTitle>
            <CardDescription>
              إدارة شاملة لمعهد الجيل الصاعد
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <h3 className="font-semibold">الميزات الرئيسية:</h3>
              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                <li>إدارة الطلاب والمعلمين والإداريين</li>
                <li>إنشاء وتحديث الدورات والمراحل</li>
                <li>جدولة الحصص المباشرة</li>
                <li>متابعة نتائج الطلاب والإحصائيات</li>
                <li>إصدار الشهادات الرسمية</li>
                <li>إدارة نظام الجوائز والأوسمة</li>
                <li>إدارة الدفع والاشتراكات</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>الإجراءات السريعة</CardTitle>
            <CardDescription>
              الوصول السريع للمهام الشائعة
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <a
              href="/students"
              className="block p-3 rounded-lg border hover:bg-accent transition-colors"
            >
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="font-medium">إدارة الطلاب</p>
                  <p className="text-xs text-muted-foreground">
                    عرض وإضافة وتحديث بيانات الطلاب
                  </p>
                </div>
              </div>
            </a>

            <a
              href="/courses"
              className="block p-3 rounded-lg border hover:bg-accent transition-colors"
            >
              <div className="flex items-center gap-3">
                <BookOpen className="h-5 w-5 text-green-600" />
                <div>
                  <p className="font-medium">إدارة الدورات</p>
                  <p className="text-xs text-muted-foreground">
                    إنشاء وتحديث الدورات التعليمية
                  </p>
                </div>
              </div>
            </a>

            <a
              href="/live-sessions"
              className="block p-3 rounded-lg border hover:bg-accent transition-colors"
            >
              <div className="flex items-center gap-3">
                <GraduationCap className="h-5 w-5 text-purple-600" />
                <div>
                  <p className="font-medium">الحصص المباشرة</p>
                  <p className="text-xs text-muted-foreground">
                    جدولة وإدارة الحصص المباشرة
                  </p>
                </div>
              </div>
            </a>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

