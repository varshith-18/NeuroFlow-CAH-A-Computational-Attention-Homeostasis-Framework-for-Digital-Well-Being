# Reproducibility Appendix

## Software Environment

- Next.js 16.2.4 with webpack build mode
- TypeScript
- Prisma 6.16.1
- PostgreSQL-compatible schema
- Tailwind CSS v4
- Recharts for visualization

## Core Model Files

- `src/lib/research.ts` for CAH, DWI, ACF, SPBI, ADR, NHRG, digital twin, and predictive attention decay.
- `src/components/research-framework.tsx` for the research UI and paper framing.
- `prisma/schema.prisma` for persistence models.
- `prisma/seed.ts` for demo and synthetic records.

## Synthetic Data Generation

The synthetic cohort uses an 8-week sequence with monotonic improvement in DWI, monotonic reduction in SPBI, and monotonic growth in Attention Capital.

Baseline synthetic values:

- DWI: 58
- SPBI: 61
- Attention Capital: 42

End-of-study synthetic values:

- DWI: 77
- SPBI: 36
- Attention Capital: 69

## Reproduction Steps

1. Install dependencies.
2. Run Prisma generation and database push.
3. Seed the demo dataset.
4. Open the research framework panel.
5. Inspect the synthetic results table and plots in `docs/submission-package/`.

## Evaluation Protocol Summary

- 2-week pre/post intervention study
- 20--30 participants
- Metrics: focus duration, switching frequency, perceived distraction, sleep quality, DWI score
- Experiments: Attention Capital effect, SPBI reduction, NHRG rewiring effect

## Assumptions

- The synthetic experiment is illustrative and not a substitute for a completed human-subject study.
- The current artifact is intended for paper submission, demo review, and artifact evaluation.
