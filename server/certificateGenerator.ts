import { generateImage } from "./_core/imageGeneration";

export interface CertificateData {
  studentName: string;
  courseName: string;
  qiraahType?: string;
  grade: number;
  certificateNumber: string;
  issuedDate: Date;
}

/**
 * توليد شهادة رسمية باستخدام الذكاء الاصطناعي
 */
export async function generateCertificate(data: CertificateData): Promise<string> {
  const { studentName, courseName, qiraahType, grade, certificateNumber, issuedDate } = data;

  // تنسيق التاريخ بالعربية
  const formattedDate = issuedDate.toLocaleDateString('ar-SA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  // إنشاء prompt لتوليد الشهادة
  const prompt = `
تصميم شهادة رسمية احترافية باللغة العربية بالمواصفات التالية:

**معلومات الشهادة:**
- اسم المعهد: معهد الجيل الصاعد لتعليم القرآن والعلوم الشرعية
- اسم الطالب: ${studentName}
- اسم الدورة: ${courseName}
${qiraahType ? `- نوع القراءة: ${qiraahType}` : ''}
- الدرجة: ${grade}%
- رقم الشهادة: ${certificateNumber}
- تاريخ الإصدار: ${formattedDate}

**المواصفات التصميمية:**
- خلفية أنيقة بألوان الأخضر والذهبي (ألوان المعهد)
- إطار زخرفي إسلامي تقليدي
- شعار المعهد في الأعلى
- خط عربي جميل وواضح
- ختم رسمي وتوقيع المدير
- زخارف هندسية إسلامية في الأركان
- تصميم احترافي يليق بشهادة قرآنية

التصميم يجب أن يكون:
- أفقي (landscape orientation)
- بجودة عالية
- مناسب للطباعة بحجم A4
- يعكس الهوية الإسلامية والأصالة
`;

  try {
    // توليد الشهادة باستخدام AI
    const { url } = await generateImage({ prompt });
    if (!url) throw new Error('فشل توليد الشهادة');
    return url;
  } catch (error) {
    console.error('فشل توليد الشهادة:', error);
    throw new Error('فشل توليد الشهادة');
  }
}

/**
 * توليد شارة/وسام إنجاز
 */
export async function generateBadge(
  title: string,
  description: string,
  type: 'medal' | 'trophy' | 'badge'
): Promise<string> {
  const typeMapping = {
    medal: 'ميدالية',
    trophy: 'كأس',
    badge: 'شارة',
  };

  const prompt = `
تصميم ${typeMapping[type]} إنجاز احترافية بالمواصفات التالية:

**معلومات الإنجاز:**
- العنوان: ${title}
- الوصف: ${description}

**المواصفات التصميمية:**
- تصميم ${typeMapping[type]} ذهبية فاخرة
- ألوان الأخضر والذهبي (ألوان المعهد)
- زخارف إسلامية أنيقة
- أيقونة مميزة في المنتصف
- النص بخط عربي جميل
- تأثيرات لامعة وبريق
- خلفية شفافة (PNG)
- مناسبة للعرض في التطبيق

التصميم يجب أن يكون:
- مربع الشكل (512x512 pixels)
- بجودة عالية
- جذاب وملفت للنظر
- يعكس قيمة الإنجاز
`;

  try {
    const { url } = await generateImage({ prompt });
    if (!url) throw new Error('فشل توليد الشارة');
    return url;
  } catch (error) {
    console.error('فشل توليد الشارة:', error);
    throw new Error('فشل توليد الشارة');
  }
}

