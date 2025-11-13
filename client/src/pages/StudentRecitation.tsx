import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { APP_LOGO } from "@/const";
import { 
  ArrowRight, 
  Mic, 
  Square,
  Play,
  AlertCircle,
  CheckCircle,
  XCircle,
  Volume2
} from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function StudentRecitation() {
  const [, setLocation] = useLocation();
  const [studentId, setStudentId] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [hasRecorded, setHasRecorded] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);

  useEffect(() => {
    const id = localStorage.getItem("studentId");
    if (!id) {
      setLocation("/student/login");
    } else {
      setStudentId(id);
    }
  }, [setLocation]);

  const handleStartRecording = () => {
    setIsRecording(true);
    setHasRecorded(false);
    setAnalysisResult(null);
    // محاكاة التسجيل
    setTimeout(() => {
      setIsRecording(false);
      setHasRecorded(true);
    }, 3000);
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    setHasRecorded(true);
  };

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    // محاكاة التحليل بالذكاء الاصطناعي
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalysisResult({
        score: 85,
        tajweed: {
          madd: { correct: true, note: "المد الطبيعي صحيح" },
          ghunnah: { correct: true, note: "الغنة واضحة ومناسبة" },
          waqf: { correct: false, note: "يجب التوقف عند نهاية الآية" },
          pronunciation: { correct: true, note: "النطق سليم" }
        },
        suggestions: [
          "انتبه للوقف عند نهاية الآيات",
          "حاول تحسين مخرج حرف الضاد",
          "أحسنت في تطبيق أحكام النون الساكنة"
        ]
      });
    }, 2000);
  };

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
                <h1 className="text-xl font-bold text-green-800">تصحيح التلاوة</h1>
                <p className="text-sm text-gray-600">تصحيح التلاوة بالذكاء الاصطناعي</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Recitation Mode Selection */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>اختر رواية القراءة</CardTitle>
            <CardDescription>
              اختر الرواية التي تريد التلاوة بها
            </CardDescription>
          </CardHeader>
          <CardContent className="flex gap-4">
            <Button
              variant="outline"
              className="flex-1 h-20 text-lg border-2 border-green-600 bg-green-50"
            >
              حفص عن عاصم
            </Button>
            <Button
              variant="outline"
              className="flex-1 h-20 text-lg"
            >
              ورش عن نافع
            </Button>
          </CardContent>
        </Card>

        {/* Recording Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>سجل تلاوتك</CardTitle>
            <CardDescription>
              اضغط على زر التسجيل وابدأ التلاوة
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Recording Button */}
            <div className="flex flex-col items-center justify-center py-8">
              {!isRecording && !hasRecorded && (
                <Button
                  size="lg"
                  className="h-32 w-32 rounded-full bg-green-700 hover:bg-green-800"
                  onClick={handleStartRecording}
                >
                  <Mic className="h-12 w-12" />
                </Button>
              )}

              {isRecording && (
                <div className="text-center">
                  <Button
                    size="lg"
                    className="h-32 w-32 rounded-full bg-red-600 hover:bg-red-700 animate-pulse"
                    onClick={handleStopRecording}
                  >
                    <Square className="h-12 w-12" />
                  </Button>
                  <p className="mt-4 text-lg font-semibold text-red-600">
                    جارٍ التسجيل...
                  </p>
                </div>
              )}

              {hasRecorded && !isRecording && (
                <div className="text-center space-y-4">
                  <div className="flex items-center justify-center gap-4">
                    <Button
                      size="lg"
                      variant="outline"
                      className="h-20 w-20 rounded-full"
                      onClick={() => alert("تشغيل التسجيل")}
                    >
                      <Play className="h-8 w-8" />
                    </Button>
                    <Button
                      size="lg"
                      className="h-20 w-20 rounded-full bg-green-700 hover:bg-green-800"
                      onClick={handleStartRecording}
                    >
                      <Mic className="h-8 w-8" />
                    </Button>
                  </div>
                  <Button
                    size="lg"
                    className="bg-blue-700 hover:bg-blue-800"
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                  >
                    {isAnalyzing ? "جارٍ التحليل..." : "تحليل التلاوة"}
                  </Button>
                </div>
              )}
            </div>

            {/* Analysis Progress */}
            {isAnalyzing && (
              <div className="space-y-2">
                <p className="text-center text-sm text-gray-600">
                  جارٍ تحليل التلاوة بالذكاء الاصطناعي...
                </p>
                <Progress value={60} className="h-2" />
              </div>
            )}
          </CardContent>
        </Card>

        {/* Analysis Results */}
        {analysisResult && (
          <div className="space-y-6">
            {/* Overall Score */}
            <Card className="border-2 border-green-600">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>نتيجة التحليل</span>
                  <Badge className="text-2xl px-6 py-2 bg-green-700">
                    {analysisResult.score}%
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Progress value={analysisResult.score} className="h-4" />
              </CardContent>
            </Card>

            {/* Tajweed Analysis */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Volume2 className="h-5 w-5 text-green-700" />
                  تحليل أحكام التجويد
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Madd */}
                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                  {analysisResult.tajweed.madd.correct ? (
                    <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0" />
                  ) : (
                    <XCircle className="h-6 w-6 text-red-600 flex-shrink-0" />
                  )}
                  <div className="flex-1">
                    <h4 className="font-semibold mb-1">المدود</h4>
                    <p className="text-sm text-gray-600">
                      {analysisResult.tajweed.madd.note}
                    </p>
                  </div>
                </div>

                {/* Ghunnah */}
                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                  {analysisResult.tajweed.ghunnah.correct ? (
                    <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0" />
                  ) : (
                    <XCircle className="h-6 w-6 text-red-600 flex-shrink-0" />
                  )}
                  <div className="flex-1">
                    <h4 className="font-semibold mb-1">الغنة</h4>
                    <p className="text-sm text-gray-600">
                      {analysisResult.tajweed.ghunnah.note}
                    </p>
                  </div>
                </div>

                {/* Waqf */}
                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                  {analysisResult.tajweed.waqf.correct ? (
                    <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0" />
                  ) : (
                    <XCircle className="h-6 w-6 text-red-600 flex-shrink-0" />
                  )}
                  <div className="flex-1">
                    <h4 className="font-semibold mb-1">الوقف والابتداء</h4>
                    <p className="text-sm text-gray-600">
                      {analysisResult.tajweed.waqf.note}
                    </p>
                  </div>
                </div>

                {/* Pronunciation */}
                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                  {analysisResult.tajweed.pronunciation.correct ? (
                    <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0" />
                  ) : (
                    <XCircle className="h-6 w-6 text-red-600 flex-shrink-0" />
                  )}
                  <div className="flex-1">
                    <h4 className="font-semibold mb-1">النطق والمخارج</h4>
                    <p className="text-sm text-gray-600">
                      {analysisResult.tajweed.pronunciation.note}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Suggestions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-blue-700" />
                  توصيات للتحسين
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {analysisResult.suggestions.map((suggestion: string, index: number) => (
                  <Alert key={index}>
                    <AlertDescription className="text-sm">
                      • {suggestion}
                    </AlertDescription>
                  </Alert>
                ))}
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}

