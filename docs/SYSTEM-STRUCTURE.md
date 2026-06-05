# SkillForge AI System Structure

This document outlines the architecture, data flow, and database schema for the SkillForge AI platform. Use this as a reference for future migrations or system expansions.

## 1. Architecture Overview
- **Core Engine**: React 18+ (Vite)
- **Styling**: Tailwind CSS (Utility-first, Custom Forge Theme)
- **Animations**: Motion (framer-motion) for UI state transitions
- **Backend Infrastructure**: 
  - **Firebase Auth**: Identity management (Google & Email/Pass)
  - **Firestore**: NoSQL Real-time database for all application state
- **State Management**: 
  - `FirebaseContext`: Centralized Auth + Profile sync
  - `ThemeContext`: Dynamic UI theming
  - Local Component State for transient UI data

---

## 2. Directory Structure & Flow
```text
/src
├── api/          # External service integrations (AI Tutor, Gemini)
├── components/   # Modular UI components (Dashboard, Hubs, Modals)
├── contexts/     # Application-wide state providers (Auth, Theme)
├── data/         # Static assets and development mock data
├── lib/          # SDK initializations (Firebase Client)
├── services/     # Business logic layers (Course CRUD, Enrollment logic)
├── types.ts      # Global TypeScript interface definitions
└── App.tsx       # Main Router and Tab Controller
```

---

## 3. Database Schema (Firestore)

### Users (`/users/{uid}`)
| Field | Type | Description |
|---|---|---|
| `id` | `string` | Firebase Auth UID |
| `email` | `string` | User primary email |
| `fullName` | `string` | Display name |
| `username` | `string` | Profile handle |
| `role` | `enum` | ADMIN, INSTRUCTOR, STUDENT, EMPLOYER |
| `createdAt` | `string` | ISO Timestamp |

### Enrollments (`/enrollments/{id}`)
| Field | Type | Description |
|---|---|---|
| `userId` | `string` | Reference to users collection |
| `courseId` | `string` | Reference to courses collection |
| `progress` | `number` | 0-100 completion percentage |
| `completedLessonIds` | `string[]` | Array of finished lesson IDs |

### Courses (`/courses/{id}`)
| Field | Type | Description |
|---|---|---|
| `title` | `string` | Course name |
| `instructorId` | `string` | UID of the creator |
| `category` | `string` | Tech, Design, etc. |
| `isPublished` | `boolean` | Visibility status |

---

## 4. Application Flow

### Authentication Loop
1. User interacts with `LoginModal`.
2. `FirebaseContext` signals `signInWithPopup` or `signInWithEmailAndPassword`.
3. `onAuthStateChanged` triggers:
   - Fetches Firestore `/users/{uid}` profile.
   - If missing, creates a default profile based on Auth metadata.
   - **System Root Hook**: Checks for `achavezsalva@gmail.com` to force `ADMIN` privileges.
4. UI re-renders based on `userProfile.role`.

### Learning Flow
1. User browses `Catalog` via `CourseEnrollmentFlow`.
2. `enrollInCourse` adds record to Firestore.
3. `LessonViewer` fetches associated lessons from `/lessons` collection.
4. Progress updates are pushed to `enrollments` via `courseService`.

---

## 5. Security Protocols
- **Client-Side Verification**: Redundant checks in `AdminDashboard` prevent accidental deletion of current user.
- **Role-Based Access Control (RBAC)**: Defined in `App.tsx` tab rendering logic and Firestore Security Rules.
- **Admin Termination**: Destructive actions (deleting users) require confirmation through the `Security Protocol` modal.

---

## 6. Migration Guide
- **Database Export**: Firestore can be exported to JSON/CSV for migration to PostgreSQL or Supabase.
- **Auth Transition**: If moving away from Firebase Auth, use `userId` as the primary key for relational mapping.
- **Asset Storage**: Avatar and thumbnail URLs point to external refs or Firebase Storage; ensure bucket permissions are updated during migration.
