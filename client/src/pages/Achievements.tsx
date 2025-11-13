import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Plus, Search, Trophy } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function Achievements() {
  const [searchQuery, setSearchQuery] = useState("");
  const { data: achievements, isLoading } = trpc.achievements.list.useQuery();

  const filteredAchievements = achievements?.filter(
    (achievement) =>
      achievement.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      achievement.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">جارٍ تحميل الإنجازات...</p>
        </div>
      </div>
    );
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "medal":
        return "bg-amber-100 text-amber-800";
      case "trophy":
        return "bg-purple-100 text-purple-800";
      case "badge":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "medal":
        return "ميدالية";
      case "trophy":
        return "كأس";
      case "badge":
        return "شارة";
      default:
        return type;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">إدارة الإنجازات والأوسمة</h1>
          <p className="text-muted-foreground mt-2">
            إنشاء وإدارة نظام الجوائز والشارات للطلاب
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          إضافة إنجاز جديد
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>قائمة الإنجازات</CardTitle>
              <CardDescription>
                إجمالي الإنجازات: {achievements?.length || 0}
              </CardDescription>
            </div>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="البحث عن إنجاز..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {filteredAchievements && filteredAchievements.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredAchievements.map((achievement) => (
                <Card
                  key={achievement.id}
                  className="hover:shadow-lg transition-shadow"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="text-4xl">{achievement.icon}</div>
                        <div>
                          <CardTitle className="text-lg">
                            {achievement.title}
                          </CardTitle>
                          <CardDescription className="mt-1">
                            {achievement.category}
                          </CardDescription>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground">
                      {achievement.description}
                    </p>
                    <div className="flex items-center justify-between pt-2">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTypeColor(
                          achievement.type
                        )}`}
                      >
                        {getTypeLabel(achievement.type)}
                      </span>
                      <span className="text-sm font-medium text-amber-600">
                        {achievement.pointsRequired} نقطة
                      </span>
                    </div>
                    <div className="pt-2 flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1">
                        تعديل
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        حذف
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Trophy className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-semibold">لا توجد إنجازات</h3>
              <p className="text-muted-foreground mt-2">
                {searchQuery
                  ? "لم يتم العثور على نتائج للبحث"
                  : "ابدأ بإضافة إنجاز جديد"}
              </p>
              {!searchQuery && (
                <Button className="mt-4">
                  <Plus className="mr-2 h-4 w-4" />
                  إضافة إنجاز جديد
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* أمثلة الإنجازات الجاهزة */}
      <Card>
        <CardHeader>
          <CardTitle>أمثلة الإنجازات الجاهزة</CardTitle>
          <CardDescription>
            نماذج جاهزة للإنجازات يمكن استخدامها مباشرة
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-4 border rounded-lg space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-3xl">🏅</span>
                <div>
                  <p className="font-semibold">خاتم جزء عمّ</p>
                  <p className="text-xs text-muted-foreground">100 نقطة</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                يُمنح عند إتمام حفظ جزء عمّ كاملاً
              </p>
            </div>

            <div className="p-4 border rounded-lg space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-3xl">🏆</span>
                <div>
                  <p className="font-semibold">متفوق في التجويد</p>
                  <p className="text-xs text-muted-foreground">150 نقطة</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                يُمنح عند اجتياز اختبار التجويد بدرجة 90% أو أكثر
              </p>
            </div>

            <div className="p-4 border rounded-lg space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-3xl">🎖️</span>
                <div>
                  <p className="font-semibold">طالب متميز</p>
                  <p className="text-xs text-muted-foreground">200 نقطة</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                يُمنح عند تحقيق درجات عالية في جميع الاختبارات
              </p>
            </div>

            <div className="p-4 border rounded-lg space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-3xl">⭐</span>
                <div>
                  <p className="font-semibold">نجم الأسبوع</p>
                  <p className="text-xs text-muted-foreground">50 نقطة</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                يُمنح للطالب الأكثر نشاطاً خلال الأسبوع
              </p>
            </div>

            <div className="p-4 border rounded-lg space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-3xl">📚</span>
                <div>
                  <p className="font-semibold">قارئ نهم</p>
                  <p className="text-xs text-muted-foreground">75 نقطة</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                يُمنح عند إكمال 10 دورات تعليمية
              </p>
            </div>

            <div className="p-4 border rounded-lg space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-3xl">🌟</span>
                <div>
                  <p className="font-semibold">حافظ مجتهد</p>
                  <p className="text-xs text-muted-foreground">300 نقطة</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                يُمنح عند إتمام حفظ 5 أجزاء من القرآن
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

