import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { APP_LOGO } from "@/const";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { CONTACT_INFO, CONTACT_LINKS } from "@shared/contact-config";
import { ArrowRight } from "lucide-react";

export default function StudentRegister() {
  const [, setLocation] = useLocation();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [age, setAge] = useState("");
  const [phone, setPhone] = useState("");
  const [department, setDepartment] = useState("حفظ القرآن");
  const [isLoading, setIsLoading] = useState(false);

  const registerMutation = trpc.student.register.useMutation({
    onSuccess: (data: any) => {
      toast.success("تم إنشاء الحساب بنجاح");
      localStorage.setItem("studentToken", data.token);
      localStorage.setItem("studentId", data.student.id);
      setLocation("/student/dashboard");
    },
    onError: (error: any) => {
      toast.error(error.message || "فشل إنشاء الحساب");
      setIsLoading(false);
    },
  });

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    registerMutation.mutate({
      name,
      email,
      password,
      age: age ? parseInt(age) : 18,
      phone,
      department: department as "quran" | "sharia" | "special",
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-amber-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center space-y-4">
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4"
            onClick={() => setLocation("/student/login")}
          >
            <ArrowRight className="h-5 w-5" />
          </Button>
          <div className="flex justify-center">
            <img src={APP_LOGO} alt="شعار المعهد" className="h-24 w-24 object-contain" />
          </div>
          <CardTitle className="text-2xl font-bold text-green-800">
            إنشاء حساب جديد
          </CardTitle>
          <CardDescription className="text-base">
            انضم إلى معهد الجيل الصاعد
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">الاسم الكامل *</Label>
              <Input
                id="name"
                type="text"
                placeholder="أدخل اسمك الكامل"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">البريد الإلكتروني *</Label>
              <Input
                id="email"
                type="email"
                placeholder="student@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                dir="ltr"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">كلمة المرور *</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                dir="ltr"
              />
              <p className="text-xs text-gray-500">يجب أن تكون 6 أحرف على الأقل</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="age">العمر</Label>
                <Input
                  id="age"
                  type="number"
                  placeholder="18"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  min="5"
                  max="100"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">رقم الهاتف</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+222 12345678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  dir="ltr"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="department">القسم</Label>
              <Select value={department} onValueChange={setDepartment}>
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

            <Button
              type="submit"
              className="w-full bg-green-700 hover:bg-green-800"
              disabled={isLoading}
            >
              {isLoading ? "جارٍ إنشاء الحساب..." : "إنشاء الحساب"}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <Button
              variant="link"
              className="text-green-700"
              onClick={() => setLocation("/student/login")}
            >
              لديك حساب بالفعل؟ سجل دخول
            </Button>
          </div>

          <div className="mt-8 pt-6 border-t text-center space-y-2">
            <p className="text-sm text-gray-600">الدعم الفني</p>
            <p className="text-sm">
              <a href={CONTACT_LINKS.email} className="text-green-700 hover:underline">
                {CONTACT_INFO.email}
              </a>
            </p>
            <p className="text-sm">
              <a href={CONTACT_LINKS.phone} className="text-green-700 hover:underline">
                {CONTACT_INFO.phone}
              </a>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

