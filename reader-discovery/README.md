# The Next Chapter — Reader Discovery

**An independent consumer product strategy case study and interactive prototype.**

[Open the live concept](https://randi-delacruz.github.io/strategy-portfolio/reader-discovery/)

## Product premise

Readers do not always know which genre, author, or title they want. Sometimes they know how they want their next reading experience to feel. The Next Chapter explores a mood-led discovery flow that turns that intent into a small, explainable set of book suggestions.

## What's included

- A responsive, interactive reader discovery prototype.
- A small, hand-curated sample catalog with transparent editorial matching rules.
- Recommendation explanations and a session-only save interaction.
- Product principles, proposed success metrics, an A/B test hypothesis, and a phased validation roadmap.
- A research plan and experiment plan for the next phase.

## How the prototype works

1. Select a desired reading experience.
2. Optionally choose pace, setting, and themes.
3. Submit to receive three ranked suggestions.
4. Review why each book might fit and save titles during the current session.

The matching logic is deterministic and inspectable in `reader.js`. It is not an AI model, a live publisher catalog, or production personalization. The catalog is deliberately small and illustrative.

## Product strategy

**Primary proposed metric:** recommendation save rate — the share of completed discovery sessions that result in at least one saved title.

**Secondary metric:** recommendation detail rate.

**Guardrail:** discovery completion rate.

The first proposed experiment compares a mood-led discovery flow with the current discovery experience, holding catalog, traffic source, and measurement window consistent. The hypothesis is that starting with reader intent increases saves without reducing completion. This is a hypothesis, not a result.

## Research integrity

No reader interviews, usability sessions, live experiments, or performance outcomes are claimed. The research plan describes work to conduct, and any future findings should be clearly separated from assumptions. This is an independent portfolio concept and is not affiliated with or endorsed by Macmillan or any publisher.

## Run locally

Open `index.html` in a browser. No build step or external API is required. The prototype uses Google Fonts when a network connection is available and falls back to system fonts.
