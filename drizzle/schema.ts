import { mysqlEnum, mysqlTable, text, timestamp, varchar, int, boolean, datetime } from "drizzle-orm/mysql-core";

/**
 * جدول المستخدمين الأساسي
 */
export const users = mysqlTable("users", {
  id: varchar("id", { length: 64 }).primaryKey(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * جدول الطلاب
 */
export const students = mysqlTable("students", {
  id: varchar("id", { length: 64 }).primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  age: int("age").notNull(),
  department: varchar("department", { length: 100 }).notNull(),
  phone: varchar("phone", { length: 20 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  photoUrl: text("photoUrl"),
  isActive: boolean("isActive").default(true).notNull(),
  subscriptionEndDate: datetime("subscriptionEndDate"),
  createdAt: timestamp("createdAt").defaultNow(),
  lastLogin: timestamp("lastLogin"),
});

export type Student = typeof students.$inferSelect;
export type InsertStudent = typeof students.$inferInsert;

/**
 * جدول المعلمين
 */
export const teachers = mysqlTable("teachers", {
  id: varchar("id", { length: 64 }).primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 20 }).notNull(),
  specialization: varchar("specialization", { length: 255 }).notNull(),
  photoUrl: text("photoUrl"),
  isActive: boolean("isActive").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow(),
});

export type Teacher = typeof teachers.$inferSelect;
export type InsertTeacher = typeof teachers.$inferInsert;

/**
 * جدول الدورات
 */
export const courses = mysqlTable("courses", {
  id: varchar("id", { length: 64 }).primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description").notNull(),
  department: varchar("department", { length: 100 }).notNull(),
  imageUrl: text("imageUrl"),
  totalLessons: int("totalLessons").notNull().default(0),
  duration: int("duration").notNull().default(0), // بالدقائق
  level: varchar("level", { length: 50 }).notNull().default("مبتدئ"),
  instructorId: varchar("instructorId", { length: 64 }).notNull(),
  instructorName: varchar("instructorName", { length: 255 }).notNull(),
  isActive: boolean("isActive").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow(),
});

export type Course = typeof courses.$inferSelect;
export type InsertCourse = typeof courses.$inferInsert;

/**
 * جدول الدروس
 */
export const lessons = mysqlTable("lessons", {
  id: varchar("id", { length: 64 }).primaryKey(),
  courseId: varchar("courseId", { length: 64 }).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description").notNull(),
  type: varchar("type", { length: 50 }).notNull(), // video, audio, pdf, text
  contentUrl: text("contentUrl"),
  order: int("order").notNull().default(0),
  duration: int("duration").notNull().default(0), // بالدقائق
  isFree: boolean("isFree").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow(),
});

export type Lesson = typeof lessons.$inferSelect;
export type InsertLesson = typeof lessons.$inferInsert;

/**
 * جدول الحصص المباشرة
 */
export const liveSessions = mysqlTable("liveSessions", {
  id: varchar("id", { length: 64 }).primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  teacherId: varchar("teacherId", { length: 64 }).notNull(),
  teacherName: varchar("teacherName", { length: 255 }).notNull(),
  scheduledTime: datetime("scheduledTime").notNull(),
  duration: int("duration").notNull().default(60), // بالدقائق
  meetingLink: text("meetingLink").notNull(),
  recordingUrl: text("recordingUrl"),
  maxStudents: int("maxStudents").default(50),
  status: varchar("status", { length: 50 }).notNull().default("scheduled"), // scheduled, live, completed, cancelled
  createdAt: timestamp("createdAt").defaultNow(),
});

export type LiveSession = typeof liveSessions.$inferSelect;
export type InsertLiveSession = typeof liveSessions.$inferInsert;

/**
 * جدول الإنجازات
 */
export const achievements = mysqlTable("achievements", {
  id: varchar("id", { length: 64 }).primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description").notNull(),
  icon: varchar("icon", { length: 255 }).notNull(),
  type: varchar("type", { length: 50 }).notNull(), // badge, medal, trophy
  pointsRequired: int("pointsRequired").notNull().default(0),
  category: varchar("category", { length: 100 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow(),
});

export type Achievement = typeof achievements.$inferSelect;
export type InsertAchievement = typeof achievements.$inferInsert;

/**
 * جدول إنجازات الطلاب
 */
export const studentAchievements = mysqlTable("studentAchievements", {
  id: varchar("id", { length: 64 }).primaryKey(),
  studentId: varchar("studentId", { length: 64 }).notNull(),
  achievementId: varchar("achievementId", { length: 64 }).notNull(),
  earnedAt: timestamp("earnedAt").defaultNow(),
  pointsEarned: int("pointsEarned").notNull().default(0),
});

export type StudentAchievement = typeof studentAchievements.$inferSelect;
export type InsertStudentAchievement = typeof studentAchievements.$inferInsert;

/**
 * جدول الشهادات
 */
export const certificates = mysqlTable("certificates", {
  id: varchar("id", { length: 64 }).primaryKey(),
  studentId: varchar("studentId", { length: 64 }).notNull(),
  studentName: varchar("studentName", { length: 255 }).notNull(),
  courseId: varchar("courseId", { length: 64 }).notNull(),
  courseName: varchar("courseName", { length: 255 }).notNull(),
  qiraahType: varchar("qiraahType", { length: 100 }),
  grade: int("grade").notNull(), // نستخدم int بدلاً من decimal (مثلاً: 95 بدلاً من 95.5)
  certificateNumber: varchar("certificateNumber", { length: 100 }).notNull(),
  pdfUrl: text("pdfUrl"),
  isVerified: boolean("isVerified").default(true).notNull(),
  issuedDate: timestamp("issuedDate").defaultNow(),
});

export type Certificate = typeof certificates.$inferSelect;
export type InsertCertificate = typeof certificates.$inferInsert;

/**
 * جدول تقدم الطلاب
 */
export const studentProgress = mysqlTable("studentProgress", {
  id: varchar("id", { length: 64 }).primaryKey(),
  studentId: varchar("studentId", { length: 64 }).notNull(),
  courseId: varchar("courseId", { length: 64 }).notNull(),
  completedLessons: int("completedLessons").notNull().default(0),
  totalPoints: int("totalPoints").notNull().default(0),
  lastActivity: timestamp("lastActivity").defaultNow(),
  completedAt: timestamp("completedAt"),
});

export type StudentProgress = typeof studentProgress.$inferSelect;
export type InsertStudentProgress = typeof studentProgress.$inferInsert;

/**
 * جدول الاشتراكات والدفع
 */
export const subscriptions = mysqlTable("subscriptions", {
  id: varchar("id", { length: 64 }).primaryKey(),
  studentId: varchar("studentId", { length: 64 }).notNull(),
  amount: int("amount").notNull(), // بالسنت لتجنب decimal
  currency: varchar("currency", { length: 10 }).notNull().default("MRU"),
  paymentMethod: varchar("paymentMethod", { length: 50 }).notNull(), // bankily, masravi, card
  status: varchar("status", { length: 50 }).notNull().default("pending"), // pending, completed, failed
  startDate: datetime("startDate").notNull(),
  endDate: datetime("endDate").notNull(),
  autoRenew: boolean("autoRenew").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow(),
});

export type Subscription = typeof subscriptions.$inferSelect;
export type InsertSubscription = typeof subscriptions.$inferInsert;

