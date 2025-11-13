import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import StudentLogin from "@/pages/StudentLogin";
import StudentDashboard from "@/pages/StudentDashboard";
import StudentCourses from "@/pages/StudentCourses";
import StudentRecitation from "@/pages/StudentRecitation";
import StudentAchievements from "@/pages/StudentAchievements";
import StudentRegister from "@/pages/StudentRegister";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Courses from "./pages/Courses";
import Certificates from "./pages/Certificates";
import Achievements from "./pages/Achievements";
import Support from "./pages/Support";
import Header from "./components/Header";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <>
      <Header />
      <Switch>
        <Route path={"/"} component={Dashboard} />
        <Route path={"/dashboard"} component={Dashboard} />
        <Route path="/students" component={Students} />
        <Route path="/courses" component={Courses} />
        <Route path="/certificates" component={Certificates} />
        <Route path="/achievements" component={Achievements} />
        <Route path="/support" component={Support} />
        <Route path="/student/login" component={StudentLogin} />
        <Route path="/student/dashboard" component={StudentDashboard} />
        <Route path="/student/courses" component={StudentCourses} />
        <Route path="/student/recitation" component={StudentRecitation} />
        <Route path="/student/achievements" component={StudentAchievements} />
        <Route path="/student/register" component={StudentRegister} />
        <Route path={"/404"} component={NotFound} />
        {/* Final fallback route */}
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;

