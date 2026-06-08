import { 
  collection, 
  query, 
  where, 
  getDocs, 
  doc, 
  getDoc,
  addDoc,
  deleteDoc,
  updateDoc,
  arrayUnion,
  increment
} from 'firebase/firestore';
import { db, auth } from '../lib/firebase';
import { Course, Enrollment, Lesson, Quiz, Submission } from '../types';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export const courseService = {
  async getPublishedCourses(): Promise<Course[]> {
    const path = 'courses';
    try {
      const q = query(collection(db, path), where('isPublished', '==', true));
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Course));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
      return [];
    }
  },

  async enrollInCourse(userId: string, courseId: string): Promise<string> {
    const path = 'enrollments';
    try {
      const enrollmentRef = await addDoc(collection(db, path), {
        userId,
        courseId,
        progress: 0,
        completedLessonIds: [],
        enrolledAt: new Date().toISOString(),
        lastAccessedAt: new Date().toISOString()
      });
      
      const coursePath = `courses/${courseId}`;
      try {
        const courseRef = doc(db, 'courses', courseId);
        await updateDoc(courseRef, {
          enrollmentCount: increment(1)
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, coursePath);
      }

      return enrollmentRef.id;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
      return '';
    }
  },

  async getUserEnrollments(userId: string): Promise<Enrollment[]> {
    const q = query(collection(db, 'enrollments'), where('userId', '==', userId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Enrollment));
  },

  async getInstructorCourses(instructorId: string): Promise<Course[]> {
    const q = query(collection(db, 'courses'), where('instructorId', '==', instructorId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Course));
  },

  async getLessons(courseId: string): Promise<Lesson[]> {
    const q = query(collection(db, 'courses', courseId, 'lessons'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Lesson));
  },

  async createCourse(course: Omit<Course, 'id' | 'createdAt' | 'enrollmentCount' | 'rating'>): Promise<string> {
    const path = 'courses';
    try {
      const newCourse = {
        ...course,
        instructorId: auth.currentUser?.uid || '',
        createdAt: new Date().toISOString(),
        enrollmentCount: 0
      };
      const docRef = await addDoc(collection(db, path), newCourse);
      return docRef.id;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
      return '';
    }
  },

  async updateCourse(courseId: string, updates: Partial<Course>): Promise<void> {
    const path = `courses/${courseId}`;
    try {
      await updateDoc(doc(db, 'courses', courseId), updates);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  },

  async deleteCourse(courseId: string): Promise<void> {
    const path = `courses/${courseId}`;
    try {
      await deleteDoc(doc(db, 'courses', courseId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  },

  async updateEnrollmentProgress(enrollmentId: string, progress: number, completedLessonIds: string[]): Promise<void> {
    const path = `enrollments/${enrollmentId}`;
    try {
      await updateDoc(doc(db, 'enrollments', enrollmentId), {
        progress,
        completedLessonIds,
        lastAccessedAt: new Date().toISOString()
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  },

  async getQuiz(quizId: string): Promise<Quiz | null> {
    const path = `quizzes/${quizId}`;
    try {
      const docRef = doc(db, 'quizzes', quizId);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() } as Quiz;
      }
      return null;
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, path);
      return null;
    }
  },

  async submitQuiz(submission: Omit<Submission, 'id' | 'status' | 'submittedAt'>): Promise<string> {
    const path = 'submissions';
    try {
      const newSubmission = {
        ...submission,
        status: 'PENDING',
        submittedAt: new Date().toISOString()
      };
      const docRef = await addDoc(collection(db, path), newSubmission);
      return docRef.id;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
      return '';
    }
  },

  async createLesson(courseId: string, lesson: Omit<Lesson, 'id' | 'courseId'>): Promise<string> {
    const path = `courses/${courseId}/lessons`;
    try {
      const newLesson = { ...lesson, courseId };
      const docRef = await addDoc(collection(db, path), newLesson);
      return docRef.id;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
      return '';
    }
  },

  async updateLesson(courseId: string, lessonId: string, updates: Partial<Lesson>): Promise<void> {
    const path = `courses/${courseId}/lessons/${lessonId}`;
    try {
      await updateDoc(doc(db, 'courses', courseId, 'lessons', lessonId), updates);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  },

  async deleteLesson(courseId: string, lessonId: string): Promise<void> {
    const path = `courses/${courseId}/lessons/${lessonId}`;
    try {
      await deleteDoc(doc(db, 'courses', courseId, 'lessons', lessonId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  },

  async addModule(courseId: string, module: { title: string; description?: string; sortOrder: number }): Promise<void> {
    const path = `courses/${courseId}`;
    try {
      const moduleId = Math.random().toString(36).substring(2, 9);
      const newModule = { ...module, id: moduleId, lessonIds: [] };
      await updateDoc(doc(db, 'courses', courseId), {
        modules: arrayUnion(newModule)
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  }
};
