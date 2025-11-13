import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { APP_LOGO } from "@/const";
import { 
  ArrowRight, 
  Award, 
  Download,
  Share2,
  Trophy,
  Medal,
  Star
} from "lucide-react";

export default function StudentAchievements() {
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

  const achievements = [
    {
      id: "1",
      title: "خاتم جزء عمّ",
      description: "أتممت حفظ جزء عمّ بنجاح",
      icon: "🏅",
      date: "2024-10-15",
      points: 500,
      unlocked: true
    },
    {
      id: "2",
      title: "متفوق في التجويد",
      description: "اجتزت اختبار التجويد بدرجة ممتازة",
      icon: "🏆",
      date: "2024-10-20",
      points: 300,
      unlocked: true
    },
    {
      id: "3",
      title: "طالب متميز",
      description: "حققت درجات عالية في جميع الاختبارات",
      icon: "🎖️",
      date: "2024-10-25",
      points: 400,
      unlocked: true
    },
    {
      id: "4",
      title: "المثابر",
      description: "حضرت 30 حصة متتالية",
      icon: "⭐",
      date: null,
      points: 200,
      unlocked: false,
      progress: 75
    },
    {
      id: "5",
      title: "حافظ القرآن",
      description: "أتممت حفظ القرآن الكريم كاملاً",
      icon: "👑",
      date: null,
      points: 1000,
      unlocked: false,
      progress: 35
    },
    {
      id: "6",
      title: "المعلم الصغير",
      description: "ساعدت 5 طلاب في المراجعة",
      icon: "🌟",
      date: null,
      points: 250,
      unlocked: false,
      progress: 60
    }
  ];

  const certificates = [
    {
      id: "1",
      title: "شهادة إتمام جزء عمّ",
      course: "حفظ جزء عمّ",
      date: "2024-10-15",
      instructor: "الشيخ محمد الأمين",
      grade: "ممتاز",
      image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&h=300&fit=crop"
    },
    {
      id: "2",
      title: "شهادة أحكام التجويد",
      course: "أحكام التجويد",
      date: "2024-10-20",
      instructor: "الأستاذة فاطمة الزهراء",
      grade: "جيد جداً",
      image: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=400&h=300&fit=crop"
    }
  ];

  const totalPoints = achievements
    .filter(a => a.unlocked)
    .reduce((sum, a) => sum + a.points, 0);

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
                <h1 className="text-xl font-bold text-green-800">إنجازاتي</h1>
                <p className="text-sm text-gray-600">الشهادات والأوسمة والإنجازات</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Points Summary */}
        <Card className="mb-8 bg-gradient-to-r from-green-600 to-blue-600 text-white border-none">
          <CardContent className="py-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold mb-2">مجموع النقاط</h2>
                <p className="text-green-100">استمر في التقدم لكسب المزيد</p>
              </div>
              <div className="text-center">
                <div className="text-6xl font-bold">{totalPoints}</div>
                <div className="text-sm text-green-100 mt-2">نقطة</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Achievements */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-green-800">الأوسمة والإنجازات</h2>
            <Badge variant="secondary" className="text-lg px-4 py-1">
              {achievements.filter(a => a.unlocked).length}/{achievements.length}
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement) => (
              <Card
                key={achievement.id}
                className={`${
                  achievement.unlocked
                    ? "border-2 border-green-600 bg-gradient-to-br from-white to-green-50"
                    : "opacity-60 grayscale"
                }`}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="text-6xl mb-4">{achievement.icon}</div>
                    {achievement.unlocked && (
                      <Badge className="bg-green-700">
                        <Trophy className="h-3 w-3 ml-1" />
                        مفتوح
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-lg">{achievement.title}</CardTitle>
                  <CardDescription>{achievement.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  {achievement.unlocked ? (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">تاريخ الحصول:</span>
                        <span className="font-semibold">{achievement.date}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">النقاط:</span>
                        <Badge variant="secondary" className="text-lg">
                          +{achievement.points}
                        </Badge>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600">التقدم:</span>
                        <span className="font-semibold">{achievement.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-600 h-2 rounded-full transition-all"
                          style={{ width: `${achievement.progress}%` }}
                        />
                      </div>
                      <p className="text-xs text-gray-500 mt-2">
                        {achievement.points} نقطة عند الفتح
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Certificates */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-green-800">الشهادات</h2>
            <Badge variant="secondary" className="text-lg px-4 py-1">
              {certificates.length} شهادات
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certificates.map((certificate) => (
              <Card key={certificate.id} className="overflow-hidden">
                <div className="relative h-48">
                  <img
                    src={certificate.image}
                    alt={certificate.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                    <div className="text-white">
                      <h3 className="font-bold text-lg">{certificate.title}</h3>
                      <p className="text-sm text-gray-200">{certificate.course}</p>
                    </div>
                  </div>
                </div>
                <CardContent className="pt-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">التاريخ:</p>
                      <p className="font-semibold">{certificate.date}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">التقدير:</p>
                      <Badge className="bg-green-700">{certificate.grade}</Badge>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">المعلم:</p>
                    <p className="font-semibold">{certificate.instructor}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      className="flex-1 bg-green-700 hover:bg-green-800"
                      onClick={() => alert("سيتم تحميل الشهادة")}
                    >
                      <Download className="h-4 w-4 ml-2" />
                      تحميل
                    </Button>
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => alert("سيتم مشاركة الشهادة")}
                    >
                      <Share2 className="h-4 w-4 ml-2" />
                      مشاركة
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

