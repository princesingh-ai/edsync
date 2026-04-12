# EdSync V3 Architecture Documentation

## Project Overview
EdSync V3 is a comprehensive, multi-role school management system designed to serve four primary user profiles: **Admin**, **Teacher**, **Student**, and **Parent**. 

It is built as a Single Page Application (SPA) utilizing modern frontend technologies to deliver a fast, responsive, and cross-platform experience. It uses a component-based UI architecture, centralized layout management, and separated functional concerns.

## Tech Stack
- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS 4 with custom `index.css` global styles
- **State/Data Management:** React Context API (`DataContext`, `ThemeContext`)
- **Routing:** React Router DOM (v7)
- **Backend/BaaS:** Supabase
- **Charts & Visualization:** Recharts
- **Icons:** Lucide React
- **Animations:** Framer Motion
- **AI Integration:** Sarvam AI (via `lib/sarvamAI.ts`)
- **PWA Capabilities:** vite-plugin-pwa

## Directory Structure
```text
edsync-v3/
├── package.json         # Project dependencies, scripts, and build configuration
├── vite.config.ts       # Vite configuration with PWA plugin
├── tailwind.config.js   # Tailwind CSS configuration
├── public/              # Static public assets (icons, manifest.json, etc.)
└── src/
    ├── App.tsx          # Main application entry component (Routing configuration)
    ├── main.tsx         # React DOM rendering entry point
    ├── index.css        # Global CSS, Tailwind directives, custom CSS variables
    ├── assets/          # Project assets (images, fonts)
    ├── components/      # Shared and common UI components
    │   └── LoginPage.tsx  # Centralized authentication component
    ├── context/         # React Contexts for global state
    │   ├── DataContext.tsx  # Global data provider for mock/actual API data
    │   └── ThemeContext.tsx # Application theme (light/dark) management
    ├── hooks/           # Reusable custom React Hooks
    ├── lib/             # Third-party library integrations
    │   └── sarvamAI.ts  # Sarvam AI service configuration and helpers
    ├── services/        # API and backend service interactions (Supabase, etc.)
    ├── layouts/         # Layout wrapper components by user role
    │   ├── AdminLayout.tsx
    │   ├── ParentLayout.tsx
    │   ├── StudentLayout.tsx
    │   └── TeacherLayout.tsx
    └── pages/           # Page level components split by roles
        ├── admin/       # Dashboard, Users, Settings, Billing, Analytics etc.
        ├── parent/      # Dashboard, Messages, Results, Fees, Profile etc.
        ├── student/     # Dashboard, Courses, Assignments, DoubtSolver etc.
        └── teacher/     # Dashboard, Classes, Assignments, Attendance etc.
```

## Core Architectural Patterns

### 1. Role-Based Access & Layouts
The application is strictly partitioned into functional scopes based on the user's role.
- **Layouts (`src/layouts/`):** Each role has a dedicated layout component (e.g., `TeacherLayout.tsx`). These layouts handle role-specific navigation, sidebar rendering, and wrapping child routes.
- **Pages (`src/pages/`):** A rigid separation exists within `pages/`, grouped by `admin`, `parent`, `student`, and `teacher`. This keeps business logic isolated per user type while preventing bloat in individual components.

### 2. State & Data Layer
- **Context API (`src/context/`):** A centralized `DataContext` serves as the primary state container. It interfaces with backend services (like Supabase) and passes down structured data (schedules, notifications, user profiles) across the component tree without excessive prop-drilling.
- **Theme Management:** `ThemeContext` encapsulates the logic for toggling visual themes (e.g., overriding Tailwind variables for dark mode).

### 3. Service Integrations & AI
- **Supabase Backend:** Uses `@supabase/supabase-js` for robust data querying, database interaction, and potentially authentication.
- **Sarvam AI Integration (`lib/sarvamAI.ts` & `StudentDoubtSolver.tsx`):** Demonstrates an integrated AI pipeline, primarily augmenting educational features such as the Doubt Solver in the student portal.

### 4. Routing Strategy
The central routing mechanism lives inside `App.tsx` utilizing `react-router-dom`. It is structured to:
- Authenticate via `LoginPage.tsx`.
- Conditionally direct traffic to specific Layout wrappers based on the user's defined role.
- Map distinct URL paths to their corresponding inner modules (e.g., `/student/assignments` maps to `StudentAssignments.tsx`).

### 5. Styling Ecosystem
- The application relies heavily on utility-first CSS via **Tailwind CSS**, supplemented by **clsx** and **tailwind-merge** to dynamically manage and merge condition-based styling logic (standard practice for heavily componentized designs).

## Deployment & Optimization
The inclusion of `vite-plugin-pwa` in standard builds implies the project is configured to function as a Progressive Web App, ensuring an enhanced, potentially offline-capable user experience closely matching a native mobile application.
