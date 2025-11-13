import { drizzle } from 'drizzle-orm/mysql2';
import { students, teachers, courses, achievements, certificates, liveSessions } from '../drizzle/schema';

const db = drizzle(process.env.DATABASE_URL!);

async function seedData() {
  console.log('🌱 بدء إضافة البيانات التجريبية...');

  // إضافة طلاب تجريبيين
  const sampleStudents = [
    {
      id: 'student-1',
      name: 'محمد أحمد',
      age: 15,
      department: 'حفظ القرآن',
      phone: '+222 12345678',
      email: 'mohamed@example.com',
      isActive: true,
      subscriptionEndDate: new Date('2025-12-31'),
      createdAt: new Date(),
    },
    {
      id: 'student-2',
      name: 'فاطمة علي',
      age: 14,
      department: 'العلوم الشرعية',
      phone: '+222 23456789',
      email: 'fatima@example.com',
      isActive: true,
      subscriptionEndDate: new Date('2025-11-30'),
      createdAt: new Date(),
    },
    {
      id: 'student-3',
      name: 'عمر حسن',
      age: 16,
      department: 'حفظ القرآن',
      phone: '+222 34567890',
      email: 'omar@example.com',
      isActive: true,
      subscriptionEndDate: new Date('2026-01-31'),
      createdAt: new Date(),
    },
    {
      id: 'student-4',
      name: 'عائشة محمود',
      age: 13,
      department: 'الدورات الخاصة',
      phone: '+222 45678901',
      email: 'aisha@example.com',
      isActive: true,
      subscriptionEndDate: new Date('2025-10-31'),
      createdAt: new Date(),
    },
    {
      id: 'student-5',
      name: 'يوسف إبراهيم',
      age: 17,
      department: 'العلوم الشرعية',
      phone: '+222 56789012',
      email: 'youssef@example.com',
      isActive: true,
      subscriptionEndDate: new Date('2025-12-15'),
      createdAt: new Date(),
    },
  ];

  await db.insert(students).values(sampleStudents);
  console.log('✅ تم إضافة 5 طلاب');

  // إضافة معلمين تجريبيين
  const sampleTeachers = [
    {
      id: 'teacher-1',
      name: 'الشيخ عبد الله المختار',
      email: 'abdullah@institute.com',
      phone: '+222 11111111',
      specialization: 'القراءات القرآنية',
      isActive: true,
      createdAt: new Date(),
    },
    {
      id: 'teacher-2',
      name: 'الشيخة خديجة بنت محمد',
      email: 'khadija@institute.com',
      phone: '+222 22222222',
      specialization: 'التجويد وأحكام التلاوة',
      isActive: true,
      createdAt: new Date(),
    },
    {
      id: 'teacher-3',
      name: 'الشيخ أحمد ولد محمد',
      email: 'ahmed@institute.com',
      phone: '+222 33333333',
      specialization: 'الفقه والحديث',
      isActive: true,
      createdAt: new Date(),
    },
  ];

  await db.insert(teachers).values(sampleTeachers);
  console.log('✅ تم إضافة 3 معلمين');

  // إضافة دورات تجريبية
  const sampleCourses = [
    {
      id: 'course-1',
      title: 'تحفيظ جزء عمّ',
      description: 'دورة متكاملة لحفظ جزء عمّ بالتجويد الصحيح',
      department: 'حفظ القرآن',
      totalLessons: 30,
      duration: 1800,
      level: 'مبتدئ',
      instructorId: 'teacher-1',
      instructorName: 'الشيخ عبد الله المختار',
      isActive: true,
      createdAt: new Date(),
    },
    {
      id: 'course-2',
      title: 'أحكام التجويد',
      description: 'تعلم أحكام التجويد بطريقة عملية وسهلة',
      department: 'العلوم الشرعية',
      totalLessons: 20,
      duration: 1200,
      level: 'متوسط',
      instructorId: 'teacher-2',
      instructorName: 'الشيخة خديجة بنت محمد',
      isActive: true,
      createdAt: new Date(),
    },
    {
      id: 'course-3',
      title: 'رواية ورش عن نافع',
      description: 'دورة متخصصة في رواية ورش عن نافع من طريق الأزرق',
      department: 'حفظ القرآن',
      totalLessons: 40,
      duration: 2400,
      level: 'متقدم',
      instructorId: 'teacher-1',
      instructorName: 'الشيخ عبد الله المختار',
      isActive: true,
      createdAt: new Date(),
    },
    {
      id: 'course-4',
      title: 'الفقه الميسر',
      description: 'مبادئ الفقه الإسلامي بأسلوب مبسط',
      department: 'العلوم الشرعية',
      totalLessons: 25,
      duration: 1500,
      level: 'مبتدئ',
      instructorId: 'teacher-3',
      instructorName: 'الشيخ أحمد ولد محمد',
      isActive: true,
      createdAt: new Date(),
    },
  ];

  await db.insert(courses).values(sampleCourses);
  console.log('✅ تم إضافة 4 دورات');

  // إضافة إنجازات تجريبية
  const sampleAchievements = [
    {
      id: 'achievement-1',
      title: 'خاتم جزء عمّ',
      description: 'إتمام حفظ جزء عمّ كاملاً',
      icon: '🏅',
      type: 'medal',
      pointsRequired: 100,
      category: 'حفظ',
      createdAt: new Date(),
    },
    {
      id: 'achievement-2',
      title: 'متفوق في التجويد',
      description: 'اجتياز اختبار التجويد بدرجة 90% أو أكثر',
      icon: '🏆',
      type: 'trophy',
      pointsRequired: 150,
      category: 'تجويد',
      createdAt: new Date(),
    },
    {
      id: 'achievement-3',
      title: 'طالب متميز',
      description: 'تحقيق درجات عالية في جميع الاختبارات',
      icon: '🎖️',
      type: 'badge',
      pointsRequired: 200,
      category: 'تميز',
      createdAt: new Date(),
    },
  ];

  await db.insert(achievements).values(sampleAchievements);
  console.log('✅ تم إضافة 3 إنجازات');

  // إضافة شهادات تجريبية
  const sampleCertificates = [
    {
      id: 'cert-1',
      studentId: 'student-1',
      studentName: 'محمد أحمد',
      courseId: 'course-1',
      courseName: 'تحفيظ جزء عمّ',
      qiraahType: 'حفص عن عاصم',
      grade: 95,
      certificateNumber: 'CERT-2025-001',
      isVerified: true,
      issuedDate: new Date(),
    },
    {
      id: 'cert-2',
      studentId: 'student-2',
      studentName: 'فاطمة علي',
      courseId: 'course-2',
      courseName: 'أحكام التجويد',
      qiraahType: 'حفص عن عاصم',
      grade: 92,
      certificateNumber: 'CERT-2025-002',
      isVerified: true,
      issuedDate: new Date(),
    },
  ];

  await db.insert(certificates).values(sampleCertificates);
  console.log('✅ تم إضافة 2 شهادة');

  // إضافة حصص مباشرة تجريبية
  const sampleLiveSessions = [
    {
      id: 'session-1',
      title: 'حصة تجويد مباشرة',
      description: 'شرح أحكام المدود',
      teacherId: 'teacher-2',
      teacherName: 'الشيخة خديجة بنت محمد',
      scheduledTime: new Date('2025-10-25 16:00:00'),
      duration: 60,
      meetingLink: 'https://zoom.us/j/123456789',
      maxStudents: 50,
      status: 'scheduled',
      createdAt: new Date(),
    },
    {
      id: 'session-2',
      title: 'حصة حفظ القرآن',
      description: 'مراجعة سورة الملك',
      teacherId: 'teacher-1',
      teacherName: 'الشيخ عبد الله المختار',
      scheduledTime: new Date('2025-10-26 17:00:00'),
      duration: 90,
      meetingLink: 'https://zoom.us/j/987654321',
      maxStudents: 30,
      status: 'scheduled',
      createdAt: new Date(),
    },
  ];

  await db.insert(liveSessions).values(sampleLiveSessions);
  console.log('✅ تم إضافة 2 حصة مباشرة');

  console.log('🎉 تم إضافة جميع البيانات التجريبية بنجاح!');
}

seedData()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error('❌ خطأ في إضافة البيانات:', error);
    process.exit(1);
  });

