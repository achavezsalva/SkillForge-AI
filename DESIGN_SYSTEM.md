# SkillForge AI: Design System & User Flows

This document defines the core UI/UX standards and primary user flows for the SkillForge AI platform.

## 1. Primary User Flows (Wireframe Concepts)

### Flow A: User Registration & Onboarding
1. **Entry**: Landing page with "Start Forging" CTA.
2. **Auth**: Choice of Social Login (Google/GitHub) or Email.
3. **Personalization**: Selection of career goals (e.g., "AI Developer", "Digital Entrepreneur").
4. **Dashboard Entry**: Redirect to customized Futuristic Dashboard.

### Flow B: Course Discovery
1. **Search**: Persistent search bar at the top with AI-powered suggestions.
2. **Filters**: Category tags (Generative AI, Web3, Data Science).
3. **Course Card**: Thumbnail, title, instructor, duration, and "Synch" (Enroll) button.
4. **Detail View**: Curriculum overview, AI tutor preview, and portfolio outcomes.

### Flow C: Learning Dashboard (Student View)
1. **Hero**: Current synchronized course title and mission brief.
2. **Trail**: Horizontal modular execution path (current progress).
3. **Stats**: Neural streak, active progress %, forged clearances (completed courses).
4. **Sidebar**: Career Roadmap progress and Skill Radar chart.

### Flow D: AI Tutor Interaction
1. **Launcher**: Floating "Nova Logic AI" bubble or "Ask Mentor" button in the lesson viewer.
2. **Chat Canvas**: Minimalist message feed with bubble-style UI.
3. **Quick Actions**: "Explain Code", "Refactor Pattern", "Summarize Lesson".
4. **Context**: Real-time synchronization with current lesson content.

---

## 2. UI/UX Design System

### Color Palette
- **Forge Black (#050505)**: The foundation layer. Used for main backgrounds.
- **Molten Orange (#F27D26)**: Primary action color. Represents energy, creation, and "The Forge".
- **Forge Cyan (#00E5FF)**: Secondary action/accent color. Represents AI, synchronization, and technology.
- **Success Emerald (#10B981)**: Confirmation and completion states.
- **Substrate Gray (#0D0D0D)**: Secondary surface color (cards, modals).

### Typography
- **Headings (Display)**: *Outfit* (ExtraBold, All-Caps). Tracking: -0.05em.
- **Body (Standard)**: *Inter* (Regular/Medium). High legibility for instructional content.
- **Technical/Data**: *JetBrains Mono*. Used for code snippets, stats, and "system logs" aesthetic.

### Key Component Styles
- **Glass-morphism Cards**: `bg-white/[0.03] backdrop-blur-md border border-white/10`.
- **Neon Glow Buttons**: Subtle `box-shadow` matching the button color (orange/cyan).
- **Industrial Borders**: Sharp corners (or high-radius 40px for "organic tech" feel) with 1px border.
- **Kinetic Feedback**: `hover:scale-105` and `active:scale-95` on all interactive elements.

---

## 3. Implementation (Tailwind Config Reference)

```js
// tailwind.config.js extension
theme: {
  extend: {
    colors: {
      'forge-bg': '#050505',
      'forge-orange': '#F27D26',
      'forge-cyan': '#00E5FF',
      'forge-card': '#0D0D0D',
      'forge-border': '#1A1A1A'
    },
    fontFamily: {
      display: ['Outfit', 'sans-serif'],
      mono: ['JetBrains Mono', 'monospace'],
      sans: ['Inter', 'sans-serif']
    }
  }
}
```
