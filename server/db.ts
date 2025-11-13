import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.id) {
    throw new Error("User ID is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      id: user.id,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role === undefined) {
      if (user.id === ENV.ownerId) {
        user.role = 'admin';
        values.role = 'admin';
        updateSet.role = 'admin';
      }
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUser(id: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.id, id)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ========== الطلاب ==========
export async function getAllStudents() {
  const db = await getDb();
  if (!db) return [];
  const { students } = await import('../drizzle/schema');
  return await db.select().from(students);
}

export async function getStudentById(id: string) {
  const db = await getDb();
  if (!db) return undefined;
  const { students } = await import('../drizzle/schema');
  const { eq } = await import('drizzle-orm');
  const result = await db.select().from(students).where(eq(students.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getStudentByEmail(email: string) {
  const db = await getDb();
  if (!db) return undefined;
  const { students } = await import('../drizzle/schema');
  const { eq } = await import('drizzle-orm');
  const result = await db.select().from(students).where(eq(students.email, email)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getStudent(id: string) {
  return await getStudentById(id);
}

export async function createStudent(student: any) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  const { students } = await import('../drizzle/schema');
  const id = student.id || `student_${Date.now()}`;
  await db.insert(students).values({ ...student, id });
  return { id, ...student };
}

export async function updateStudent(id: string, data: any) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  const { students } = await import('../drizzle/schema');
  const { eq } = await import('drizzle-orm');
  await db.update(students).set(data).where(eq(students.id, id));
}

export async function deleteStudent(id: string) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  const { students } = await import('../drizzle/schema');
  const { eq } = await import('drizzle-orm');
  await db.delete(students).where(eq(students.id, id));
}

// ========== المعلمين ==========
export async function getAllTeachers() {
  const db = await getDb();
  if (!db) return [];
  const { teachers } = await import('../drizzle/schema');
  return await db.select().from(teachers);
}

export async function createTeacher(teacher: any) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  const { teachers } = await import('../drizzle/schema');
  await db.insert(teachers).values(teacher);
}

// ========== الدورات ==========
export async function getAllCourses() {
  const db = await getDb();
  if (!db) return [];
  const { courses } = await import('../drizzle/schema');
  return await db.select().from(courses);
}

export async function getCourseById(id: string) {
  const db = await getDb();
  if (!db) return undefined;
  const { courses } = await import('../drizzle/schema');
  const { eq } = await import('drizzle-orm');
  const result = await db.select().from(courses).where(eq(courses.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createCourse(course: any) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  const { courses } = await import('../drizzle/schema');
  await db.insert(courses).values(course);
}

export async function updateCourse(id: string, data: any) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  const { courses } = await import('../drizzle/schema');
  const { eq } = await import('drizzle-orm');
  await db.update(courses).set(data).where(eq(courses.id, id));
}

// ========== الدروس ==========
export async function getLessonsByCourseId(courseId: string) {
  const db = await getDb();
  if (!db) return [];
  const { lessons } = await import('../drizzle/schema');
  const { eq } = await import('drizzle-orm');
  return await db.select().from(lessons).where(eq(lessons.courseId, courseId));
}

export async function createLesson(lesson: any) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  const { lessons } = await import('../drizzle/schema');
  await db.insert(lessons).values(lesson);
}

// ========== الحصص المباشرة ==========
export async function getAllLiveSessions() {
  const db = await getDb();
  if (!db) return [];
  const { liveSessions } = await import('../drizzle/schema');
  return await db.select().from(liveSessions);
}

export async function createLiveSession(session: any) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  const { liveSessions } = await import('../drizzle/schema');
  await db.insert(liveSessions).values(session);
}

// ========== الإنجازات ==========
export async function getAllAchievements() {
  const db = await getDb();
  if (!db) return [];
  const { achievements } = await import('../drizzle/schema');
  return await db.select().from(achievements);
}

export async function createAchievement(achievement: any) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  const { achievements } = await import('../drizzle/schema');
  await db.insert(achievements).values(achievement);
}

// ========== الشهادات ==========
export async function getAllCertificates() {
  const db = await getDb();
  if (!db) return [];
  const { certificates } = await import('../drizzle/schema');
  return await db.select().from(certificates);
}

export async function createCertificate(certificate: any) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  const { certificates } = await import('../drizzle/schema');
  await db.insert(certificates).values(certificate);
}

// ========== الإحصائيات ==========
export async function getStats() {
  const db = await getDb();
  if (!db) return { totalStudents: 0, totalCourses: 0, totalTeachers: 0, totalCertificates: 0 };
  
  const { students, courses, teachers, certificates } = await import('../drizzle/schema');
  const { count } = await import('drizzle-orm');
  
  const [studentsCount] = await db.select({ count: count() }).from(students);
  const [coursesCount] = await db.select({ count: count() }).from(courses);
  const [teachersCount] = await db.select({ count: count() }).from(teachers);
  const [certificatesCount] = await db.select({ count: count() }).from(certificates);
  
  return {
    totalStudents: studentsCount.count,
    totalCourses: coursesCount.count,
    totalTeachers: teachersCount.count,
    totalCertificates: certificatesCount.count,
  };
}
