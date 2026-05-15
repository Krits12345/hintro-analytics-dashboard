# Hintro Dashboard

A responsive analytics dashboard built for the Hintro Frontend Assignment using React + Vite.

The goal of this project was not only to recreate the provided Figma design, but also to build a production-style dashboard experience that handles multiple user states, API-driven content, empty states, responsiveness, and real-world frontend behaviors.

The application supports two user modes:

- **U1** → New user experience with empty states and onboarding-style prompts
- **U2** → Active user experience with populated metrics, analytics, charts, and call history

Beyond the assignment requirements, additional focus was placed on component reusability, UI polish, loading states, feedback workflows, and maintainable architecture.

---

## Live Demo

**Deployed Link:** [Add Vercel URL]

**Video Walkthrough:** [Add Video URL]

---

## Tech Stack

- React + Vite
- Tailwind CSS
- Axios
- TanStack React Query
- React Router
- Recharts
- Framer Motion
- React CountUp
- LocalStorage

---

## Key Design Decisions

- Used **React Query** for API caching, retries, and loading state management
- Implemented reusable components for cards, charts, tables, and empty states
- Added skeleton loaders and error handling for smoother UX
- Stored selected user, feedback, and theme preferences using LocalStorage
- Designed separate experiences for new users and active users
- Built with responsive layouts for desktop, tablet, and mobile screens

---

## Features

### Dashboard & Analytics

- Dynamic user switching (`u1` / `u2`)
- API-driven dashboard metrics
- Animated statistics using React CountUp
- Call activity analytics and charts
- Knowledge usage progress tracking
- Refresh dashboard with live timestamp updates

### User Experiences

- Empty state experience for new users (`u1`)
- Active dashboard experience for existing users (`u2`)
- CTA-driven onboarding states
- Responsive layouts across desktop, tablet, and mobile

### Call History

- Search functionality
- Client filtering
- Sorting support
- Duration and date formatting utilities

### Feedback System

- Feedback modal
- Feedback history page
- LocalStorage persistence
- Individual delete + clear-all support

### UX Improvements

- Skeleton loading states
- Error states with retry support
- Dark / Light mode persistence
- Hover interactions and smooth transitions
- Robust handling for null and empty API responses

---

## API Endpoints

The app consumes the following APIs:

```http
GET /api/auth/profile
GET /api/auth/dashboard
GET /api/call-sessions/stats
GET /api/call-sessions?limit=10