# Implementation Plan - FAWE Uganda Website

Build a trendy, user-friendly, and visually appealing website for the Forum for African Women Educationalists (FAWE) Uganda Chapter. The project includes a public-facing website with comprehensive information about programs, impact, and resources, along with a simulated CMS/CRM interface for managing media and contacts.

## Scope Summary
- **Public Website:** Home, Who We Are, Programs, Approaches, Media Center, Resources, Get Involved, and Contact.
- **Visual Style:** Modern, impactful, using FAWE branding colors (implied purple/gold or professional NGO palette), high-quality imagery, and responsive design.
- **Simulated CMS/CRM:** A protected admin dashboard to manage:
    - Videos, Audios, Photos, PDFs (Media Center).
    - Programs and News updates.
    - CRM for donor/subscriber management and contact inquiries.
- **Key Features:** Hero slider, Impact counters, Partner carousel, Newsletter subscription, and Donation call-to-action.

## Non-Goals
- Real-time server-side persistence (Supabase is NOT available).
- Actual file uploading to a server (simulated with local state/placeholders).
- Live email sending (simulated).

## Assumptions & Open Questions
- **Persistence:** All "CMS/CRM" changes will be stored in `localStorage` for the duration of the browser session.
- **Auth:** A simple "Admin Login" simulation will grant access to the CMS/CRM dashboard.
- **Assets:** Will use high-quality placeholder images/videos representing African education and empowerment.

## Affected Areas
- **Frontend (React/Vite):** Core application structure, routing, and state management.
- **UI Components (Shadcn/UI):** Navigation, Hero sliders, Cards, Forms, Tables for CRM, and Modals for CMS.
- **State Management:** React Context or `localStorage` for simulating the CMS/CRM data layer.

## Ordered Phases

### Phase 1: Foundation & Navigation
- Setup routing (`react-router-dom`).
- Create a responsive Navbar and Footer based on the user's provided "Quick Links" and "Address".
- Implement basic layout wrapper.

### Phase 2: Public Home Page & Branding
- **Hero Section:** Implement the 6-slide carousel with the provided text (Janet Museveni, Visionary Award, Protect the Girl, etc.).
- **Mission/Goal Section:** Display "Breaking Barriers..." and the overall goal/strategic objectives.
- **Focus Areas:** Grid layout for the 6 focus areas (Education Support, Protection, STEM, etc.).
- **Impact Section:** Animated counters for Scholarships, People Impacted, etc.

### Phase 3: Program & News Pages
- **Programs Listing:** Cards for VACiS, REAL Fathers, HEAP, STAFF Bursary, SHARE, FORBERG.
- **News & Updates:** Blog-style listing.
- **Media Center:** Filterable gallery for Photos, Videos (YouTube embeds), Audios, and PDF links.

### Phase 4: CMS / CRM Admin Dashboard
- **Admin Layout:** Sidebar-based dashboard.
- **Media Management:** Interface to "add/edit/delete" media items (stored in `localStorage`).
- **CRM:** Table view of simulated subscribers and contact form submissions.
- **Program/News Management:** Forms to update the content seen on the public site.

### Phase 5: Polish & Visual Appeal
- Add Framer Motion animations for "trendy" feel.
- Final CSS styling for "strong visual appeal".
- Responsive testing across mobile/tablet/desktop.

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Build the entire multi-page application, interactive components, and simulated CMS/CRM.

**Per-agent instructions:**
### 1. frontend_engineer
- **Phases:** 1-5
- **Scope:** Create a complete React application. Use `lucide-react` for icons and `framer-motion` for animations. 
- **Files:**
    - `src/App.tsx`: Main routing and layout.
    - `src/components/layout/`: Navbar, Footer, Sidebar.
    - `src/pages/`: Home, WhoWeAre, Programs, MediaCenter, Admin (CMS/CRM).
    - `src/hooks/use-cms-data.ts`: Custom hook to manage `localStorage` state for the CMS/CRM simulation.
- **Depends on:** none
- **Acceptance criteria:**
    - Responsive navigation matching the requested structure.
    - Working hero carousel on the home page.
    - Functional "Admin" area where "media" can be added to the gallery via local state.
    - Visually "trendy" design with consistent branding.
    - All text from the user request must be present in the initial state of the app.
