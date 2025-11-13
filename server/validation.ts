import { z } from "zod";
import DOMPurify from "isomorphic-dompurify";

/**
 * Validation schemas للتحقق من المدخلات
 * وحماية من هجمات XSS و SQL Injection
 */

// Helper function لتنظيف المدخلات من XSS
export function sanitizeInput(input: string): string {
  return DOMPurify.sanitize(input, { ALLOWED_TAGS: [] });
}

// Validation للبريد الإلكتروني
export const emailSchema = z
  .string()
  .min(1, "البريد الإلكتروني مطلوب")
  .email("صيغة البريد الإلكتروني غير صحيحة")
  .max(320, "البريد الإلكتروني طويل جداً")
  .transform(sanitizeInput);

// Validation لكلمة المرور
export const passwordSchema = z
  .string()
  .min(8, "كلمة المرور يجب أن تكون 8 أحرف على الأقل")
  .max(100, "كلمة المرور طويلة جداً")
  .regex(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
    "كلمة المرور يجب أن تحتوي على حرف كبير وحرف صغير ورقم"
  );

// Validation للاسم
export const nameSchema = z
  .string()
  .min(2, "الاسم يجب أن يكون حرفين على الأقل")
  .max(100, "الاسم طويل جداً")
  .regex(/^[\u0600-\u06FFa-zA-Z\s]+$/, "الاسم يجب أن يحتوي على أحرف فقط")
  .transform(sanitizeInput);

// Validation لرقم الهاتف (موريتانيا)
export const phoneSchema = z
  .string()
  .regex(
    /^(\+222|222)?[0-9]{8}$/,
    "رقم الهاتف يجب أن يكون بصيغة موريتانية صحيحة"
  )
  .transform(sanitizeInput);

// Validation للعمر
export const ageSchema = z
  .number()
  .int("العمر يجب أن يكون رقماً صحيحاً")
  .min(5, "العمر يجب أن يكون 5 سنوات على الأقل")
  .max(100, "العمر يجب أن يكون أقل من 100 سنة");

// Validation للقسم
export const departmentSchema = z.enum(["quran", "sharia", "special"], {
  message: "القسم غير صحيح",
});

// Schema لتسجيل طالب جديد
export const studentRegistrationSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  password: passwordSchema,
  phone: phoneSchema,
  age: ageSchema,
  department: departmentSchema,
});

// Schema لتسجيل الدخول
export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "كلمة المرور مطلوبة"),
});

// Schema لإنشاء طالب من لوحة الإدارة
export const createStudentSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  phone: phoneSchema,
  age: ageSchema,
  department: departmentSchema,
});

// Schema لإنشاء دورة
export const createCourseSchema = z.object({
  title: z.string().min(3, "العنوان يجب أن يكون 3 أحرف على الأقل").max(200).transform(sanitizeInput),
  description: z.string().min(10, "الوصف يجب أن يكون 10 أحرف على الأقل").max(1000).transform(sanitizeInput),
  instructor: z.string().min(2).max(100).transform(sanitizeInput),
  duration: z.number().int().min(1).max(1000),
  price: z.number().min(0).max(1000000),
  level: z.enum(["beginner", "intermediate", "advanced"]),
});

// Schema لإنشاء حصة
export const createSessionSchema = z.object({
  courseId: z.number().int().positive(),
  title: z.string().min(3).max(200).transform(sanitizeInput),
  date: z.string().datetime(),
  duration: z.number().int().min(15).max(480),
  meetingLink: z.string().url("رابط الاجتماع غير صحيح").optional(),
});

// Types المستخرجة من Schemas
export type StudentRegistration = z.infer<typeof studentRegistrationSchema>;
export type Login = z.infer<typeof loginSchema>;
export type CreateStudent = z.infer<typeof createStudentSchema>;
export type CreateCourse = z.infer<typeof createCourseSchema>;
export type CreateSession = z.infer<typeof createSessionSchema>;

