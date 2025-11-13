import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { APP_LOGO } from "@/const";
import { 
  ArrowRight, 
  BookOpen, 
  Clock, 
  Users,
  PlayCircle,
  CheckCircle
} from "lucide-react";

export default function StudentCourses() {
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

  const courses = [
    {
      id: "1",
      title: "حفظ جزء عمّ",
      description: "برنامج متكامل لحفظ جزء عمّ مع التجويد",
      instructor: "الشيخ محمد الأمين",
      progress: 85,
      totalLessons: 37,
      completedLessons: 31,
      duration: "3 أشهر",
      level: "مبتدئ",
      status: "جارٍ",
      image: "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=400&h=250&fit=crop"
    },
    {
      id: "2",
      title: "أحكام التجويد",
      description: "تعلم أحكام التجويد بطريقة عملية وسهلة",
      instructor: "الأستاذة فاطمة الزهراء",
      progress: 60,
      totalLessons: 24,
      completedLessons: 14,
      duration: "شهرين",
      level: "متوسط",
      status: "جارٍ",
      image: "https://images.unsplash.com/photo-1610484826967-09c5720778c7?w=400&h=250&fit=crop"
    },
    {
      id: "3",
      title: "العقيدة الإسلامية",
      description: "دراسة أركان الإيمان والعقيدة الصحيحة",
      instructor: "الدكتور أحمد السالم",
      progress: 100,
      totalLessons: 16,
      completedLessons: 16,
      duration: "شهر",
      level: "مبتدئ",
      status: "مكتمل",
      image: "https://images.unsplash.com/photo-1584286595398-a59f21d39193?w=400&h=250&fit=crop"
    }
  ];

  const availableCourses = [
    {
      id: "4",
      title: "حفظ جزء تبارك",
      description: "برنامج حفظ جزء تبارك مع المراجعة المستمرة",
      instructor: "الشيخ عبد الله",
      totalLessons: 30,
      duration: "3 أشهر",
      level: "مبتدئ",
      students: 45,
      image: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=400&h=250&fit=crop"
    },
    {
      id: "5",
      title: "الفقه الميسر",
      description: "تعلم أحكام العبادات بطريقة مبسطة",
      instructor: "الشيخ محمود",
      totalLessons: 20,
      duration: "شهرين",
      level: "متوسط",
      students: 38,
      image: "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=400&h=250&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-amber-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setLocation("/student/dashboard")}
              >
                <ArrowRight className="h-5 w-5" />
              </Button>
              <img src={APP_LOGO} alt="شعار المعهد" className="h-12 w-12" />
              <div>
                <h1 className="text-xl font-bold text-green-800">دوراتي</h1>
                <p className="text-sm text-gray-600">جميع الدورات المسجلة والمتاحة</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* My Courses */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-green-800">دوراتي الحالية</h2>
            <Badge variant="secondary" className="text-lg px-4 py-1">
              {courses.length} دورات
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <Card key={course.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                  <Badge
                    className={`absolute top-4 right-4 ${
                      course.status === "مكتمل"
                        ? "bg-green-600"
                        : "bg-blue-600"
                    }`}
                  >
                    {course.status}
                  </Badge>
                </div>
                <CardHeader>
                  <CardTitle className="text-lg">{course.title}</CardTitle>
                  <CardDescription>{course.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Users className="h-4 w-4" />
                    <span>{course.instructor}</span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">التقدم</span>
                      <span className="text-gray-600">
                        {course.completedLessons}/{course.totalLessons} درس
                      </span>
                    </div>
                    <Progress value={course.progress} className="h-2" />
                    <div className="text-center text-sm font-semibold text-green-700">
                      {course.progress}%
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Badge variant="outline" className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {course.duration}
                    </Badge>
                    <Badge variant="outline">{course.level}</Badge>
                  </div>

                  <Button
                    className="w-full bg-green-700 hover:bg-green-800"
                    onClick={() => setLocation(`/student/course/${course.id}`)}
                  >
                    {course.status === "مكتمل" ? (
                      <>
                        <CheckCircle className="h-4 w-4 ml-2" />
                        مراجعة الدورة
                      </>
                    ) : (
                      <>
                        <PlayCircle className="h-4 w-4 ml-2" />
                        متابعة التعلم
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Available Courses */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-green-800">دورات متاحة للتسجيل</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableCourses.map((course) => (
              <Card key={course.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                  <Badge className="absolute top-4 right-4 bg-amber-600">
                    جديد
                  </Badge>
                </div>
                <CardHeader>
                  <CardTitle className="text-lg">{course.title}</CardTitle>
                  <CardDescription>{course.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Users className="h-4 w-4" />
                    <span>{course.instructor}</span>
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <BookOpen className="h-4 w-4" />
                      <span>{course.totalLessons} درس</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      <span>{course.students} طالب</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Badge variant="outline" className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {course.duration}
                    </Badge>
                    <Badge variant="outline">{course.level}</Badge>
                  </div>

                  <Button
                    className="w-full bg-blue-700 hover:bg-blue-800"
                    onClick={() => alert("سيتم فتح صفحة التسجيل في الدورة")}
                  >
                    <BookOpen className="h-4 w-4 ml-2" />
                    التسجيل في الدورة
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

