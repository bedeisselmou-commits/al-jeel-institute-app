import { Link } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { trpc } from "@/lib/trpc";
import { LogOut, User } from "lucide-react";

export default function Header() {
  const { user, isAuthenticated } = useAuth();
  const logoutMutation = trpc.auth.logout.useMutation();

  const handleLogout = async () => {
    await logoutMutation.mutateAsync();
    window.location.href = "/";
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <img
              src="/logo.jpg"
              alt="معهد الجيل الصاعد"
              className="h-12 w-12 object-contain"
            />
            <div className="flex flex-col">
              <span className="font-bold text-lg text-primary">
                معهد الجيل الصاعد
              </span>
              <span className="text-xs text-muted-foreground">
                لتعليم القرآن والعلوم الشرعية
              </span>
            </div>
          </a>
        </Link>

        <nav className="flex items-center gap-6">
          <Link href="/dashboard">
            <a className="text-sm font-medium hover:text-primary transition-colors">
              لوحة التحكم
            </a>
          </Link>
          <Link href="/students">
            <a className="text-sm font-medium hover:text-primary transition-colors">
              الطلاب
            </a>
          </Link>
          <Link href="/courses">
            <a className="text-sm font-medium hover:text-primary transition-colors">
              الدورات
            </a>
          </Link>
          <Link href="/certificates">
            <a className="text-sm font-medium hover:text-primary transition-colors">
              الشهادات
            </a>
          </Link>
          <Link href="/achievements">
            <a className="text-sm font-medium hover:text-primary transition-colors">
              الإنجازات
            </a>
          </Link>
          <Link href="/support">
            <a className="text-sm font-medium hover:text-primary transition-colors">
              الدعم الفني
            </a>
          </Link>

          {isAuthenticated && user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-2">
                  <User className="h-4 w-4" />
                  <span>{user.name || "المدير"}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>حسابي</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="ml-2 h-4 w-4" />
                  تسجيل الخروج
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : null}
        </nav>
      </div>
    </header>
  );
}

