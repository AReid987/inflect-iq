---
type: Page
title: Aigency Trades PRD
description: null
icon: null
createdAt: '2025-08-02T01:29:14.987Z'
creationDate: 2025-08-01 20:29
modificationDate: 2025-08-01 20:29
tags: []
coverImage: null
---

# Unified Trader Team Platform Product Requirements Document (PRD)

## Goal, Objective and Context

The primary goal of this project is to unify an existing command-line interface (CLI) trading application and a separate frontend application into a single, cohesive platform.

The objective is to re-platform these components into a modern Turborepo structure, integrate valuable features from the 'stockbot' project, and deploy the entire application on Vercel.

The context for this MVP is to serve a single user (the capital provider) who needs a reliable and simple interface to monitor and control the trading agents. The development, backtesting, and evaluation will be handled by a single developer.

## Functional Requirements (MVP)

- **Unified Codebase:** Migrate existing CLI backend logic and frontend UI code into a single Turborepo.

- **Trading Agent Control:** Users must be able to start, stop, and view the real-time status (e.g., running, stopped, error) of the trading agents from the UI.

- **Core Dashboard:** The UI must feature a dashboard displaying critical information:

    - Overall portfolio performance (P&L).

    - Status of each individual trading agent.

    - A log of recent trades or significant events.

- **'Stockbot' Feature Integration:** Integrate a key feature from the 'stockbot' project to display advanced market analysis or technical indicator charts for assets relevant to the trading agents.

- **Secure API Key Management:** The user must have a secure way to input and manage API keys for brokerage accounts (e.g., Alpaca) within the application.

## Non-Functional Requirements (MVP)

- **Performance:** Backend trading logic must maintain low-latency execution. The frontend dashboard must be responsive and update data in near real-time without significant lag.

- **Reliability:** The backend services must be stable and operate continuously without interruption during market hours. The system should handle API connection drops gracefully.

- **Security:** All communication between the frontend and backend must be secure. API keys and other sensitive credentials must be encrypted at rest and in transit.

- **Deployability:** The entire application must be configured for seamless, automated deployment to the Vercel platform.

## User Interaction and Design Goals

- **Look and Feel:** The UI should be clean, professional, and data-intensive, suitable for financial information. A "glassmorphism" or modern dark theme would be appropriate.

- **Core Screens:**

    - **Login Page:** A simple, secure login screen.

    - **Main Dashboard:** The central view showing P&L, agent statuses, and the integrated 'stockbot' analysis panel.

    - **Settings Page:** An interface for managing brokerage API keys.

- **Target Devices:** The application should be a responsive web app, primarily designed for desktop use but functional on tablet devices.

- **Accessibility:** Standard accessibility practices should be followed to ensure the interface is usable.

## Technical Assumptions

- **Repository & Service Architecture:** The project will use a **Monorepo** structure managed by Turborepo. This will contain the Next.js frontend application and the backend trading service (e.g., Node.js/FastAPI) within the same repository, facilitating shared code and streamlined deployments on Vercel.

- **Technology Stack (Proposed):**

    - **Frontend:** Next.js with TypeScript and Tailwind CSS.

    - **Backend:** Node.js or Python (FastAPI) for the trading logic, to be confirmed by the Architect.

    - **Database:** PostgreSQL or a similar relational database for storing trade history and user data.

    - **Deployment:** Vercel.

- **External APIs:** The system will integrate with one or more brokerage APIs (e.g., Alpaca) and potentially a market data provider API (e.g., Polygon.io) as used by 'stockbot'.

### Testing requirements

- **Unit Tests:** For all critical backend business logic (e.g., trading strategy calculations, P&L calculations).

- **Integration Tests:** To validate the API endpoints connecting the frontend and backend.

- **End-to-End (E2E) Tests:** For the primary user flow: login -> view dashboard -> start/stop a trading agent.

## Epic Overview

The project will be broken down into the following value-driven epics, designed to be delivered incrementally.

- **Epic 1: Foundational Unification & Deployment Setup**

    - **Goal:** To establish the core project structure and migrate existing codebases into a single, deployable application shell.

    - **Story 1.1:** As a developer, I want to set up a new Turborepo with separate packages for the Next.js web app, the backend trading service, and shared logic, so that the project has a clean, scalable foundation.

    - **Story 1.2:** As a developer, I want to migrate the existing CLI trading logic into the new backend service package, so that it can be run and managed within the new architecture.

    - **Story 1.3:** As a developer, I want to migrate the existing frontend code into the Next.js web app package, so that the UI is part of the monorepo.

    - **Story 1.4:** As a developer, I want to establish a basic CI/CD pipeline using GitHub Actions that automatically deploys the unified application to Vercel on a push to the main branch, so that we have an automated deployment process from day one.

- **Epic 2: Core Trading Dashboard & Controls**

    - **Goal:** To provide the user with the ability to view essential trading information and control the agents from the web interface.

    - **Story 2.1:** As a user, I want to view a dashboard that displays the real-time status (e.g., running, stopped) of each of my trading agents, so that I have immediate operational awareness.

    - **Story 2.2:** As a user, I want the dashboard to show my overall portfolio's profit and loss (P&L) in real-time, so I can track performance at a glance.

    - **Story 2.3:** As a user, I want to have start and stop buttons for each agent on the dashboard, so that I have direct control over their operation.

- **Epic 3: 'Stockbot' Feature Integration**

    - **Goal:** To enhance the dashboard with advanced analytics, providing deeper market insights.

    - **Story 3.1:** As a user, I want to see a dedicated panel on my dashboard that displays charts of key technical indicators (e.g., RSI, MACD) for assets my agents are trading, so that I have more context for their decisions.

    - **Story 3.2:** As a user, I want the system to fetch and process the necessary market data to power the 'stockbot' analytics panel, so that the displayed information is accurate and up-to-date.

- **Epic 4: User Authentication & Security**

    - **Goal:** To secure the application and provide a safe way to manage sensitive credentials.

    - **Story 4.1:** As a user, I want to log in to the application through a secure authentication system, so that my trading data is protected.

    - **Story 4.2:** As a user, I want a dedicated settings page where I can securely enter, update, and store my encrypted brokerage API keys, so that the application can trade on my behalf.

## Key Reference Documents

*{This section will be populated later after the architecture documents are created and sharded.}*

## Out of Scope Ideas Post MVP

- Support for multiple user accounts.

- An advanced, interactive backtesting interface within the UI.

- A mobile-native application.

- Integration of LLM-based Q&A features from 'stockbot'.

- Advanced user notification and alerting system (email, SMS).

## Change Log

| Change        | Date       | Version | Description             | Author       |
| :------------ | :--------- | :------ | :---------------------- | :----------- |
| Initial Draft | 2025-08-01 | 1.0     | First draft of the PRD. | Michael Park |

Export to Sheets

---

## Initial Architect Prompt

*{The following is a prompt for our Architect, Ava Patel, to begin her work based on this PRD.}*

Based on our discussions and requirements analysis for the **Unified Trader Team Platform**, I've compiled the following technical guidance to inform your architecture analysis:

### Technical Infrastructure

- **Repository & Service Architecture Decision:** The project will be a **Monorepo** managed with Turborepo, containing a Next.js frontend and a backend service within the same repo.

- **Hosting/Cloud Provider:** The target deployment platform is **Vercel**.

- **Database Requirements:** A relational database (e.g., PostgreSQL) is required to store user, trade, and logging data.

### Technical Constraints

- The architecture must support the real-time or near real-time data flow required for the dashboard.

- The solution must provide a secure method for storing and accessing third-party API keys.

- The system must be designed for high reliability, especially the backend trading components.

