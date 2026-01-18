---
type: Page
title: Unified Trader Team Platform Frontend Architecture Document
description: null
icon: null
createdAt: '2025-08-02T02:48:54.139Z'
creationDate: 2025-08-01 21:48
modificationDate: 2025-08-14 03:13
tags: []
coverImage: null
---

# Unified Trader Team Platform Frontend Architecture Document

## Table of Contents

- Introduction

- Overall Frontend Philosophy & Patterns

- Detailed Frontend Directory Structure

- Component Breakdown & Implementation Details

- State Management In-Depth

- API Interaction Layer

- Routing Strategy

- Build, Bundling, and Deployment

- Frontend Testing Strategy

- Accessibility (AX) Implementation Details

- Performance Considerations

- Internationalization (i18n) and Localization (l10n) Strategy

- Frontend Security Considerations

- Change Log

## Introduction

This document details the technical architecture for the frontend of the Unified Trader Team Platform. It complements the main Architecture Document and the UI/UX Specification. It builds upon the foundational decisions (e.g., overall tech stack, CI/CD) defined in the main Architecture Document.

- **Link to Main Architecture Document:** `docs/architecture.md`

- **Link to UI/UX Specification:** `docs/front-end-spec.md`

## Overall Frontend Philosophy & Patterns

- **Framework & Core Libraries:** As defined in the main Architecture Document, we will use **Next.js 14.x** with **TypeScript**.

- **Component Architecture:** We will use a combination of a headless component library like **shadcn/ui** (which works seamlessly with Tailwind CSS) for foundational elements (Buttons, Inputs, Modals) and custom-built components for complex, domain-specific views (e.g., `AgentDashboard`, `PnLChart`).

- **State Management Strategy:** **Zustand** will be used for managing global client-side state, such as user session and UI notifications. It offers simplicity and power without the boilerplate of Redux.

- **Data Flow:** Client-server state (data fetched from our backend API) will be managed by **TanStack Query (React Query)**. This will handle caching, re-fetching, and optimistic updates.

- **Styling Approach:** **Tailwind CSS** will be used for styling, following a utility-first approach as defined in the main Architecture Document.

## Detailed Frontend Directory Structure

The frontend application (`apps/web`) will follow a structure based on the Next.js App Router to promote feature-based modularity.

Plaintext

```text
apps/web/
├── src/
│   ├── app/                # Next.js App Router: Pages/Layouts/Routes
│   │   ├── (auth)/         # Route group for auth pages
│   │   │   └── login/
│   │   │       └── page.tsx
│   │   ├── (main)/         # Route group for authenticated app
│   │   │   ├── layout.tsx    # Main app layout (sidebar, header)
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx
│   │   │   └── settings/
│   │   │       └── page.tsx
│   │   ├── api/              # API Routes (if needed for BFF pattern)
│   │   ├── globals.css     # Global styles and Tailwind directives
│   │   └── layout.tsx        # Root layout
│   ├── components/           # Shared/Reusable UI Components
│   │   ├── features/       # Components specific to a feature
│   │   │   ├── dashboard/
│   │   │   └── settings/
│   │   └── ui/               # Generic UI elements (from shadcn/ui)
│   ├── hooks/                # Global custom React Hooks
│   ├── lib/                  # Utility functions, helpers (e.g., utils.ts)
│   ├── services/             # API interaction layer
│   │   └── apiClient.ts
│   └── store/                # Zustand global state stores
│       ├── sessionStore.ts
│       └── uiStore.ts
└── tailwind.config.ts
```

## Component Breakdown & Implementation Details

### Component Naming & Organization

- **Naming Convention:** Components will be named with `PascalCase` (e.g., `AgentStatusCard.tsx`).

- **Organization:** Reusable, generic UI elements will live in `src/components/ui`. Feature-specific components will be co-located in `src/components/features/[featureName]`.

### Template for Component Specification

#### Component: `AgentStatusCard`

- **Purpose:** To display the real-time status and key metrics for a single trading agent.

- **Source File(s):** `src/components/features/dashboard/AgentStatusCard.tsx`

- **Props (Properties):** | Prop Name | Type | Required? | Default Value | Description | | :--- | :--- | :--- | :--- | :--- | | `agent` | `TradingAgent` | Yes | N/A | The trading agent object to display. | | `onStart` | `(agentId: string) => void` | Yes | N/A | Callback when start button is clicked. | | `onStop` | `(agentId: string) => void` | Yes | N/A | Callback when stop button is clicked. |

- **Key UI Elements / Structure:**

    HTML

    ```text
    <div class="card-container"> <div class="card-header">
        <h3>{agent.name}</h3>
        <span class="status-indicator {agent.status}"></span> </div>
      <div class="card-body">
        <p>Status: {agent.status}</p>
        <p>Strategy: {agent.strategy_name}</p>
      </div>
      <div class="card-footer">
        <button onClick={() => onStart(agent.id)}>Start</button>
        <button onClick={() => onStop(agent.id)}>Stop</button>
      </div>
    </div>
    ```

## State Management In-Depth

- **Chosen Solution:** **Zustand**.

- **Store Structure:**

    - `sessionStore.ts`: Will manage authentication state, user information, and securely held (in-memory) session tokens.

    - `uiStore.ts`: Will manage global UI state like notifications, toasts, and modal visibility.

## API Interaction Layer

- **HTTP Client Setup:** A singleton `axios` instance will be configured in `src/services/apiClient.ts`. It will include an interceptor to automatically attach the auth token from the `sessionStore` to outgoing requests.

- **Service Definitions:** API interactions will be managed with **TanStack Query**. Service functions will encapsulate the logic for fetching and mutating data.

    - Example: `useGetAgents()` hook that uses `useQuery` to call `GET /api/v1/agents`.

    - Example: `useStartAgent()` hook that uses `useMutation` to call `POST /api/v1/agents/{agent_id}/start`.

## Routing Strategy

- **Routing Library:** Next.js App Router.

- **Route Definitions:** | Path Pattern | Component/Page (`src/app/...`) | Protection | Notes | | :--- | :--- | :--- | :--- | | `/login` | `app/(auth)/login/page.tsx` | Public | | | `/dashboard` | `app/(main)/dashboard/page.tsx` | Authenticated | Main view after login. | | `/settings` | `app/(main)/settings/page.tsx` | Authenticated | For API key management. |

- **Route Guards / Protection:** The root layout for the `(main)` group (`src/app/(main)/layout.tsx`) will be a server component that checks for a valid session cookie/token. If invalid, it will redirect the user to `/login`.

## Build, Bundling, and Deployment

- **Build Scripts:** Standard Next.js scripts (`next dev`, `next build`, `next start`) will be used via Turborepo.

- **Environment Configuration Management:** Environment variables (e.g., `NEXT_PUBLIC_API_URL`) will be managed via `.env.local` for local development and Vercel Environment Variables for production.

- **Deployment:** Deployment will be handled automatically by the Vercel for Git integration, as specified in the main architecture.

## Frontend Testing Strategy

- **Component Testing:** **React Testing Library** with **Vitest** will be used to test individual components' rendering and interactions.

- **UI Integration/Flow Testing:** We will use React Testing Library to compose multiple components and test small user flows on a page (e.g., filling and submitting the API key form).

- **End-to-End UI Testing:** **Playwright** will be used for critical user journeys, as defined in the main architecture.

## Accessibility (AX) Implementation Details

- **Semantic HTML:** Prioritize semantic elements over generic `divs`.

- **ARIA Implementation:** Use ARIA attributes for custom components (like data tables and modals) to ensure they are accessible.

- **Testing Tools for AX:** We will integrate `jest-axe` into our component test suite to automatically catch accessibility violations during development.

## Performance Considerations

- **Minimizing Re-renders:** Use `React.memo` for expensive components and optimized selectors with Zustand to prevent unnecessary re-renders.

- **Virtualization:** For potentially long lists of trades or logs, we will use **TanStack Virtual** to ensure the UI remains performant.

- **Code Splitting:** Next.js App Router provides automatic route-based code splitting. We will use dynamic `import()` for large components that are not needed on the initial page load.

## Internationalization (i18n) and Localization (l10n) Strategy

Internationalization is not a requirement for the MVP of this project.

## Frontend Security Considerations

- **Cross-Site Scripting (XSS) Prevention:** We will rely on React's built-in JSX escaping.

- **Secure Token Storage:** Auth tokens will be stored in memory via the Zustand store and will not persist in `localStorage` or `sessionStorage`. For web, `HttpOnly` secure cookies will be used for session management.

- **API Key Exposure:** No sensitive API keys will be exposed to the client-side. The frontend will communicate with our backend, which then uses the secure keys.

## Change Log

| Change        | Date       | Version | Description                               | Author      |
| :------------ | :--------- | :------ | :---------------------------------------- | :---------- |
| Initial Draft | 2025-08-01 | 1.0     | First draft of the Frontend Architecture. | Phoenix Kim |
