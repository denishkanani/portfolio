# Live GitHub Repositories, VNSGU Education Details & Spacing Refinement

This update removes all sample "Flagship digital products & systems" projects, replaces them with live repositories loaded directly from Denish Kanani's GitHub profile, specifies Veer Narmad South Gujarat University (VNSGU) in the BCA Education Journey, and tightens vertical spacing across every section for a cohesive, compact editorial rhythm.

---

## User Review & Critical Decisions

> [!IMPORTANT]
> All core scope and design preferences below were confirmed during clarification and will govern execution once you approve this plan.

- **Confirmed Decision 1 — Live GitHub Repository Integration**: Remove the four sample showcase projects completely and auto-load public repositories directly from the `denishkanani` GitHub profile via a server-side proxy endpoint with clean loading, empty, and error states.
- **Confirmed Decision 2 — VNSGU University Attribution**: Display **Veer Narmad South Gujarat University (VNSGU)** explicitly under the Bachelor of Computer Applications (BCA) milestone alongside the Semester 1 through Semester 6 `Pass` progression.
- **Confirmed Decision 3 — Compact Balanced Spacing**: Tighten excessive vertical section padding (`py-24 md:py-32`) and header gaps across Hero, Marquee, Works, About, Education, and Contact into a balanced, tighter vertical rhythm (`py-16 md:py-20`) while preserving comfortable visual breathing room.

---

## 1. Overview & Core Concept

- **What It Does**: Transforms the portfolio's Works showcase into a live **GitHub Repositories** showcase backed by real public repository metadata (repository name, description, primary language, star/fork counts, last updated year, topics, and direct links to open the repository or live homepage), pairs the **BCA (Sem 1–6 · Pass)** record with **Veer Narmad South Gujarat University (VNSGU)**, and harmonizes vertical spacing throughout the page.
- **Target Audience / Persona**: Technical recruiters, hiring managers, and engineering leads evaluating Denish Kanani's real open-source repositories, AI/ML and Data Science capabilities, and VNSGU academic credentials.
- **Key Value**: Eliminates unverified placeholder case studies so every project card on the portfolio maps 1-to-1 to an authentic repository on GitHub while reducing unnecessary scroll distance between sections.

---

## 2. User Experience & Visual Design

### Key User Flows

1. **Works / GitHub Repositories Flow**:
   - On page load, the portfolio requests live repository data from the backend GitHub endpoint.
   - While loading, subtle skeleton cards preserve layout stability with zero layout shift.
   - Once loaded, visitors can filter repositories dynamically by primary language (derived from actual repo languages, plus an `All` tab) and click any repository card to inspect full details in an editorial modal or open the repository directly on GitHub.
   - If the GitHub profile has zero public repositories yet or GitHub rate-limits the request, a clean empty/fallback state is shown with a direct button to open `GitHub` without exposing raw URLs unnecessarily or breaking the layout.
2. **Education Journey Flow**:
   - Scrolling to **Education Journey** (or clicking **BCA Graduate** in the hero) presents `10th Standard (SSC) · 70% · Pass`, `12th Standard (HSC) · 70% · Pass`, and `Bachelor of Computer Applications (BCA) — Veer Narmad South Gujarat University (VNSGU)` with the 3-year / Sem 1–6 `Pass` breakdown cleanly aligned.
3. **Compact Balanced Rhythm**:
   - Reduced top/bottom section padding and tightened gap spacing allow visitors to move smoothly from Hero → Marquee → GitHub Repositories → About & Craft → Education Journey → Contact with noticeably less dead vertical space.

### Visual Identity & Theme

- **Aesthetic Direction**: Stark architectural dark obsidian editorial portfolio aligned with modern high-craft developer showcases, strictly adhering to zero-pill metadata discipline (unboxed text with `·` and `/` separators, no static pill capsules or ghost watermarks).
- **Color Palette & Mood**:
  - `--color-obsidian` (`#050505`) primary canvas (60%)
  - `--color-surface` (`#0D0D10`) and `--color-hairline` (`#222228`) structural surfaces and 1px dividers (30%)
  - `--color-accent` (`#F2B705`) warm gold reserved strictly for primary CTAs, active tabs, and high-intent focus highlights (10%)
- **Typography & Hierarchy**:
  - *Display*: `Bricolage Grotesque` (equal-weight `Denish Kanani` hero lockup and section titles)
  - *Body*: `Plus Jakarta Sans` (15px–16px prose)
  - *Tabular / Numerical*: `JetBrains Mono` (`tabular-nums` for percentages, years, star counts, and semester status)
- **Interactive Feedback & Motion**:
  - Smooth Lenis inertial scroll, compositor-only hover lifts (`transform`, `opacity`), animated language filter indicator, crisp loading skeletons, and `ESC`-dismissible repository detail drawer/modal.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1 — Server-Side GitHub API Proxy vs. Direct Browser Fetch**:
  - *Chosen Approach*: Add a lightweight server route (`/api/github/repos`) that fetches `https://api.github.com/users/denishkanani/repos?sort=updated&per_page=12`, normalizes repository fields, caches results in memory for 10 minutes, and forwards clean JSON to the client.
  - *Why*: Avoids browser CORS/rate-limit spikes, allows optional `GITHUB_TOKEN` header support if ever added, and keeps error/empty responses predictable.
  - *Alternatives Considered*: Direct client-side `fetch('https://api.github.com/...')`, which hits unauthenticated per-IP 60 req/hr limits faster on shared networks.
- **Decision 2 — Card Visual Treatment Without Placeholder Images**:
  - *Chosen Approach*: Render clean architectural typographic repository cards (display title, unboxed language & year metadata, description, tabular stars/forks/update metrics, and direct GitHub link) rather than recycling unrelated hardware/fintech stock renders.
  - *Why*: Prevents visual mismatch between generic generated artwork and real code repositories while respecting zero-broken-image discipline.
- **Decision 3 — Dynamic Language Filter Tabs**:
  - *Chosen Approach*: Derive filter tabs dynamically from the actual languages returned by the live repositories (`All`, `Python`, `TypeScript`, etc.) instead of hardcoding categories that might be empty.
  - *Why*: Ensures every clickable filter tab always corresponds to real repositories present on the profile.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

### Architecture & Component Flow

```
┌──────────────────────────────────────────────────────────────────────┐
│                         Browser (React + Lenis)                      │
│                                                                      │
│  ┌──────────────┐   ┌────────────────────┐   ┌────────────────────┐  │
│  │ HeroSection  │──▶│  WorksSection      │   │ EducationSection   │  │
│  │ (Specialty   │   │  (Live GitHub      │   │ (10th, 12th,       │  │
│  │  Redirects)  │   │   Repo Grid +      │   │  BCA · VNSGU       │  │
│  └──────────────┘   │   Modal + States)  │   │  Sem 1–6 Pass)     │  │
│                     └─────────┬──────────┘   └────────────────────┘  │
└───────────────────────────────┼──────────────────────────────────────┘
                                │ GET /api/github/repos
                                ▼
┌──────────────────────────────────────────────────────────────────────┐
│                     Express Backend (server.ts)                      │
│                                                                      │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │  In-Memory Cache (10 min TTL) + GitHub REST API Client         │  │
│  │  • Filters non-fork / public repos for denishkanani            │  │
│  │  • Maps name, description, language, stars, topics, html_url   │  │
│  │  • Handles empty repository list & upstream error gracefully   │  │
│  └────────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────┘
```

### Data Model & State

- **GitHub Repository Entity**: Normalized server response containing `id`, `name`, `description`, `language`, `topics`, `stars`, `forks`, `updatedAt`, `htmlUrl`, and `homepageUrl`.
- **Works State Machine**: Explicit `loading` → `ready` (with repos or empty state) | `error` (with retry button and direct GitHub profile link), plus active language filter and selected repository modal state.
- **Education Model**: `10th Standard (SSC) · 70% · Pass`, `12th Standard (HSC) · 70% · Pass`, and `Bachelor of Computer Applications (BCA)` with institution explicitly set to **Veer Narmad South Gujarat University (VNSGU)** and Semester 1–6 `Pass` statuses.
- **Spacing Scale**: Standardize section rhythm (`py-16 md:py-20` instead of `py-24 md:py-32`, tighter hero top/bottom margins, and `mb-10` section header spacing) across all components.
