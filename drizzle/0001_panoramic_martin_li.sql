CREATE TABLE `achievements` (
	`id` varchar(64) NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text NOT NULL,
	`icon` varchar(255) NOT NULL,
	`type` varchar(50) NOT NULL,
	`pointsRequired` int NOT NULL DEFAULT 0,
	`category` varchar(100) NOT NULL,
	`createdAt` timestamp DEFAULT (now()),
	CONSTRAINT `achievements_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `certificates` (
	`id` varchar(64) NOT NULL,
	`studentId` varchar(64) NOT NULL,
	`studentName` varchar(255) NOT NULL,
	`courseId` varchar(64) NOT NULL,
	`courseName` varchar(255) NOT NULL,
	`qiraahType` varchar(100),
	`grade` int NOT NULL,
	`certificateNumber` varchar(100) NOT NULL,
	`pdfUrl` text,
	`isVerified` boolean NOT NULL DEFAULT true,
	`issuedDate` timestamp DEFAULT (now()),
	CONSTRAINT `certificates_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `courses` (
	`id` varchar(64) NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text NOT NULL,
	`department` varchar(100) NOT NULL,
	`imageUrl` text,
	`totalLessons` int NOT NULL DEFAULT 0,
	`duration` int NOT NULL DEFAULT 0,
	`level` varchar(50) NOT NULL DEFAULT 'مبتدئ',
	`instructorId` varchar(64) NOT NULL,
	`instructorName` varchar(255) NOT NULL,
	`isActive` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp DEFAULT (now()),
	CONSTRAINT `courses_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `lessons` (
	`id` varchar(64) NOT NULL,
	`courseId` varchar(64) NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text NOT NULL,
	`type` varchar(50) NOT NULL,
	`contentUrl` text,
	`order` int NOT NULL DEFAULT 0,
	`duration` int NOT NULL DEFAULT 0,
	`isFree` boolean NOT NULL DEFAULT false,
	`createdAt` timestamp DEFAULT (now()),
	CONSTRAINT `lessons_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `liveSessions` (
	`id` varchar(64) NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text,
	`teacherId` varchar(64) NOT NULL,
	`teacherName` varchar(255) NOT NULL,
	`scheduledTime` datetime NOT NULL,
	`duration` int NOT NULL DEFAULT 60,
	`meetingLink` text NOT NULL,
	`recordingUrl` text,
	`maxStudents` int DEFAULT 50,
	`status` varchar(50) NOT NULL DEFAULT 'scheduled',
	`createdAt` timestamp DEFAULT (now()),
	CONSTRAINT `liveSessions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `studentAchievements` (
	`id` varchar(64) NOT NULL,
	`studentId` varchar(64) NOT NULL,
	`achievementId` varchar(64) NOT NULL,
	`earnedAt` timestamp DEFAULT (now()),
	`pointsEarned` int NOT NULL DEFAULT 0,
	CONSTRAINT `studentAchievements_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `studentProgress` (
	`id` varchar(64) NOT NULL,
	`studentId` varchar(64) NOT NULL,
	`courseId` varchar(64) NOT NULL,
	`completedLessons` int NOT NULL DEFAULT 0,
	`totalPoints` int NOT NULL DEFAULT 0,
	`lastActivity` timestamp DEFAULT (now()),
	`completedAt` timestamp,
	CONSTRAINT `studentProgress_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `students` (
	`id` varchar(64) NOT NULL,
	`name` varchar(255) NOT NULL,
	`age` int NOT NULL,
	`department` varchar(100) NOT NULL,
	`phone` varchar(20) NOT NULL,
	`email` varchar(320) NOT NULL,
	`photoUrl` text,
	`isActive` boolean NOT NULL DEFAULT true,
	`subscriptionEndDate` datetime,
	`createdAt` timestamp DEFAULT (now()),
	`lastLogin` timestamp,
	CONSTRAINT `students_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `subscriptions` (
	`id` varchar(64) NOT NULL,
	`studentId` varchar(64) NOT NULL,
	`amount` int NOT NULL,
	`currency` varchar(10) NOT NULL DEFAULT 'MRU',
	`paymentMethod` varchar(50) NOT NULL,
	`status` varchar(50) NOT NULL DEFAULT 'pending',
	`startDate` datetime NOT NULL,
	`endDate` datetime NOT NULL,
	`autoRenew` boolean NOT NULL DEFAULT false,
	`createdAt` timestamp DEFAULT (now()),
	CONSTRAINT `subscriptions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `teachers` (
	`id` varchar(64) NOT NULL,
	`name` varchar(255) NOT NULL,
	`email` varchar(320) NOT NULL,
	`phone` varchar(20) NOT NULL,
	`specialization` varchar(255) NOT NULL,
	`photoUrl` text,
	`isActive` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp DEFAULT (now()),
	CONSTRAINT `teachers_id` PRIMARY KEY(`id`)
);
