# Pancake Planner 🥞

Pancake Planner is a modern, responsive, and visually polished productivity dashboard designed for managing tasks, tracking habits, and recording focused work sessions. Built with Next.js, Prisma ORM, and PostgreSQL, this application is optimized for fast performance and serverless hosting on Vercel.

Live Demo: https://productivity-app-4mhf-hz9tw3es9-navroops-projects.vercel.app 

---

## 🌟 Key Features

*   **Task Management**: Create, view, edit, and delete tasks. Track status (Not Started, In Progress, Completed) and set deadlines.
*   **Habit Tracker**: Build healthy routines with progress indicators, customized cycle frequencies (Daily, Weekly, Monthly), and automated completion marks.
*   **Work Sessions (Pomodoro & Custom Timer)**: Log focused work blocks using a circular timer. Custom session durations are supported. Tracks session completion and focus score (calculated automatically based on break frequencies).
*   **Interactive Statistics Dashboard**:
    *   **Category Breakdown**: A Doughnut chart showing your split between tasks, habits, and sessions.
    *   **All Time Overview**: A Bar chart displaying weekly completion progress.
    *   **Daily Streak Heatmap**: A calendar heatmap showing consecutive days where tasks/habits were completed.
*   **User Profiles & Settings**: Set a custom avatar (with client-side circle crop uploader), update nicknames, specify pronouns, and set status (Online, Away, Busy, Offline).
*   **Secure Authentication**: Secure registration and login using salted password hashing (`bcryptjs`) and stateless session tokens (`jsonwebtoken`).

---

## 🛠 Tech Stack

*   **Frontend**: React (Next.js Pages Router), Vanilla CSS, Chart.js (with `react-chartjs-2`), FontAwesome, CSS Transitions.
*   **Backend API**: Serverless Next.js API Routes (`/pages/api/*`).
*   **Database**: Serverless PostgreSQL (e.g. Supabase, Neon).
*   **ORM**: Prisma Client.
*   **Authentication**: JSON Web Tokens (JWT) + bcryptjs password hashing.
*   **Hosting**: Vercel (Frontend & Serverless API functions).

