# NeuroFlow-CAH Framework

NeuroFlow-CAH Framework (Computational Attention Homeostasis Framework) is a research-grade computational framework built with Next.js, TypeScript, Tailwind, Prisma, and AI-ready backend routes. It frames digital well-being as a system for measuring, predicting, and improving attention through adaptive neuroplastic interventions.

## Keywords

- Digital Well-Being
- Attention Capital
- Neuroplasticity
- Human-Computer Interaction
- Computational Wellness
- Adaptive Interventions
- Digital Health

## Contribution Statement

This work contributes:

- Cognitive Attention Homeostasis (CAH), a theoretical model of digital well-being equilibrium.
- Digital Wellness Index (DWI), a quantifiable metric for digital health.
- Attention Capital (ACF), modeling attention as an investable cognitive resource within NeuroFlow-CAH.
- Switching Penalty Burden Index (SPBI), measuring interruption-driven cognitive cost.
- Neuroplastic Habit Rewiring Graph (NHRG), a graph-based adaptive intervention model.
- A research prototype implementing and validating these constructs.

## Abstract

Digital well-being tools largely focus on passive monitoring rather than active cognitive intervention. NeuroFlow-CAH Framework presents a computational framework for digital well-being integrating Cognitive Attention Homeostasis, Attention Capital theory, the Switching Penalty Burden Index, and a Neuroplastic Habit Rewiring Graph. The prototype implements persistent analytics and adaptive interventions to support attention stability, recovery, and healthy habit formation.

## Figure 1. NeuroFlow-CAH Framework

```mermaid
flowchart TD
   A[Behavior Signals<br/>app switching, sleep, stimulation] --> B[Computational Layer<br/>CAH | DWI | SPBI | ACF]
   B --> C[Prediction Layer<br/>Digital Twin + Attention Decay]
   C --> D[Intervention Layer<br/>NHRG + ADR + AI Coaching]
   D --> E[Outcome Layer<br/>Improved Digital Wellness]
```

## Stack

- Next.js App Router
- React + TypeScript
- Tailwind CSS
- Prisma + PostgreSQL
- OpenAI-compatible AI coach flow
- Recharts for analytics
- Zustand-ready structure for state management
- Socket.IO and Redis dependencies for realtime and counters

## Core Modules

- Premium landing page
- Personalized onboarding assessment
- Main analytics dashboard
- AI coach API route
- Wellness scoring engine
- Cognitive Attention Homeostasis model
- Attention Capital and weekly investments ledger
- Switching Penalty Burden Index analytics
- Adaptive Dopamine Regulation model
- Neuroplastic Habit Rewiring Graph
- Digital Wellness Risk prediction
- Digital Wellness Index scoring
- Predictive attention decay model
- Prisma schema and demo seed
- Admin console shell

## Project Structure

- `src/app` app routes and API endpoints
- `src/components` polished UI sections and product pages
- `src/lib` scoring, auth, AI, recommendation, and validation utilities
- `src/lib/research.ts` research framework formulas and predictive models
- `prisma/schema.prisma` production-ready data model
- `prisma/seed.ts` demo data for launch previews

## Novelty vs Prior Work

| Work                        | Monitoring | Intervention | Attention Capital | SPBI | Neuroplastic Rewiring |
| --------------------------- | ---------- | ------------ | ----------------- | ---- | --------------------- |
| Screen Time Apps            | Yes        | No           | No                | No   | No                    |
| Digital Wellness Literature | Partial    | Partial      | No                | No   | No                    |
| NeuroFlow-CAH Framework     | Yes        | Yes          | Yes               | Yes  | Yes                   |

## Proposition 1

Under decreasing SPBI and increasing Attention Capital, DWI is monotonically increasing.

## Simulated Results

- DWI improves over 8 weeks in the synthetic cohort.
- SPBI decreases as intervention exposure increases.
- Attention Capital compounds over time as weekly attention investments accrue.
- The predictive attention decay model shows slower decay when recovery minutes increase and doomscrolling decreases.

## Attention Capital Optimization Problem

Maximize DWI subject to a limited attention budget, bounded switching cost, and finite recovery capacity.

## Evaluation Plan

- Study design: 2-week pre/post intervention study with 20-30 participants.
- Metrics: focus duration, switching frequency, perceived distraction, sleep quality, and DWI score.
- Experiment 1: effect of Attention Capital interventions on DWI.
- Experiment 2: SPBI reduction through interventions.
- Experiment 3: NHRG rewiring effectiveness.
- Hypothesis 1: higher Attention Capital predicts lower digital distraction.
- Hypothesis 2: reducing SPBI improves sustained focus.
- Hypothesis 3: adaptive rewiring interventions improve DWI over time.

## Paper Structure

1. Introduction
2. Related Work
3. NeuroFlow-CAH Framework
4. Computational Models
5. System Prototype
6. Evaluation Protocol
7. Preliminary Results
8. Discussion & Future Work

## Setup

1. Copy `.env.example` to `.env` and fill in your database and AI keys.
2. Run `npm install` if dependencies are not already installed.
3. Generate Prisma Client:
   ```bash
   npm run db:generate
   ```
4. Push the schema to PostgreSQL:
   ```bash
   npm run db:push
   ```
5. Load demo data:
   ```bash
   npm run db:seed
   ```
6. Start the app:
   ```bash
   npm run dev
   ```

## Demo Credentials

The seed script creates a demo user:

- Email: `demo@neuroflow.app`
- Password: `NeuroFlow123!`

## API Routes

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/onboarding`
- `POST /api/coach`
- `POST /api/wellness`
- `GET|POST /api/attention-investments`
- `GET|POST /api/switching-penalty`
- `GET /api/habit-graph`
- `GET /api/research`

## Notes

- The AI coach falls back to rule-based guidance when `OPENAI_API_KEY` is empty.
- The schema is ready for PostgreSQL and can be extended to Supabase or managed Postgres.
- Realtime, wearable, and browser-extension integrations are scaffolded through dependencies and module boundaries.
