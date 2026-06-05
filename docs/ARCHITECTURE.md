# SkillForge AI: System Architecture & API Specification

## 1. High-Level System Architecture
```mermaid
graph TD
    User((User)) -->|HTTPS| CF[Cloudflare / WAF]
    CF -->|Load Balancer| Nginx[NGINX Reverse Proxy]
    Nginx -->|React/Vite| Frontend[Frontend SPA]
    Nginx -->|Express/Node| Gateway[API Gateway / Auth Service]

    subgraph ServiceLayer [Service Layer]
        Gateway --> CourseService[Course Service]
        Gateway --> AIService[AI Orchestrator]
        Gateway --> PaymentService[Payment/Subscription Service]
        Gateway --> CareerService[Career/Resume Service]
    end

    subgraph Persistence [Data & Storage]
        CourseService & Gateway --> DB[(PostgreSQL Main)]
        AIService --> VectorDB[(Pinecone/Vector DB)]
        CareerService --> S3[MinIO / Supabase Storage]
    end

    subgraph AIProviders [AI Providers]
        AIService --> Gemini[Google Gemini API]
        AIService --> OpenAI[OpenAI API]
        AIService --> LocalLLM[Ollama/Self-Hosted]
    end
```

## 2. Microservices Architecture
SkillForge AI adopts a **Modular Monolith** transitioning to **Microservices** for scalability:
*   **User Service:** Identity, Profile, RBAC.
*   **Learning Service:** Courses, Lessons, Quizzes, Progress.
*   **AI Service:** Interaction Hub for LLMs, Prompt Templates, RAG Engine.
*   **Billing Service:** Subscriptions, Payment Gateway Webhooks (GCash, Stripe).
*   **Career Service:** Resume PDF generation, Portfolio hosting.

## 3. API Specification (RESTful)

### 3.1 Authentication
*   `POST /api/auth/register`: Signup with Email/OAuth.
*   `POST /api/auth/login`: Login & Token issue.
*   `GET /api/auth/me`: Current user session details.

### 3.2 Courses
*   `GET /api/courses`: List available courses (filtered by role/subscription).
*   `GET /api/courses/:id`: Detailed lesson plan.
*   `POST /api/courses/:id/enroll`: Subscription check and enrollment.

### 3.3 AI Features
*   `POST /api/ai/tutor/chat`: Stream AI responses (requires active course session).
*   `POST /api/ai/roadmap/generate`: Generates learning path based on JSON body career goal.
*   `POST /api/ai/resume/analyze`: Analyzes uploaded resume for ATS compatibility.

## 4. Authentication & RBAC Design
**Auth Mechanism:** JWT (Stateful or Stateless) + Refresh Tokens.
**Role-Based Access Control (RBAC):**
*   `GUEST`: View public courses.
*   `STUDENT`: Access enrolled courses, AI Tutor (limited), Resume Builder.
*   `INSTRUCTOR`: Create content, view student analytics.
*   `ADMIN`: Full system management, Billing oversight.

## 5. AI Service Layer & Prompt Engineering
The **AI Service Layer** acts as an abstraction over various providers.

### Prompt Framework:
1.  **System Prompts:** Version-controlled templates stored in the DB.
2.  **Context Injection:** RAG (Retrieval Augmented Generation) pulls relevant documentation before calling the LLM.
3.  **Guardrails:** Output validation using JSON Schema enforcement to ensure AI responses are parsable by the UI.

## 6. Subscription Management
1.  **Webhook Listener:** Handles asynchronous payment confirmations from GCash/Maya via Xendit or Stripe.
2.  **Grace Periods:** Handled in the Background Job layer (e.g., BullMQ) to notify users before subscription expiration.
