import { 
  collection, 
  query, 
  where, 
  getDocs, 
  doc, 
  addDoc, 
  setDoc,
  Timestamp,
  orderBy,
  limit
} from 'firebase/firestore';
import { db, auth } from '../lib/firebase';
import { Subscription, Transaction } from '../types';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export const subscriptionService = {
  async getUserSubscription(userId: string): Promise<Subscription | null> {
    const path = 'subscriptions';
    try {
      const q = query(collection(db, path), where('userId', '==', userId), limit(1));
      const querySnapshot = await getDocs(q);
      if (querySnapshot.empty) return null;
      const doc = querySnapshot.docs[0];
      return { id: doc.id, ...doc.data() } as Subscription;
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, path);
      return null;
    }
  },

  async createTransaction(transaction: Omit<Transaction, 'id' | 'createdAt'>): Promise<string> {
    const path = 'transactions';
    try {
      const newTx = {
        ...transaction,
        createdAt: new Date().toISOString()
      };
      const docRef = await addDoc(collection(db, path), newTx);
      return docRef.id;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
      return '';
    }
  },

  async getTransactionHistory(userId: string): Promise<Transaction[]> {
    const path = 'transactions';
    try {
      const q = query(collection(db, path), where('userId', '==', userId), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Transaction));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
      return [];
    }
  },

  /**
   * Simulates a successful payment and updates the user's subscription status.
   * In a real app, this would be handled by a backend webhook from Stripe/PayPal/etc.
   */
  async fulfillSubscription(userId: string, plan: 'PRO' | 'PREMIUM', provider: Transaction['provider'], amount: number): Promise<void> {
    const txId = await this.createTransaction({
      userId,
      amount,
      currency: 'USD',
      status: 'SUCCESS',
      provider,
      providerRef: `sim_${Date.now()}`
    });

    if (!txId) throw new Error('Failed to record transaction');

    const subPath = 'subscriptions';
    try {
      const currentSub = await this.getUserSubscription(userId);
      const subId = currentSub?.id || `sub_${userId}`;
      const expiresAt = new Date();
      expiresAt.setMonth(expiresAt.getMonth() + 1); // 1 month plan

      const subscription: Omit<Subscription, 'id'> = {
        userId,
        plan,
        status: 'ACTIVE',
        currentPeriodStart: new Date().toISOString(),
        currentPeriodEnd: expiresAt.toISOString(),
        cancelAtPeriodEnd: false,
        paymentMethod: provider as any
      };

      await setDoc(doc(db, subPath, subId), subscription);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, subPath);
    }
  }
};
