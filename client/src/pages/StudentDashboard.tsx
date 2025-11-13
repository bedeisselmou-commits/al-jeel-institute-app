import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { APP_LOGO } from "@/const";
import { trpc } from "@/lib/trpc";
import { 
  BookOpen, 
  Award, 
  Video, 
  Mic, 
  TrendingUp, 
  Calendar,
  LogOut,
  Settings
} from "lucide-react";

export default function StudentDashboard() {
  const [, setLocation] = useLocation();
  const [studentId, setStudentId] = useState<string | null>(null);

  useEffect(() => {
    const id = localStorage.getItem("studentId");
    if (!id) {
      setLocation("/student/login");
    } else {
      setStudentId(id);
    }
  }, [setLocation]);

  const { data: student } = trpc.student.me.useQuery(
    { studentId: studentId || "" },
    { enabled: !!studentId }
  );

  const handleLogout = () => {
    localStorage.removeItem("studentToken");
    localStorage.removeItem("studentId");
    setLocation("/student/login");
  };

  if (!student) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-700 mx-auto"></div>
          <p className="mt-4 text-gray-600">جارٍ التحميل...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-amber-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img src={APP_LOGO} alt="شعار المعهد" className="h-12 w-12" />
              <div>
                <h1 className="text-xl font-bold text-green-800">معهد الجيل الصاعد</h1>
                <p className="text-sm text-gray-600">لوحة تحكم الطالب</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="font-semibold text-green-800">{student.name}</p>
                <p className="text-sm text-gray-600">{student.department || "طالب"}</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setLocation("/student/settings")}
              >
                <Settings className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleLogout}
              >
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-green-800 mb-2">
            مرحباً {student.name} 👋
          </h2>
          <p className="text-gray-600">
            استمر في رحلتك التعليمية وحقق أهدافك
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-l-4 border-l-green-600">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">
                نسبة الإنجاز
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-2">
                <span className="text-3xl font-bold text-green-700">65%</span>
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
              <Progress value={65} className="h-2" />
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-blue-600">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">
                الدورات المسجلة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold text-blue-700">3</span>
                <BookOpen className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-amber-600">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">
                الشهادات
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold text-amber-700">2</span>
                <Award className="h-8 w-8 text-amber-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-600">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">
                النقاط
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold text-purple-700">1,250</span>
                <Award className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Button
            className="h-32 flex flex-col gap-3 bg-green-700 hover:bg-green-800"
            onClick={() => setLocation("/student/recitation")}
          >
            <Mic className="h-8 w-8" />
            <span className="text-lg">تصحيح التلاوة</span>
          </Button>

          <Button
            className="h-32 flex flex-col gap-3 bg-blue-700 hover:bg-blue-800"
            onClick={() => setLocation("/student/courses")}
          >
            <BookOpen className="h-8 w-8" />
            <span className="text-lg">دوراتي</span>
          </Button>

          <Button
            className="h-32 flex flex-col gap-3 bg-purple-700 hover:bg-purple-800"
            onClick={() => setLocation("/student/live-sessions")}
          >
            <Video className="h-8 w-8" />
            <span className="text-lg">الحصص المباشرة</span>
          </Button>

          <Button
            className="h-32 flex flex-col gap-3 bg-amber-700 hover:bg-amber-800"
            onClick={() => setLocation("/student/achievements")}
          >
            <Award className="h-8 w-8" />
            <span className="text-lg">إنجازاتي</span>
          </Button>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Progress Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-700" />
                تقدمك في الحفظ
              </CardTitle>
              <CardDescription>
                آخر تحديث: اليوم
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">جزء عمّ</span>
                  <span className="text-sm text-gray-600">85%</span>
                </div>
                <Progress value={85} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">جزء تبارك</span>
                  <span className="text-sm text-gray-600">45%</span>
                </div>
                <Progress value={45} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">سورة البقرة</span>
                  <span className="text-sm text-gray-600">20%</span>
                </div>
                <Progress value={20} className="h-2" />
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Sessions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-blue-700" />
                الحصص القادمة
              </CardTitle>
              <CardDescription>
                جدول الحصص هذا الأسبوع
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                <div className="bg-blue-700 text-white rounded-lg p-2 text-center min-w-[60px]">
                  <div className="text-xs">الأحد</div>
                  <div className="text-lg font-bold">28</div>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-sm">تجويد القرآن</h4>
                  <p className="text-xs text-gray-600">الأستاذ محمد الأمين</p>
                  <p className="text-xs text-gray-500">4:00 مساءً - 5:00 مساءً</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                <div className="bg-green-700 text-white rounded-lg p-2 text-center min-w-[60px]">
                  <div className="text-xs">الثلاثاء</div>
                  <div className="text-lg font-bold">30</div>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-sm">حفظ القرآن</h4>
                  <p className="text-xs text-gray-600">الأستاذة فاطمة</p>
                  <p className="text-xs text-gray-500">3:00 مساءً - 4:30 مساءً</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

