# Reader Discovery — Experiment Plan

## Decision

Does a mood-led entry point improve meaningful book discovery compared with the current discovery experience?

## Hypothesis

Starting with the reading experience a person wants will increase the share of discovery sessions that result in a saved title, without reducing completion of the discovery flow.

## Design

- **Control:** existing discovery experience.
- **Treatment:** mood-led flow with optional pace, world, and theme refinements.
- **Randomization:** eligible reader/session assignment, persisted consistently for the experiment.
- **Catalog:** same eligible titles and availability in both groups.
- **Traffic:** balance or stratify by source and device where feasible.
- **Duration:** determine from baseline traffic and the minimum detectable effect; do not choose an arbitrary calendar window.

## Metrics

**Primary:** recommendation save rate — sessions with at least one saved recommendation divided by completed discovery sessions.

**Secondary:**
- Recommendation detail rate.
- Sample-open rate, where samples are available.
- Return-to-discovery rate over a defined follow-up window.

**Guardrails:**
- Discovery completion rate.
- Time to first relevant result.
- Recommendation hide/dismiss rate.
- Error rate and accessibility issues.

## Instrumentation events

- `discovery_started`
- `discovery_preferences_submitted`
- `recommendations_viewed`
- `recommendation_opened`
- `recommendation_saved`
- `recommendation_dismissed`
- `discovery_restarted`

Include anonymous experiment assignment and session identifiers only where permitted by privacy policy. Avoid collecting sensitive free-text or inferring sensitive traits.

## Analysis plan

1. Confirm instrumentation quality and sample-ratio balance before interpreting results.
2. Compare primary metric between groups with confidence intervals and pre-agreed statistical thresholds.
3. Segment only by pre-specified, non-sensitive dimensions such as device or acquisition source.
4. Review guardrails and qualitative feedback alongside the primary metric.
5. Do not ship based on a click-through increase alone if saves, completion, or trust indicators worsen.

## Decision rules

- **Ship or expand:** primary metric improves meaningfully and guardrails remain healthy.
- **Iterate:** directional improvement but friction or uneven results suggest a specific fix.
- **Stop:** no meaningful benefit, or guardrails indicate worse reader experience.

No experiment has been run and no outcomes are claimed in this portfolio concept.
