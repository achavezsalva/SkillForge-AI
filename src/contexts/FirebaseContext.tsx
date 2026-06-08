import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  User, 
  onAuthStateChanged, 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { UserProfile, UserRole } from '../types';

interface FirebaseContextType {
  user: User | null;
  userProfile: UserProfile | null;
  loading: boolean;
  signIn: () => Promise<void>;
  signInEmail: (email: string, pass: string) => Promise<void>;
  signUpEmail: (email: string, pass: string, name: string, username: string, role: UserRole) => Promise<void>;
  logout: () => Promise<void>;
}

const FirebaseContext = createContext<FirebaseContextType | undefined>(undefined);

export function FirebaseProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      try {
        setUser(currentUser);
        
        if (currentUser) {
          // Sync with Firestore User Profile
          const userRef = doc(db, 'users', currentUser.uid);
          const userSnap = await getDoc(userRef);
          
          if (userSnap.exists()) {
            let profile = userSnap.data() as UserProfile;
            // Forced Admin Check for specific email or username
            const isTargetAdmin = currentUser.email === 'achavezsalva@gmail.com' || 
                                profile.username === 'achavezsalva';
            const isTargetInstructor = currentUser.email === 'artchiechavez0803@gmail.com';
            
            if (isTargetAdmin || isTargetInstructor) {
              let needsUpdate = false;
              const updatedProfile = { ...profile };
              
              const targetRole = isTargetAdmin ? 'ADMIN' : 'INSTRUCTOR';
              
              if (profile.role !== targetRole) {
                updatedProfile.role = targetRole;
                needsUpdate = true;
              }
              
              if (!profile.username || profile.username === 'user' || profile.username === 'Student') {
                updatedProfile.username = isTargetAdmin 
                  ? (currentUser.email?.split('@')[0] || 'admin') 
                  : (currentUser.email?.split('@')[0] || 'instructor');
                needsUpdate = true;
              }

              if (!profile.fullName || profile.fullName === 'Forge User' || profile.fullName === 'Apprentice' || profile.fullName === 'System Admin' || profile.fullName === 'Administrator') {
                updatedProfile.fullName = currentUser.displayName || (isTargetAdmin ? 'Administrator' : 'Course Instructor');
                needsUpdate = true;
              }

              if (needsUpdate) {
                await setDoc(userRef, updatedProfile);
                setUserProfile(updatedProfile);
              } else {
                setUserProfile(profile);
              }
            } else {
              setUserProfile(profile);
            }
          } else {
            // Create default profile for first-time login (Google Auth case)
            const isAdmin = currentUser.email === 'achavezsalva@gmail.com';
            const isInstructor = currentUser.email === 'artchiechavez0803@gmail.com';
            
            const newProfile: UserProfile = {
              id: currentUser.uid,
              email: currentUser.email || '',
              fullName: currentUser.displayName || (isAdmin ? (currentUser.email?.split('@')[0] || 'Administrator') : (isInstructor ? 'Course Instructor' : (currentUser.email?.split('@')[0] || 'Forge User'))),
              username: isAdmin ? 'achavezsalva' : (currentUser.email?.split('@')[0] || 'user'),
              role: isAdmin ? 'ADMIN' : (isInstructor ? 'INSTRUCTOR' : 'STUDENT'),
              avatarUrl: currentUser.photoURL || null,
              createdAt: new Date().toISOString()
            };
            await setDoc(userRef, newProfile);
            setUserProfile(newProfile);
          }
        } else {
          setUserProfile(null);
        }
      } catch (error) {
        console.error("Firebase auth sync error:", error);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const signIn = async () => {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  };

  const signInEmail = async (email: string, pass: string) => {
    await signInWithEmailAndPassword(auth, email, pass);
  };

  const signUpEmail = async (email: string, pass: string, name: string, username: string, role: UserRole) => {
    const credential = await createUserWithEmailAndPassword(auth, email, pass);
    const userRef = doc(db, 'users', credential.user.uid);
    const isTargetAdmin = email.toLowerCase() === 'achavezsalva@gmail.com' || username.toLowerCase() === 'achavezsalva';
    const finalRole = isTargetAdmin ? 'ADMIN' : role;
    const newProfile: UserProfile = {
      id: credential.user.uid,
      email: email,
      fullName: name,
      username: username,
      role: finalRole as UserRole,
      createdAt: new Date().toISOString()
    };
    await setDoc(userRef, newProfile);
    setUserProfile(newProfile);
  };

  const logout = () => signOut(auth);

  return (
    <FirebaseContext.Provider value={{ user, userProfile, loading, signIn, signInEmail, signUpEmail, logout }}>
      {children}
    </FirebaseContext.Provider>
  );
}

export function useFirebase() {
  const context = useContext(FirebaseContext);
  if (context === undefined) {
    throw new Error('useFirebase must be used within a FirebaseProvider');
  }
  return context;
}
