---
type: Page
title: Unified Trader Team Platform Architecture Document
description: null
icon: null
createdAt: '2025-08-02T01:37:38.638Z'
creationDate: 2025-08-01 20:37
modificationDate: 2025-08-14 16:43
tags: []
coverImage: null
---

# Unified Trader Team Platform Architecture Document

## Introduction / Preamble

This document outlines the overall project architecture for the Unified Trader Team Platform, including backend systems, shared services, and non-UI specific concerns. Its primary goal is to serve as the guiding architectural blueprint for AI-driven development, ensuring consistency and adherence to chosen patterns and technologies.

**Relationship to Frontend Architecture:** This project includes a significant user interface. A separate Frontend Architecture Document will be required to detail the frontend-specific design and MUST be used in conjunction with this document. Core technology stack choices documented herein are definitive for the entire project.

## Table of Contents

- Technical Summary

- High-Level Overview

- Architectural / Design Patterns Adopted

- Component View

- Project Structure

- API Reference

- Data Models

- Core Workflow / Sequence Diagrams

- Definitive Tech Stack Selections

- Infrastructure and Deployment Overview

- Error Handling Strategy

- Coding Standards

- Overall Testing Strategy

- Security Best Practices

- Change Log

- Prompt for Design Architect

## Technical Summary

The architecture for the Unified Trader Team Platform is a **monorepo** managed by Turborepo, designed for deployment on **Vercel**. It comprises a **Next.js** TypeScript frontend application and a **Python FastAPI** backend service. The backend will be deployed as Vercel Serverless Functions, handling trading logic and communication with brokerage APIs. Data persistence will be managed by a cloud-hosted **PostgreSQL** database.

## High-Level Overview

The system is designed as a web application with a distinct separation between the user-facing interface and the backend trading engine. The monorepo structure allows for shared code and types, simplifying development and ensuring consistency. The user interacts with the Next.js web app, which in turn communicates with the FastAPI backend via a RESTful API to control and monitor the trading agents.

Code snippet

```text
graph TD
    subgraph "Unified Trader Team Platform"
        User -- "Interacts (HTTPS)" --> Frontend[Next.js Web App];
        Frontend -- "API Calls (HTTPS)" --> Backend[FastAPI Backend API];
    end
    Backend -- "API Calls" --> Brokerage[Brokerage API e.g., Alpaca];
    Backend -- "Reads/Writes" --> Database[(PostgreSQL Database)];
    Brokerage -- "Market Data" --> Backend;
    classDef internal fill:#e6f3ff,stroke:#0066cc,stroke-width:2px;
    classDef external fill:#f2f2f2,stroke:#333,stroke-width:2px;
    class User,Frontend,Backend,Database internal;
    class Brokerage external;
```

## Architectural / Design Patterns Adopted

- **Monorepo:** Manages the frontend, backend, and shared packages in a single repository using Turborepo to optimize build processes and dependency management.

- **Serverless Functions:** The FastAPI backend will be deployed as serverless functions on Vercel, allowing for scalability and cost-efficiency.

- **Repository Pattern:** The backend will use the repository pattern to abstract data persistence logic, separating the business logic from the database implementation.

- **Dependency Injection:** The FastAPI framework's native dependency injection will be used to manage dependencies and improve testability in the backend.

## Component View

The system is composed of the following major components:

- **Frontend (Next.js App):** Responsible for rendering the user dashboard, settings pages, and all user interactions. It fetches data from and sends commands to the Backend API.

- **Backend API (FastAPI Service):** The central hub of the application. It exposes REST endpoints, manages the state of trading agents, executes commands (start/stop), and retrieves data from the database.

- **Trading Logic Core (Python Module):** A distinct module within the backend service containing the pure trading algorithms and logic for interacting with brokerage APIs. It is called by the API layer but is independent of the web framework.

- **Database (PostgreSQL):** Stores user credentials (encrypted), API keys (encrypted), trade history, and agent status logs. A Vercel-friendly provider like Supabase or Neon is recommended.

- **Brokerage API (External):** The third-party brokerage service (e.g., Alpaca) that the Trading Logic Core interacts with to place trades and get account information.

Code snippet

```text
graph TD
    subgraph "Monorepo / Vercel"
        Frontend[Next.js App] -- "JSON/HTTP API" --> Backend_API[Backend API FastAPI];
        Backend_API -- "Calls" --> Trading_Core[Trading Logic Core];
        Trading_Core -- "CRUD" --> Database[(PostgreSQL)];
        Trading_Core -- "Executes Trades" --> Brokerage_API[Brokerage API];
    end
    User -- "Uses" --> Frontend;
    classDef system fill:#e6f3ff,stroke:#0066cc,stroke-width:2px;
    classDef external fill:#f2f2f2,stroke:#333,stroke-width:2px;
    class Frontend,Backend_API,Trading_Core,Database system;
    class User,Brokerage_API external;
```

## Project Structure

The Turborepo project will be structured as follows to promote code sharing and separation of concerns:

Plaintext

```text
{project-root}/
├── apps/
│   ├── web/          # Next.js frontend application
│   │   ├── app/
│   │   └── package.json
│   └── api/          # FastAPI backend service
│       ├── app/
│       └── requirements.txt
├── packages/
│   ├── ui/           # Shared React components (e.g., buttons, charts)
│   ├── config/       # Shared configurations (e.g., ESLint, TypeScript)
│   └── shared-types/ # Shared TypeScript types/interfaces for API contracts
└── package.json
```

## API Reference

The backend will expose the following key internal REST API endpoints.

#### Internal APIs Provided

- `GET /api/v1/agents`

    - Description: Retrieves the status and basic P&L for all trading agents.

    - Success Response (`200 OK`): `[{ "id": "uuid", "name": "Agent 1", "status": "running", "pnl": 123.45 }]`

- `POST /api/v1/agents/{agent_id}/start`

    - Description: Starts a specific trading agent.

    - Success Response (`204 No Content`):

- `POST /api/v1/agents/{agent_id}/stop`

    - Description: Stops a specific trading agent.

    - Success Response (`204 No Content`):

- `GET /api/v1/portfolio/summary`

    - Description: Retrieves the overall portfolio summary.

    - Success Response (`200 OK`): `{ "total_pnl": 500.75, "total_value": 10500.75 }`

## Data Models

#### `TradingAgent`

- **Description:** Represents a single trading agent instance.

- **Schema:**

    TypeScript

    ```typescript
    interface TradingAgent {
      id: string; // UUID
      name: string;
      status: 'running' | 'stopped' | 'error';
      strategy_name: string;
      asset_class: string;
    }
    ```

#### `Trade`

- **Description:** Represents a single executed trade.

- **Schema:**

    TypeScript

    ```typescript
    interface Trade {
      id: string; // UUID
      agent_id: string;
      symbol: string;
      quantity: number;
      price: number;
      side: 'buy' | 'sell';
      timestamp: Date;
    }
    ```

## Core Workflow / Sequence Diagrams

#### User Starts a Trading Agent

Code snippet

```text
sequenceDiagram
    participant User
    participant Frontend (Next.js)
    participant Backend (FastAPI)
    participant Trading Core
    participant Brokerage API
    User->>Frontend: Clicks "Start" on Agent X
    Frontend->>Backend: POST /api/v1/agents/X/start
    Backend->>Trading Core: start_agent(agent_id='X')
    Trading Core->>Brokerage API: Verify connection & credentials
    Brokerage API-->>Trading Core: Connection OK
    Trading Core-->>Backend: Agent started successfully
    Backend-->>Frontend: 204 No Content
    Frontend->>User: Show "Running" status for Agent X
```

## Definitive Tech Stack Selections

The following technologies are selected for the project. Versions should be pinned to ensure stability.

| Category           | Technology     | Version / Details | Description / Purpose                                 |
| :----------------- | :------------- | :---------------- | :---------------------------------------------------- |
| **Languages**      | TypeScript     | 5.x               | Primary language for frontend and shared packages.    |
|                    | Python         | 3.11              | Primary language for backend trading logic (FastAPI). |
| **Runtime**        | Node.js        | 20.x              | Frontend execution environment.                       |
| **Frameworks**     | Next.js        | 14.x              | Frontend React framework.                             |
|                    | FastAPI        | Latest            | High-performance backend API framework.               |
| **Databases**      | PostgreSQL     | 15+               | Relational data store (via Supabase or Neon).         |
| **Cloud Platform** | Vercel         | N/A               | Primary hosting and deployment platform.              |
| **Infrastructure** | Turborepo      | Latest            | High-performance build system for monorepos.          |
|                    | Docker         | Latest            | For containerized local development environment.      |
| **UI Libraries**   | Tailwind CSS   | 3.x               | Utility-first CSS framework.                          |
| **Testing**        | Jest & RTL     | Latest            | Frontend unit/integration testing.                    |
|                    | Pytest         | Latest            | Backend unit/integration testing.                     |
|                    | Playwright     | Latest            | End-to-end testing framework.                         |
| **CI/CD**          | GitHub Actions | N/A               | Continuous Integration/Deployment.                    |

## Infrastructure and Deployment Overview

- **Cloud Provider:** Vercel

- **Infrastructure as Code (IaC):** Not required for Vercel's managed platform, but database setup may be managed via the provider's console or Terraform.

- **Deployment Strategy:** CI/CD pipeline via GitHub Actions will trigger deployments to Vercel on every push to the `main` branch (for production) and pull requests (for preview deployments).

- **Environments:** Vercel provides Production, Staging (via Git branches), and Preview environments automatically.

- **Rollback Strategy:** Vercel allows for instant rollbacks to previous deployments via its dashboard.

## Error Handling Strategy

- **Logging:** Structured JSON logging will be used for both frontend and backend services to integrate with Vercel's log drains.

- **Backend:** FastAPI will use custom exception handlers to return standardized JSON error responses.

- **Frontend:** The frontend will use a global error boundary to catch unexpected errors and display a user-friendly message. API call errors will be handled locally to show contextual feedback (e.g., "Failed to start agent").

## Coding Standards

- **Style Guide & Linter:** Prettier and ESLint for TypeScript/Next.js; Black and Flake8 for Python/FastAPI. Configurations will be shared in the `packages/config` directory.

- **Naming Conventions:** `camelCase` for TypeScript variables/functions, `PascalCase` for components/types. `snake_case` for Python variables/functions.

- **Unit Test File Organization:** Test files will be co-located with source files (e.g., `component.test.ts`) or in a parallel `tests/` directory for Python.

## Overall Testing Strategy

- **Unit Tests:** Will cover individual components (React) and functions (backend logic) in isolation.

- **Integration Tests:** Will test API endpoints in the backend by making requests and asserting responses against a test database.

- **End-to-End (E2E) Tests:** A Playwright suite will test critical user flows like logging in and starting/stopping an agent.

## Security Best Practices

- **Secrets Management:** All API keys, database URLs, and other secrets will be stored as Environment Variables in the Vercel project settings, never in code.

- **Input Validation:** FastAPI will use Pydantic for rigorous validation of all incoming API request data.

- **Authentication:** A secure authentication mechanism (e.g., NextAuth.js) will be implemented to protect all endpoints and UI views.

## Change Log

| Change        | Date       | Version | Description                               | Author    |
| :------------ | :--------- | :------ | :---------------------------------------- | :-------- |
| Initial Draft | 2025-08-01 | 1.0     | First draft of the Architecture Document. | Ava Patel |

---
