import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import {
  studentRegistrationSchema,
  loginSchema,
  createStudentSchema,
} from "./validation";

export const appRouter = router({
  student: router({
    login: publicProcedure
      .input(loginSchema)
      .mutation(async ({ input }) => {
        const student = await db.getStudentByEmail(input.email);
        if (!student) {
          throw new Error("البريد الإلكتروني أو كلمة المرور غير صحيحة");
        }
        // في الإنتاج، يجب التحقق من كلمة المرور المشفرة
        return {
          token: "student-token-" + student.id,
          student,
        };
      }),
    register: publicProcedure
      .input(studentRegistrationSchema)
      .mutation(async ({ input }) => {
        const existingStudent = await db.getStudentByEmail(input.email);
        if (existingStudent) {
          throw new Error("البريد الإلكتروني مسجل مسبقاً");
        }
        const student = await db.createStudent(input);
        return {
          token: "student-token-" + student.id,
          student,
        };
      }),
    me: publicProcedure
      .input(z.object({ studentId: z.string() }))
      .query(async ({ input }) => {
        return await db.getStudent(input.studentId);
      }),
  }),
  system: systemRouter,

  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // إدارة الطلاب
  students: router({
    list: protectedProcedure.query(async () => {
      const { getAllStudents } = await import('./db');
      return await getAllStudents();
    }),
    create: protectedProcedure
      .input((data: any) => data)
      .mutation(async ({ input }) => {
        const { createStudent } = await import('./db');
        await createStudent(input);
        return { success: true };
      }),
    update: protectedProcedure
      .input((data: any) => data)
      .mutation(async ({ input }) => {
        const { updateStudent } = await import('./db');
        await updateStudent(input.id, input.data);
        return { success: true };
      }),
    delete: protectedProcedure
      .input((data: any) => data)
      .mutation(async ({ input }) => {
        const { deleteStudent } = await import('./db');
        await deleteStudent(input.id);
        return { success: true };
      }),
  }),

  // إدارة المعلمين
  teachers: router({
    list: protectedProcedure.query(async () => {
      const { getAllTeachers } = await import('./db');
      return await getAllTeachers();
    }),
    create: protectedProcedure
      .input((data: any) => data)
      .mutation(async ({ input }) => {
        const { createTeacher } = await import('./db');
        await createTeacher(input);
        return { success: true };
      }),
  }),

  // إدارة الدورات
  courses: router({
    list: protectedProcedure.query(async () => {
      const { getAllCourses } = await import('./db');
      return await getAllCourses();
    }),
    create: protectedProcedure
      .input((data: any) => data)
      .mutation(async ({ input }) => {
        const { createCourse } = await import('./db');
        await createCourse(input);
        return { success: true };
      }),
    update: protectedProcedure
      .input((data: any) => data)
      .mutation(async ({ input }) => {
        const { updateCourse } = await import('./db');
        await updateCourse(input.id, input.data);
        return { success: true };
      }),
  }),

  // إدارة الحصص المباشرة
  liveSessions: router({
    list: protectedProcedure.query(async () => {
      const { getAllLiveSessions } = await import('./db');
      return await getAllLiveSessions();
    }),
    create: protectedProcedure
      .input((data: any) => data)
      .mutation(async ({ input }) => {
        const { createLiveSession } = await import('./db');
        await createLiveSession(input);
        return { success: true };
      }),
  }),

  // إدارة الإنجازات
  achievements: router({
    list: protectedProcedure.query(async () => {
      const { getAllAchievements } = await import('./db');
      return await getAllAchievements();
    }),
    create: protectedProcedure
      .input((data: any) => data)
      .mutation(async ({ input }) => {
        const { createAchievement } = await import('./db');
        await createAchievement(input);
        return { success: true };
      }),
  }),

  // إدارة الشهادات
  certificates: router({
    list: protectedProcedure.query(async () => {
      const { getAllCertificates } = await import('./db');
      return await getAllCertificates();
    }),
    create: protectedProcedure
      .input((data: any) => data)
      .mutation(async ({ input }) => {
        const { createCertificate } = await import('./db');
        await createCertificate(input);
        return { success: true };
      }),
  }),

  // الإحصائيات
  stats: router({
    get: protectedProcedure.query(async () => {
      const { getStats } = await import('./db');
      return await getStats();
    }),
  }),
});

export type AppRouter = typeof appRouter;
