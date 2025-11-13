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
import { Plus, Search, BookOpen } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function Courses() {
  const [searchQuery, setSearchQuery] = useState("");
  const { data: courses, isLoading } = trpc.courses.list.useQuery();

  const filteredCourses = courses?.filter(
    (course) =>
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.instructorName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">جارٍ تحميل الدورات...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">إدارة الدورات</h1>
          <p className="text-muted-foreground mt-2">
            عرض وإدارة الدورات التعليمية في المعهد
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          إضافة دورة جديدة
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>قائمة الدورات</CardTitle>
              <CardDescription>
                إجمالي الدورات: {courses?.length || 0}
              </CardDescription>
            </div>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="البحث عن دورة..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {filteredCourses && filteredCourses.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredCourses.map((course) => (
                <Card key={course.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg">{course.title}</CardTitle>
                        <CardDescription className="mt-1">
                          {course.department}
                        </CardDescription>
                      </div>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          course.isActive
                            ? "bg-green-100 text-green-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {course.isActive ? "نشط" : "غير نشط"}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {course.description}
                    </p>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">المعلم:</span>
                        <span className="font-medium">{course.instructorName}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">المستوى:</span>
                        <span className="font-medium">{course.level}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">عدد الدروس:</span>
                        <span className="font-medium">{course.totalLessons}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">المدة:</span>
                        <span className="font-medium">{course.duration} دقيقة</span>
                      </div>
                    </div>
                    <div className="pt-3 flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1">
                        تعديل
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        عرض الدروس
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <BookOpen className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-semibold">لا توجد دورات</h3>
              <p className="text-muted-foreground mt-2">
                {searchQuery
                  ? "لم يتم العثور على نتائج للبحث"
                  : "ابدأ بإضافة دورة جديدة"}
              </p>
              {!searchQuery && (
                <Button className="mt-4">
                  <Plus className="mr-2 h-4 w-4" />
                  إضافة دورة جديدة
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

