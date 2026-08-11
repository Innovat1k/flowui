# 💼 FlowUI – Premium Conversion Funnel

![CI Pipeline](https://github.com/Innovat1k/flowui/actions/workflows/ci.yml/badge.svg)

A 3-step onboarding funnel designed to be ultra-smooth, accessible, and optimized for perceived performance.

⚡ **Live Demo:** [https://flowui-kappa.vercel.app/]

## 🎬 Preview

### Desktop Experience

| Landing Page | Step 2 — Offer Selection | Success Screen |
|:---:|:---:|:---:|
| ![Landing](/public/screenshots/desktop-home.png) | ![Step 2](/public/screenshots/desktop-step2-offer.png) | ![Success](/public/screenshots/desktop-success.png) |

### Mobile Experience

![Mobile Review](/public/screenshots/mobile-review.png)

---

### Interactive Demo

![FlowUI Demo](/public/screenshots/demo.gif)

## 🧭 Table of Contents

* [Description](#description)
* [Features](#features)
* [Accessibility](#accessibility)
* [Technologies](#technologies)
* [Installation & Usage](#installation--usage)
* [Project Structure](#project-structure)
* [Roadmap](#roadmap)
* [Contributing](#contributing)
* [License](#license)
* [Author](#author)

## Description

**FlowUI** is a premium multi-step conversion funnel built to demonstrate advanced frontend engineering practices. Rather than simply collecting user data, it focuses on solving common UX issues found in onboarding and checkout flows, such as data loss, abrupt transitions, and poor accessibility.

This project focuses on:

1. **Atomic and performant state management** using Jotai with local persistence.
2. **Smooth animation choreography** powered by Framer Motion.
3. **Production-grade accessibility** including focus management, ARIA support, and keyboard navigation.

### Goals

* Achieve a Lighthouse score of **95+** across all categories.
* Ensure **zero data loss** on page refresh.
* Deliver a clean, typed, and tested codebase suitable for startup and scale-up environments.

## Features

### ✅ Core (v1)

* 3-step navigation synchronized with the URL (`/tunnel/1`, `/tunnel/2`, etc.)
* Smooth animated transitions between steps (slide + fade)
* Real-time form validation using React Hook Form and Zod
* Data persistence via `sessionStorage`
* Automatic focus management and screen-reader announcements

### 🚧 Planned (v2)

* Command Palette (`Cmd + K`) for power-user navigation
* Stripe Elements integration in test mode
* End-to-end testing with Playwright

## Accessibility

* **WCAG Level AA** compliance with verified color contrast and touch targets ≥ 44px.
* **Full keyboard support** including Tab, Shift+Tab, and Enter navigation.
* **Screen reader support** using `aria-live="polite"` and `aria-current="step"`.
* **Reduced motion support** through `prefers-reduced-motion`.

## Technologies

| Category           | Choice                                      |
| ------------------ | ------------------------------------------- |
| Frontend           | Next.js 14+ (App Router), React, TypeScript |
| Testing            | Vitest, React Testing Library, jsdom        |
| Styling            | Tailwind CSS, clsx, tailwind-merge          |
| State Management   | Jotai (`atomWithStorage`)                   |
| Forms & Validation | React Hook Form, Zod, @hookform/resolvers   |
| Animations         | Framer Motion                               |
| CI/CD              | **GitHub Actions**                          |
| Deployment         | Vercel                                      |

## Installation & Usage

```bash
# Clone the repository
git clone https://github.com/Innovat1k/flowui.git

# Navigate into the project
cd flowui

# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm run test
```

## Project Structure

```text
src/
├── app/                # Next.js App Router (routes, layouts)
├── components/
│   ├── tunnel/         # StepWrapper, StepIndicator, NavigationButtons
│   ├── steps/          # Step1Offer, Step2Personalization, Step3Review
│   └── ui/             # Buttons, Inputs, Cards
├── lib/                # Jotai store, Zod schemas, utilities
├── hooks/              # Custom hooks
├── types/              # TypeScript definitions
└── tests/              # Vitest + RTL setup and test files
```

### Architecture

The project follows a **feature-based architecture** with a strict separation between state management (`lib/`) and presentation (`components/`) to maximize maintainability and scalability.

## Roadmap

See [ROADMAP.md](./ROADMAP.md) for planned features and development milestones.

## Contributing

🚫 Direct contributions (pull requests) are currently disabled because this project serves as a personal portfolio showcase.

You can still:

* Open an issue for bug reports or feature suggestions.
* Reach out directly for feedback, collaboration, or opportunities.

## License

This project is licensed under the MIT License.

You are free to fork, modify, and use the code. Please refrain from submitting pull requests.

See [LICENSE](./LICENSE) for details.

## Author

**Heïdi Al Ihmid Jeremia** – Innovat1k

Open to collaboration, feedback, freelance opportunities, and frontend engineering discussions.
