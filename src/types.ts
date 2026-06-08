/**
 * SkillForge AI - Core Type Definitions
 */

export type UserRole = 'ADMIN' | 'INSTRUCTOR' | 'STUDENT' | 'EMPLOYER' | 'INVESTOR';

export interface Category {
  id: string;
  name: string;
  slug: string;
  createdAt: string;
}

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  username?: string;
  role: UserRole;
  avatarUrl?: string;
  bio?: string;
  location?: string;
  learningStreak?: number;
  lastActivityAt?: string;
  createdAt: string;
}

export interface TalentProfile {
  id: string;
  userId: string;
  headline: string;
  skills: string[];
  certifications: string[];
  portfolioLinks: { title: string, url: string }[];
  experience: { company: string, role: string, duration: string }[];
  isAvailableForHire: boolean;
  matchScore?: number; // AI calculated
}

export interface Job {
  id: string;
  employerId: string;
  title: string;
  companyName: string;
  description: string;
  category: string;
  type: 'REMOTE' | 'LOCAL' | 'FREELANCE';
  salaryRange: string;
  requiredSkills: string[];
  status: 'OPEN' | 'CLOSED';
  createdAt: string;
}

export interface JobApplication {
  id: string;
  jobId: string;
  applicantId: string;
  status: 'PENDING' | 'INTERVIEWING' | 'ACCEPTED' | 'REJECTED';
  appliedAt: string;
}

export interface GeneratedProject {
  id: string;
  userId: string;
  title: string;
  description: string;
  techStack: string[];
  architectureDiagram?: string;
  fileStructure?: string;
  codeSnippets: { filename: string, content: string }[];
  createdAt: string;
}

export interface CommunityPost {
  id: string;
  userId: string;
  userFullName: string;
  userAvatar?: string;
  content: string;
  likes: number;
  commentsCount: number;
  timestamp: string;
}

export interface MentorReport {
  id: string;
  userId: string;
  weakAreas: string[];
  recommendedTracks: string[];
  weeklyGoals: string[];
  careerPathPrediction: string;
  estimatedJobReadyMonths: number;
  updatedAt: string;
}

export interface CourseCustomField {
  name: string;
  value: string;
}

export interface Course {
  id: string;
  instructorId: string;
  title: string;
  description: string;
  whatYouWillLearn?: string;
  whoThisCourseIsFor?: string;
  courseOutcome?: string;
  longDescription?: string;
  category: string;
  thumbnailUrl?: string;
  enrollmentCount: number;
  isPublished: boolean;
  price: number;
  modules?: CourseModule[];
  customFields?: CourseCustomField[];
  createdAt: string;
}

export interface CourseModule {
  id: string;
  title: string;
  description?: string;
  sortOrder: number;
  lessonIds: string[];
}

export interface Lesson {
  id: string;
  courseId: string;
  moduleId?: string;
  title: string;
  contentType: 'VIDEO' | 'TEXT' | 'QUIZ' | 'ASSIGNMENT';
  videoUrl?: string;
  markdownContent?: string;
  resources?: { title: string, url: string }[];
  quizId?: string;
  assignmentId?: string;
  sortOrder: number;
}

export interface Quiz {
  id: string;
  courseId: string;
  title: string;
  questions: QuizQuestion[];
  passingScore: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctOptionIndex: number;
  explanation?: string;
}

export interface Assignment {
  id: string;
  courseId: string;
  title: string;
  instructions: string;
  maxPoints: number;
}

export interface Submission {
  id: string;
  userId: string;
  entityId: string; // Quiz ID or Assignment ID
  type: 'QUIZ' | 'ASSIGNMENT';
  score?: number;
  answers?: any; // For quizzes
  fileUrl?: string; // For assignments
  feedback?: string;
  status: 'PENDING' | 'GRADED';
  submittedAt: string;
}

export interface Enrollment {
  id: string;
  userId: string;
  courseId: string;
  progress: number;
  completedLessonIds: string[];
  enrolledAt: string;
  lastAccessedAt: string;
}

export type ActivityType = 'SIGNUP' | 'ENROLLMENT' | 'HIRED' | 'STARTUP_LAUNCH' | 'AUTOMATION_DEPLOYED' | 'BUSINESS_INVOICE';

export interface TalentPassport {
  id: string;
  userId: string;
  fullName: string;
  headline: string;
  avatarUrl?: string;
  scores: {
    frontend: number;
    backend: number;
    va: number;
    marketing: number;
  };
  verifiedScore: number;
  badges: string[];
  isPremium: boolean;
}

export interface AutomationWorkflow {
  id: string;
  name: string;
  status: 'ACTIVE' | 'DRAFT' | 'PAUSED';
  triggers: string[];
  actions: string[];
  lastRun?: string;
}

export interface StartupBlueprint {
  id: string;
  userId: string;
  idea: string;
  businessPlan: string;
  pitchDeckUrl?: string;
  financialForecast: any;
  mvpSpec: string;
}

export interface RecruiterMetric {
  id: string;
  employerId: string;
  candidatesScanned: number;
  topMatchesFound: number;
  hiresInProgress: number;
}

export interface PlatformActivity {
  id: string;
  type: ActivityType;
  timestamp: string;
  userId: string;
  title: string;
  description: string;
  metadata?: any;
}

export interface Subscription {
  id: string;
  userId: string;
  plan: 'FREE' | 'PRO' | 'PREMIUM';
  status: 'ACTIVE' | 'EXPIRED' | 'CANCELLED';
  currentPeriodStart: string;
  currentPeriodEnd: string;
  cancelAtPeriodEnd: boolean;
  paymentMethod?: 'SCASH' | 'MAYA' | 'PAYPAL' | 'STRIPE';
}

export interface Transaction {
  id: string;
  userId: string;
  amount: number;
  currency: 'PHP' | 'USD';
  status: 'SUCCESS' | 'FAILED' | 'PENDING';
  provider: 'GCASH' | 'MAYA' | 'PAYPAL' | 'STRIPE';
  providerRef: string;
  metadata?: any;
  createdAt: string;
}

export interface Certificate {
  id: string;
  userId: string;
  courseId: string;
  certificateCode: string;
  issuedAt: string;
}

export interface Roadmap {
  id: string;
  userId: string;
  goal: string;
  steps: RoadmapStep[];
  createdAt: string;
}

export interface RoadmapStep {
  title: string;
  description: string;
  estimatedWeeks: number;
  resources: string[];
}

export interface AIConversation {
  id: string;
  userId: string;
  courseId: string;
  messages: ChatMessage[];
  updatedAt: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface ResumeData {
  id: string;
  userId: string;
  personalInfo: {
    fullName: string;
    headline: string;
    email: string;
    phone: string;
    location: string;
    website?: string;
    github?: string;
    linkedin?: string;
    profilePictureUrl?: string;
  };
  summary: string;
  skills: string[];
  experience: ResumeExperience[];
  education: ResumeEducation[];
  certifications: string[];
  updatedAt: string;
}

export interface ResumeExperience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  description: string;
}

export interface ResumeEducation {
  id: string;
  degree: string;
  school: string;
  period: string;
  description?: string;
}

export interface LearningPath {
  id: string;
  title: string;
  icon: string;
  progress: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  coursesCount: number;
  color: 'cyan' | 'purple' | 'green';
}

export interface PlatformStat {
  label: string;
  value: string | number;
  subValue?: string;
  icon: string;
  color: 'cyan' | 'purple' | 'green';
}

export interface AISkillMetric {
  name: string;
  score: number; // 0-100
  trend: 'up' | 'down' | 'neutral';
}

export interface FounderInfo {
  name: string;
  role: string;
  company: string;
  bio: string;
  imageUrl: string;
  updatedAt: string;
}
