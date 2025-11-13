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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Award, Download, Eye, Plus, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function Certificates() {
  const [searchQuery, setSearchQuery] = useState("");
  const { data: certificates, isLoading } = trpc.certificates.list.useQuery();

  const filteredCertificates = certificates?.filter(
    (cert) =>
      cert.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cert.courseName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cert.certificateNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">جارٍ تحميل الشهادات...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">إدارة الشهادات</h1>
          <p className="text-muted-foreground mt-2">
            عرض وإصدار الشهادات الرسمية للطلاب
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          إصدار شهادة جديدة
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>قائمة الشهادات</CardTitle>
              <CardDescription>
                إجمالي الشهادات: {certificates?.length || 0}
              </CardDescription>
            </div>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="البحث عن شهادة..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {filteredCertificates && filteredCertificates.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>رقم الشهادة</TableHead>
                  <TableHead>اسم الطالب</TableHead>
                  <TableHead>اسم الدورة</TableHead>
                  <TableHead>نوع القراءة</TableHead>
                  <TableHead>الدرجة</TableHead>
                  <TableHead>تاريخ الإصدار</TableHead>
                  <TableHead>الحالة</TableHead>
                  <TableHead>الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCertificates.map((cert) => (
                  <TableRow key={cert.id}>
                    <TableCell className="font-medium">
                      {cert.certificateNumber}
                    </TableCell>
                    <TableCell>{cert.studentName}</TableCell>
                    <TableCell>{cert.courseName}</TableCell>
                    <TableCell>{cert.qiraahType || "-"}</TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          cert.grade >= 90
                            ? "bg-green-100 text-green-800"
                            : cert.grade >= 75
                            ? "bg-blue-100 text-blue-800"
                            : cert.grade >= 60
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {cert.grade}%
                      </span>
                    </TableCell>
                    <TableCell>
                      {cert.issuedDate
                        ? new Date(cert.issuedDate).toLocaleDateString("ar-SA")
                        : "-"}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          cert.isVerified
                            ? "bg-green-100 text-green-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {cert.isVerified ? "موثقة" : "غير موثقة"}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-12">
              <Award className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-semibold">لا توجد شهادات</h3>
              <p className="text-muted-foreground mt-2">
                {searchQuery
                  ? "لم يتم العثور على نتائج للبحث"
                  : "ابدأ بإصدار شهادة جديدة"}
              </p>
              {!searchQuery && (
                <Button className="mt-4">
                  <Plus className="mr-2 h-4 w-4" />
                  إصدار شهادة جديدة
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* معلومات إضافية */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>نموذج الشهادة</CardTitle>
            <CardDescription>
              تصميم الشهادة الرسمية للمعهد
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="aspect-video bg-gradient-to-br from-green-50 to-amber-50 rounded-lg flex items-center justify-center border-2 border-dashed border-green-200">
              <div className="text-center">
                <Award className="mx-auto h-16 w-16 text-green-600 mb-4" />
                <p className="text-sm text-muted-foreground">
                  معاينة تصميم الشهادة
                </p>
              </div>
            </div>
            <div className="mt-4 space-y-2 text-sm">
              <p>
                <strong>الألوان:</strong> الأخضر والذهبي
              </p>
              <p>
                <strong>الزخارف:</strong> إسلامية تقليدية
              </p>
              <p>
                <strong>الخط:</strong> عربي أصيل
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>إحصائيات الشهادات</CardTitle>
            <CardDescription>ملخص الشهادات الصادرة</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                شهادات حفظ القرآن
              </span>
              <span className="font-semibold">
                {certificates?.filter((c) => c.courseName.includes("حفظ"))
                  .length || 0}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                شهادات التجويد
              </span>
              <span className="font-semibold">
                {certificates?.filter((c) => c.courseName.includes("تجويد"))
                  .length || 0}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                شهادات رواية ورش
              </span>
              <span className="font-semibold">
                {certificates?.filter((c) => c.qiraahType?.includes("ورش"))
                  .length || 0}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                شهادات رواية حفص
              </span>
              <span className="font-semibold">
                {certificates?.filter((c) => c.qiraahType?.includes("حفص"))
                  .length || 0}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

