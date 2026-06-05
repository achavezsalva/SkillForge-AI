# SkillForge AI: Database Schema & ERD

## 1. Entity Relationship Diagram (ERD)
```mermaid
erDiagram
    USERS ||--o{ SUBSCRIPTIONS : has
    USERS ||--o{ ENROLLMENTS : takes
    USERS ||--o{ COURSES : creates
    COURSES ||--|{ MODULES : "composed of"
    MODULES ||--|{ LESSONS : includes
    LESSONS ||--o{ QUIZZES : has
    ENROLLMENTS ||--o{ PROGRESS : tracks
    USERS ||--o{ CERTIFICATES : earns
    USERS ||--o{ RESUMES : builds

    USERS {
        uuid id PK
        string email
        string password_hash
        string full_name
        string role "admin|instructor|student"
        datetime created_at
    }

    COURSES {
        uuid id PK
        string title
        text description
        uuid instructor_id FK
        string category
        string level "beginner|intermediate|advanced"
    }

    SUBSCRIPTIONS {
        uuid id PK
        uuid user_id FK
        string plan_type "free|pro|premium"
        string status "active|expired"
        datetime expires_at
    }

    CERTIFICATES {
        uuid id PK
        uuid user_id FK
        uuid course_id FK
        string certificate_code UK
        datetime issued_at
    }
```

## 2. PostgreSQL Schema Definitions (SQL)

```sql
-- Role Enumeration
CREATE TYPE user_role AS ENUM ('admin', 'instructor', 'student');
CREATE TYPE subscription_plan AS ENUM ('free', 'pro', 'premium');

-- Users Table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash TEXT,
    full_name VARCHAR(100),
    role user_role DEFAULT 'student',
    bio TEXT,
    avatar_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Courses Table
CREATE TABLE courses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    instructor_id UUID REFERENCES users(id),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(100),
    thumbnail_url TEXT,
    is_published BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Lessons Table
CREATE TABLE lessons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    content_type VARCHAR(50) DEFAULT 'video', -- video, text, quiz
    video_url TEXT,
    markdown_content TEXT,
    sort_order INT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Enrollments Table
CREATE TABLE enrollments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    course_id UUID REFERENCES courses(id),
    enrolled_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, course_id)
);

-- AI Chat History (for Tutor persistence)
CREATE TABLE ai_conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    course_id UUID REFERENCES courses(id),
    message_content JSONB NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Subscriptions Table
CREATE TABLE subscriptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    plan subscription_plan DEFAULT 'free',
    status VARCHAR(50) DEFAULT 'active',
    stripe_customer_id VARCHAR(100),
    expires_at TIMESTAMP WITH TIME ZONE
);
```
