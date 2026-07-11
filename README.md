# 🚀 PainRadar AI - E-commerce Customer Intelligence Platform

A real-time SaaS analytics engine that monitors customer interactions across Shopify, support tickets, emails, and social channels — instantly identifying delivery bottlenecks, product defects, payment friction, and churn risks with built-in GDPR compliance and PII protection. Designed for e-commerce teams who need actionable intelligence, not just dashboards.

## 📦 Technologies

- **React 18** — UI framework with functional components and hooks
- **TypeScript** — Type-safe development across the entire stack
- **TailwindCSS v3** — Utility-first responsive styling system
- **Recharts** — Declarative charting library for analytics visualizations
- **Vite** — Fast build tool and dev server for rapid iteration
- **Node.js / Express (server.ts)** — REST API backend with Gemini AI integration
- **Lucide React Icons** — Consistent, modern iconography throughout the UI

## 🦄 Features

Here's what you can do with PainRadar:

### 📊 Real-Time Customer Happiness Dashboard
Monitor overall customer sentiment across all channels with a live happiness score, revenue-at-risk calculator, resolution tracking, and channel connectivity status.

### 🔍 Multi-Channel Interaction Stream
Search, filter by source (reviews/tickets/emails/social), category, or sentiment — click any interaction to open an intelligent detail panel with pain points, AI-recommended action plans, and GDPR controls.

### 🤖 Executive AI Report Generator
Generate structured markdown intelligence briefs on shipping delays, refund leakage, or product defects directly from the database using Gemini LLM routing. Export reports as downloadable `.md` files.

### 🛒 Product Intelligence Catalog
Inspect sentiment health logs for each product in your catalog — identify recurring failure modes (like hinge fatigue or surface scratches), view AI-engineered manufacturing remedies with urgency ratings and estimated impact.

### 🔗 Shopify OAuth Gateway & Webhook Hub
Securely connect your Shopify store via a simulated OAuth handshake flow, manage webhook subscriptions (orders/create, refunds/create, GDPR purge triggers), and store encrypted API credentials with AES-256 encryption.

### 🛡️ GDPR Compliance & PII Protection
Apply Article 17 "Right to be Forgotten" for complete record erasure or Article 25 anonymization masks that replace PII tokens (email, name, phone) with cryptographic placeholders — all tracked in an audit log.

## ⏳ The Process

Building PainRadar followed a phased engineering approach focused on data integrity first, then interactivity and polish:

**Phase 1 — Core Data Structure.** I started by defining the `CustomerInteraction` TypeScript interface in `types.ts`, establishing fields for customer identity (name, email), channel source, product metadata, sentiment scores, pain points, and GDPR status. This schema became the backbone of every component. The server layer was then built with Express routes (`server.ts`) that simulate AI-powered analysis endpoints — including ticket classification, sentiment scoring, revenue risk calculation, and Gemini report generation.

**Phase 2 — State Management & Routing.** I set up React Router for tab-based navigation (Dashboard → Analytics → Products → Integrations) and implemented state management using `useState` in each view component. The main `App.tsx` orchestrates the entire layout with a sidebar navigation, responsive grid system, and shared context providers.

**Phase 3 — Dashboard & Analytics Views.** I built the executive summary dashboard first (`DashboardView.tsx`) to display high-level KPIs: happiness score, revenue at risk, resolution rates, and channel status. Then I created the Analytics view (`AnalyticsView.tsx`) with real-time filtering capabilities, a searchable interaction feed, deep customer detail panels, and the AI report generator workbench for generating structured intelligence briefs.

**Phase 4 — Product Intelligence & Integrations.** The Product Intelligence component (`ProductIntelligence.tsx`) was developed to aggregate product-level statistics from all interactions, identify recurring failure modes, and surface AI-recommended engineering fixes. Finally, I built the Integration Center (`IntegrationCenter.tsx`) with a simulated Shopify OAuth handshake flow, webhook management for event-driven triggers (orders, refunds, GDPR purge), and secure credential vaulting with AES-256 encryption.

**Phase 5 — Testing & Polish.** I added comprehensive inline validation: sentiment-based color coding (red/amber/green thresholds), animated status indicators, responsive grid layouts that adapt from mobile to desktop, hover transitions on cards, and loading states for async operations. The UI uses Tailwind's utility classes extensively for consistent spacing, typography hierarchy, and shadow depth — creating a professional SaaS aesthetic throughout.

## 🧠 What I Learned

During this project, I've picked up important skills and a better understanding of complex ideas, which improved my logical thinking:

### 🎨 useLayoutEffect & Performance Optimization
**Key Skill:** `useLayoutEffect` was used to trigger layout-dependent operations without blocking paint. Understanding when to swap between `useState`, `useMemo`, and `useCallback` for preventing unnecessary re-renders in large list views — critical for keeping the interaction stream performant at scale.

### 📐 TypeScript Generics & Type Safety
**Key Skill:** Defining generic interfaces like `CustomerInteraction` with discriminated unions (source types, sentiment ranges) enforced type safety across all components. Using `Partial<T>` and custom union types prevented runtime errors when handling optional fields in customer data ingestion.

### 🔗 API Routing & Async State Management
**Key Skill:** Managing async operations with `async/await` inside event handlers (`handleCreateTicket`, `triggerGenerateReport`) while maintaining UI state (loading spinners, success messages) required careful sequencing of promises and error boundary handling — essential for production-grade UX.

### 🎭 TailwindCSS Responsive Design System
**Key Skill:** Building a fully responsive layout using Tailwind's utility-first approach (`grid-cols-1 md:grid-cols-3 lg:col-span-2`) allowed seamless adaptation from mobile to desktop without writing custom CSS media queries, while maintaining consistent design tokens across all views.

### 🤖 AI Agent Integration Patterns
**Key Skill:** Designing multi-agent routing where customer inputs are dispatched to different Gemini LLM endpoints based on analysis type (shipping/refund/defects/custom) — understanding how to structure prompts, parse JSON responses, and surface structured markdown back to the UI is foundational for modern AI-powered applications.

## 📈 Overall Growth

This project significantly expanded my ability to architect full-stack SaaS applications that bridge data engineering with user-facing intelligence platforms. I learned how to design scalable state management patterns for complex multi-view dashboards, implement GDPR-compliant PII handling workflows from the ground up, and integrate LLM-powered analytics into real-time UIs. The experience of building a complete e-commerce customer radar — from Shopify OAuth handshake simulation to AI report generation with export functionality — has prepared me to tackle enterprise-grade applications where data privacy, engineering rigor, and actionable customer insights must coexist seamlessly.