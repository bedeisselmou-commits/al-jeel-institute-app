import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { APP_LOGO } from "@/const";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { CONTACT_INFO, CONTACT_LINKS } from "@shared/contact-config";

export default function StudentLogin() {
  const [, setLocation] = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const loginMutation = trpc.student.login.useMutation({
    onSuccess: (data: any) => {
      toast.success("تم تسجيل الدخول بنجاح");
      localStorage.setItem("studentToken", data.token);
      localStorage.setItem("studentId", data.student.id);
      setLocation("/student/dashboard");
    },
    onError: (error: any) => {
      toast.error(error.message || "فشل تسجيل الدخول");
      setIsLoading(false);
    },
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    loginMutation.mutate({ email, password });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-amber-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <img src={APP_LOGO} alt="شعار المعهد" className="h-24 w-24 object-contain" />
          </div>
          <CardTitle className="text-2xl font-bold text-green-800">
            تسجيل دخول الطالب
          </CardTitle>
          <CardDescription className="text-base">
            معهد الجيل الصاعد لتعليم القرآن والعلوم الشرعية
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">البريد الإلكتروني</Label>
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
              <Label htmlFor="password">كلمة المرور</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                dir="ltr"
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-green-700 hover:bg-green-800"
              disabled={isLoading}
            >
              {isLoading ? "جارٍ تسجيل الدخول..." : "تسجيل الدخول"}
            </Button>
          </form>

          <div className="mt-6 text-center space-y-2">
            <Button
              variant="link"
              className="text-green-700"
              onClick={() => setLocation("/student/register")}
            >
              ليس لديك حساب؟ سجل الآن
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
            <p className="text-sm text-gray-600 mt-4">إدارة المعهد</p>
            <p className="text-sm">
              <a href={CONTACT_LINKS.whatsapp} className="text-green-700 hover:underline">
                واتساب: {CONTACT_INFO.phone}
              </a>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

