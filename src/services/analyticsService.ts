import { 
  collection, 
  getDocs, 
  query, 
  orderBy 
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Enrollment } from '../types';

export const analyticsService = {
  async getAllEnrollments(): Promise<Enrollment[]> {
    const q = query(collection(db, 'enrollments'), orderBy('enrolledAt', 'asc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Enrollment));
  }
};
