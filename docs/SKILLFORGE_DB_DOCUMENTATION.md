# SkillForge AI: PostgreSQL Database Schema & ERD

Comprehensive database documentation for the SkillForge AI platform, transitioning from a document-based structure (Firestore) to a relational PostgreSQL schema.

---

## 1. Entity-Relationship Diagram (ERD)

```mermaid
erDiagram
    USERS ||--o| TALENT_PASSPORTS : has
    USERS ||--o| RESUME_DATA : maintains
    USERS ||--o{ ENROLLMENTS : takes
    USERS ||--o{ CERTIFICATES : earns
    USERS ||--o{ SUBSCRIPTIONS : pays
    USERS ||--o{ TRANSACTIONS : executes
    USERS ||--o{ GENERATED_PROJECTS : creates
    USERS ||--o{ COMMUNITY_POSTS : writes
    USERS ||--o{ ROADMAPS : follows
    USERS ||--o{ AI_CONVERSATIONS : interacts
    USERS ||--o{ JOBS : posts
    USERS ||--o{ JOB_APPLICATIONS : applies
    USERS ||--o{ STARTUP_BLUEPRINTS : drafts
    USERS ||--o{ AUTOMATION_WORKFLOWS : configures

    COURSES ||--o{ ENROLLMENTS : manages
    COURSES ||--o{ CERTIFICATES : issues
    COURSES ||--o{ LESSONS : contains
    COURSES ||--o{ QUIZZES : evaluates
    COURSES ||--o{ ASSIGNMENTS : evaluates
    COURSES ||--o{ AI_CONVERSATIONS : contexts
    
    COURSES }o--|| CATEGORIES : belongs_to
    USERS ||--o{ COURSES : instructs

    JOBS ||--o{ JOB_APPLICATIONS : receives
    JOBS }o--|| CATEGORIES : tagged

    AI_CONVERSATIONS ||--o{ CHAT_MESSAGES : records
    ROADMAPS ||--o{ ROADMAP_STEPS : detailed_by
    QUIZZES ||--o{ QUIZ_QUESTIONS : questions
    
    RESUME_DATA ||--o{ RESUME_EXPERIENCES : involves
    RESUME_DATA ||--o{ RESUME_EDUCATION : includes
    
    COMMUNITY_POSTS ||--o{ POST_LIKES : tracked
    USERS ||--o{ POST_LIKES : performs
    
    USERS {
        uuid id PK
        string email UK
        string full_name
        string username UK
        user_role role "ADMIN, INSTRUCTOR, STUDENT, EMPLOYER"
        string avatar_url
        text bio
        string location
        int learning_streak
        timestamp last_activity_at
        timestamp created_at
    }

    COURSES {
        uuid id PK
        uuid instructor_id FK
        uuid category_id FK
        string title
        text description
        text long_description
        decimal price
        boolean is_published
        int enrollment_count
        timestamp created_at
    }

    ENROLLMENTS {
        uuid id PK
        uuid user_id FK
        uuid course_id FK
        int progress
        string[] completed_lesson_ids
        timestamp enrolled_at
        timestamp last_accessed_at
    }

    SUBSCRIPTIONS {
        uuid id PK
        uuid user_id FK
        sub_plan plan "FREE, PRO, PREMIUM"
        sub_status status "ACTIVE, EXPIRED, CANCELLED"
        timestamp period_start
        timestamp period_end
        boolean cancel_at_period_end
        payment_method method
    }

    RESUME_DATA {
        uuid id PK
        uuid user_id FK UK
        jsonb personal_info
        text summary
        string[] skills
        string[] certifications
        timestamp updated_at
    }

    ROADMAPS {
        uuid id PK
        uuid user_id FK
        string goal
        timestamp created_at
    }
```

---

## 2. PostgreSQL Schema Definition (SQL)

### 2.1 Enums and Custom Types

```sql
-- Security & Roles
CREATE TYPE user_role AS ENUM ('ADMIN', 'INSTRUCTOR', 'STUDENT', 'EMPLOYER');

-- Jobs & Applications
CREATE TYPE job_type AS ENUM ('REMOTE', 'LOCAL', 'FREELANCE');
CREATE TYPE job_status AS ENUM ('OPEN', 'CLOSED');
CREATE TYPE application_status AS ENUM ('PENDING', 'INTERVIEWING', 'ACCEPTED', 'REJECTED');

-- Course Content
CREATE TYPE content_type AS ENUM ('VIDEO', 'TEXT', 'QUIZ', 'ASSIGNMENT');

-- Subscriptions & Payments
CREATE TYPE sub_plan AS ENUM ('FREE', 'PRO', 'PREMIUM');
CREATE TYPE sub_status AS ENUM ('ACTIVE', 'EXPIRED', 'CANCELLED');
CREATE TYPE payment_method AS ENUM ('GCASH', 'MAYA', 'PAYPAL', 'STRIPE');
CREATE TYPE transaction_status AS ENUM ('SUCCESS', 'FAILED', 'PENDING');
CREATE TYPE currency_code AS ENUM ('PHP', 'USD');
```

### 2.2 Core Tables

#### User Management
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    username TEXT UNIQUE,
    role user_role NOT NULL DEFAULT 'STUDENT',
    avatar_url TEXT,
    bio TEXT,
    location TEXT,
    learning_streak INTEGER DEFAULT 0,
    last_activity_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE talent_passports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    frontend_score INTEGER DEFAULT 0,
    backend_score INTEGER DEFAULT 0,
    va_score INTEGER DEFAULT 0,
    marketing_score INTEGER DEFAULT 0,
    verified_score INTEGER DEFAULT 0,
    badges TEXT[],
    is_premium BOOLEAN DEFAULT FALSE,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### Educational Content
```sql
CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE courses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    instructor_id UUID NOT NULL REFERENCES users(id),
    category_id UUID REFERENCES categories(id),
    title TEXT NOT NULL,
    description TEXT,
    long_description TEXT,
    thumbnail_url TEXT,
    price DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    enrollment_count INTEGER DEFAULT 0,
    is_published BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE course_modules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE lessons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    module_id UUID REFERENCES course_modules(id),
    title TEXT NOT NULL,
    content_type content_type NOT NULL,
    video_url TEXT,
    markdown_content TEXT,
    sort_order INTEGER NOT NULL DEFAULT 0,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### Enrollments & Progress
```sql
CREATE TABLE enrollments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    progress INTEGER DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
    completed_lesson_ids UUID[],
    enrolled_at TIMESTAMPTZ DEFAULT NOW(),
    last_accessed_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, course_id)
);

CREATE TABLE certificates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id),
    course_id UUID NOT NULL REFERENCES courses(id),
    certificate_code TEXT UNIQUE NOT NULL,
    issued_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### AI & Career Tools
```sql
CREATE TABLE roadmaps (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    goal TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE roadmap_steps (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    roadmap_id UUID NOT NULL REFERENCES roadmaps(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    estimated_weeks INTEGER,
    resources TEXT[],
    sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE resume_data (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    personal_info JSONB, -- Full name, headline, email, phone, links
    summary TEXT,
    skills TEXT[],
    certifications TEXT[],
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE resume_experiences (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    resume_id UUID NOT NULL REFERENCES resume_data(id) ON DELETE CASCADE,
    role TEXT NOT NULL,
    company TEXT NOT NULL,
    location TEXT,
    period TEXT,
    description TEXT
);

CREATE TABLE resume_education (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    resume_id UUID NOT NULL REFERENCES resume_data(id) ON DELETE CASCADE,
    degree TEXT NOT NULL,
    school TEXT NOT NULL,
    period TEXT,
    description TEXT
);

CREATE TABLE generated_projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    tech_stack TEXT[],
    architecture_diagram TEXT,
    file_structure TEXT,
    code_snippets JSONB, -- Array of {filename, content}
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### Jobs & Hiring
```sql
CREATE TABLE jobs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    employer_id UUID NOT NULL REFERENCES users(id),
    title TEXT NOT NULL,
    company_name TEXT NOT NULL,
    description TEXT,
    category_id UUID REFERENCES categories(id),
    type job_type DEFAULT 'REMOTE',
    salary_range TEXT,
    required_skills TEXT[],
    status job_status DEFAULT 'OPEN',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE job_applications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    job_id UUID NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
    applicant_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    status application_status DEFAULT 'PENDING',
    applied_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(job_id, applicant_id)
);
```

#### Community & Social
```sql
CREATE TABLE community_posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    likes_count INTEGER DEFAULT 0,
    comments_count INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE post_likes (
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    post_id UUID NOT NULL REFERENCES community_posts(id) ON DELETE CASCADE,
    PRIMARY KEY (user_id, post_id)
);
```

#### Specialized Features
```sql
CREATE TABLE automation_workflows (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    status TEXT DEFAULT 'DRAFT',
    triggers JSONB,
    actions JSONB,
    last_run TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE startup_blueprints (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    idea TEXT NOT NULL,
    business_plan TEXT,
    pitch_deck_url TEXT,
    financial_forecast JSONB,
    mvp_spec TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### Subscriptions & Payments
```sql
CREATE TABLE subscriptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    plan sub_plan NOT NULL DEFAULT 'FREE',
    status sub_status NOT NULL DEFAULT 'ACTIVE',
    current_period_start TIMESTAMPTZ NOT NULL,
    current_period_end TIMESTAMPTZ NOT NULL,
    cancel_at_period_end BOOLEAN DEFAULT FALSE,
    payment_method payment_method,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id),
    subscription_id UUID REFERENCES subscriptions(id),
    amount DECIMAL(12, 2) NOT NULL,
    currency currency_code NOT NULL DEFAULT 'PHP',
    status transaction_status NOT NULL DEFAULT 'PENDING',
    provider payment_method NOT NULL,
    provider_ref TEXT UNIQUE,
    metadata JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 2.3 Key Constraints and Indexes

```sql
-- Indexes for Performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_courses_instructor ON courses(instructor_id);
CREATE INDEX idx_enrollments_user ON enrollments(user_id);
CREATE INDEX idx_lessons_course ON lessons(course_id);
CREATE INDEX idx_transactions_user ON transactions(user_id);

-- Automatic UpdatedAt Trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_courses_updated_at BEFORE UPDATE ON courses FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
```

---

## 3. Relationship Notes

1.  **Polymorphic Submissions**: While Firestore uses `entityId` for both Quizzes and Assignments, in PostgreSQL, it is recommended to have separate `quiz_submissions` and `assignment_submissions` tables to maintain strict Foreign Key integrity.
2.  **Resume & Talent Profiles**: Nested arrays (Experience, Education) in the TypeScript models should be stored in `resume_experiences` and `resume_education` tables referencing `resume_data.id` for better normalization, or kept in `JSONB` columns if the structure is purely for display.
3.  **Audit Logs**: The `platform_activities` table should be implemented to track system-wide events (Signups, Hires, Certifications) for analytics.
