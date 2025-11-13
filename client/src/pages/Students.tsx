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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { UserPlus, Search, Trash2, Edit } from "lucide-react";
import { toast } from "sonner";

export default function Students() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newStudent, setNewStudent] = useState({
    name: "",
    age: "",
    email: "",
    phone: "",
    department: "",
    status: "active"
  });

  const utils = trpc.useUtils();
  const { data: students, isLoading } = trpc.students.list.useQuery();

  const createMutation = trpc.students.create.useMutation({
    onSuccess: () => {
      toast.success("تم إضافة الطالب بنجاح");
      utils.students.list.invalidate();
      setIsAddDialogOpen(false);
      setNewStudent({
        name: "",
        age: "",
        email: "",
        phone: "",
        department: "",
        status: "active"
      });
    },
    onError: (error) => {
      toast.error("فشل إضافة الطالب: " + error.message);
    },
  });

  const deleteMutation = trpc.students.delete.useMutation({
    onSuccess: () => {
      toast.success("تم حذف الطالب بنجاح");
      utils.students.list.invalidate();
    },
    onError: (error) => {
      toast.error("فشل حذف الطالب: " + error.message);
    },
  });

  const handleAddStudent = () => {
    if (!newStudent.name || !newStudent.email) {
      toast.error("الرجاء إدخال الاسم والبريد الإلكتروني");
      return;
    }

    createMutation.mutate({
      id: `student_${Date.now()}`,
      name: newStudent.name,
      age: newStudent.age ? parseInt(newStudent.age) : null,
      email: newStudent.email,
      phone: newStudent.phone || null,
      department: newStudent.department || "حفظ القرآن",
      status: newStudent.status,
      enrollmentDate: new Date().toISOString().split('T')[0]
    });
  };

  const handleDeleteStudent = (id: string) => {
    if (confirm("هل أنت متأكد من حذف هذا الطالب؟")) {
      deleteMutation.mutate({ id });
    }
  };

  const filteredStudents = students?.filter(
    (student) =>
      student.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.department?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-700 mx-auto mb-4"></div>
          <p className="text-gray-600">جارٍ تحميل الطلاب...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-green-800">إدارة الطلاب</h1>
          <p className="text-gray-600 mt-2">
            عرض وإدارة بيانات الطلاب المسجلين في المعهد
          </p>
        </div>
        <Button
          className="bg-green-700 hover:bg-green-800"
          onClick={() => setIsAddDialogOpen(true)}
        >
          <UserPlus className="mr-2 h-4 w-4" />
          إضافة طالب جديد
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>قائمة الطلاب</CardTitle>
              <CardDescription>
                إجمالي الطلاب: {students?.length || 0}
              </CardDescription>
            </div>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="البحث عن طالب..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {filteredStudents && filteredStudents.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>الاسم</TableHead>
                  <TableHead>العمر</TableHead>
                  <TableHead>القسم</TableHead>
                  <TableHead>البريد الإلكتروني</TableHead>
                  <TableHead>رقم الهاتف</TableHead>
                  <TableHead>الحالة</TableHead>
                  <TableHead>تاريخ التسجيل</TableHead>
                  <TableHead>الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell className="font-medium">
                      {student.name}
                    </TableCell>
                    <TableCell>{student.age || "-"}</TableCell>
                    <TableCell>{student.department}</TableCell>
                    <TableCell>{student.email}</TableCell>
                    <TableCell>{student.phone || "-"}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          student.isActive ? "default" : "secondary"
                        }
                        className={
                          student.isActive
                            ? "bg-green-600"
                            : "bg-gray-500"
                        }
                      >
                        {student.isActive ? "نشط" : "غير نشط"}
                      </Badge>
                    </TableCell>
                    <TableCell>{student.createdAt ? new Date(student.createdAt).toLocaleDateString('ar-EG') : "-"}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteStudent(student.id)}
                        >
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500">لا يوجد طلاب مسجلين</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add Student Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>إضافة طالب جديد</DialogTitle>
            <DialogDescription>
              أدخل بيانات الطالب الجديد
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">الاسم الكامل *</Label>
              <Input
                id="name"
                value={newStudent.name}
                onChange={(e) =>
                  setNewStudent({ ...newStudent, name: e.target.value })
                }
                placeholder="أدخل اسم الطالب"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">البريد الإلكتروني *</Label>
              <Input
                id="email"
                type="email"
                value={newStudent.email}
                onChange={(e) =>
                  setNewStudent({ ...newStudent, email: e.target.value })
                }
                placeholder="student@example.com"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="age">العمر</Label>
                <Input
                  id="age"
                  type="number"
                  value={newStudent.age}
                  onChange={(e) =>
                    setNewStudent({ ...newStudent, age: e.target.value })
                  }
                  placeholder="18"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="phone">رقم الهاتف</Label>
                <Input
                  id="phone"
                  value={newStudent.phone}
                  onChange={(e) =>
                    setNewStudent({ ...newStudent, phone: e.target.value })
                  }
                  placeholder="+222 12345678"
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="department">القسم</Label>
              <Select
                value={newStudent.department}
                onValueChange={(value) =>
                  setNewStudent({ ...newStudent, department: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="اختر القسم" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="حفظ القرآن">حفظ القرآن</SelectItem>
                  <SelectItem value="العلوم الشرعية">العلوم الشرعية</SelectItem>
                  <SelectItem value="الدورات الخاصة">الدورات الخاصة</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsAddDialogOpen(false)}
            >
              إلغاء
            </Button>
            <Button
              className="bg-green-700 hover:bg-green-800"
              onClick={handleAddStudent}
              disabled={createMutation.isPending}
            >
              {createMutation.isPending ? "جارٍ الإضافة..." : "إضافة"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

