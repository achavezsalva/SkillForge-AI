# SkillForge AI: UI/UX Design System

## 1. Visual Identity
*   **Theme Name:** Forge Dark / Slate Modern
*   **Primary Colors:**
    *   `Forge Blue (#1E40AF)` - Trust, Education, Technology.
    *   `Emerald Focus (#10B981)` - Progress, Success, Career.
    *   `Slate Background (#0F172A)` - Professional, focused learn-at-night environment.
*   **Typography:**
    *   Headings: **Outfit** (Modern, Geometric)
    *   Body: **Inter** (High readability)
    *   Code/VAs: **JetBrains Mono**

## 2. Component Design Tokens (Tailwind)
*   **Cards:** `bg-slate-800 border border-slate-700/50 rounded-xl shadow-lg`
*   **Buttons:**
    *   Primary: `bg-blue-600 hover:bg-blue-500 text-white font-medium transition-all`
    *   AI Accent: `bg-emerald-500/10 text-emerald-400 border border-emerald-500/20`
*   **Inputs:** `bg-slate-900 border-slate-700 focus:ring-blue-500 rounded-md`

## 3. Core Layouts

### 3.1 Learning Dashboard (Candidate View)
*   **Sidebar:** Dynamic progress tracker, active course list, AI Tutor shortcut.
*   **Main Stage:** Hero section with "Daily Goal" (e.g., "Complete 2 lessons today to stay on track").
*   **Bento Grid:** Course progress cards, upcoming assignments, and AI career recommendations.

### 3.2 AI Tutor Overlay
*   **Floating Action Button (FAB):** Positioned bottom-right.
*   **Interface:** Sliding drawer or floating window with a "Contextual Aware" toggle (AI knows exactly which lesson you are currently viewing).

### 3.3 Analytics Dashboard (Instructor/Admin)
*   **Metric Tiles:** DAU (Daily Active Users), AI Token usage heatmap, Revenue graph.
*   **Leaderboard:** Top performing students, trending courses.

## 4. User Experience (UX) Principles
*   **Zero-Friction Onboarding:** Quick-start quiz to determine career goals and generate the first AI Roadmap.
*   **Gamification:** Skill badges, streak counters, and "Forge Points" for completing lessons.
*   **Accessibility:** WCAG 2.1 compliant contrast ratios, keyboard navigation for the IDE-lite coding assistant.
