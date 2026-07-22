# FlowUI — Development Roadmap

**Current Version:** v0.1 🚧 In Progress

---

## 📅 Phase 1: Foundation & State Management (Days 1–3)

### Day 1 — Setup & Configuration

* [x] Initialize Next.js + TypeScript + Tailwind CSS
* [x] Configure Vitest, React Testing Library, and jsdom
* [x] Create feature-based folder structure

🎯 **Deliverable:** Fully functional development and testing environment.

### Day 2 — Typing & Validation

* [x] Define TypeScript types (`TFormData`, `TStep`)
* [x] Create Zod validation schemas for Steps 1 and 2

🎯 **Deliverable:** Strictly typed and validated data models.

### Day 3 — State Management (Jotai)

* [x] Create atoms (`currentStepAtom`, `formDataAtom`) with `sessionStorage` persistence
* [x] Create derived atom `canProceedAtom`
* [x] Write unit tests for store logic (English only)

🎯 **Deliverable:** Persistent and tested global state management.

---

## 📅 Phase 2: Forms & Navigation (Days 4–6)

### Day 4 — Core Components & Step 1

* [x] Create reusable UI components (Button, Input, ErrorMessage)
* [x] Build `Step1Offer` with React Hook Form connected to Jotai

🎯 **Deliverable:** First step fully functional with real-time validation.

### Day 5 — Steps 2 & 3

* [x] Build `Step2Personalization`
* [x] Build `Step3Review`
* [x] Connect all screens to the global store

🎯 **Deliverable:** All three steps rendered and synchronized.

### Day 6 — Navigation Logic & URL Sync

* [x] Implement `useStepNavigation`
* [x] Synchronize step state with URL using App Router
* [x] Handle browser back/forward navigation

🎯 **Deliverable:** Smooth navigation with URL synchronization and refresh resilience.

---

## 📅 Phase 3: Animations & UX Polish (Days 7–8)

### Day 7 — Framer Motion Choreography

* [x] Implement `AnimatePresence` for page transitions
* [x] Animate the progress indicator
* [x] Add micro-interactions to buttons and form fields

🎯 **Deliverable:** Smooth 60 FPS user experience.

### Day 8 — Accessibility & Responsive Design

* [x] Implement focus management (auto-focus on step headings, logical tab order) (Note: Focus trap not applicable as no modals are used)
* [x] Add ARIA attributes (`aria-live`, `aria-current`)
* [x] Verify mobile responsiveness and touch targets

🎯 **Deliverable:** WCAG AA compliant experience across devices.

---

## 📅 Phase 4: Testing, Performance & Deployment (Days 9–10)

### Day 9 — Integration Testing & Optimization

* [ ] Write integration tests for onboarding steps
* [ ] Perform Lighthouse audit and optimization
* [ ] Review JavaScript bundle size

🎯 **Deliverable:** Stable, optimized, and tested application.

### Day 10 — Documentation & Deployment

* [ ] Finalize documentation
* [ ] Add screenshots and demo GIFs
* [ ] Deploy to Vercel
* [ ] Perform final linting and code review

🎯 **Deliverable:** Production-ready portfolio project.

---

## 💡 Future Ideas (Not Actively Developed)

FlowUI is currently maintained as a **Portfolio MVP**.

### Feature Extensions

* [ ] Command Palette (`Cmd + K`)
* [ ] Stripe Elements checkout simulation
* [ ] Dark Mode support with Tailwind CSS
* [ ] Internationalization (i18n) using `next-intl`

---

## 📊 Success Metrics

| Metric                                                             | Target   |
| ------------------------------------------------------------------ | -------- |
| Lighthouse Score (Performance, Accessibility, SEO, Best Practices) | ≥ 95     |
| Test Coverage                                                      | ≥ 70%    |
| JavaScript Bundle Size (excluding React)                           | < 200 KB |
| Accessibility Violations                                           | 0        |
| Delivery Time                                                      | 10 Days  |

---

> This roadmap reflects a portfolio-quality delivery standard. For client projects, scope and timelines can be adjusted according to business requirements.
