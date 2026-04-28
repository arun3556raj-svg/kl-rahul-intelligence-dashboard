# KL Rahul Intelligence Dashboard

A premium single-page cricket data-story website dedicated exclusively to KL Rahul. The project is built as a portfolio-level sports analytics product: cinematic visuals, interactive charts, typed mock data, reusable components, and a real-data-ready architecture.

## Highlights

- Cinematic hero with abstract cricket visuals and animated career counters
- Career overview dashboard with stat cards, radial summaries, and format run share
- Since-debut leaderboard with format tabs, filters, and KL Rahul highlighting
- Animated run race with play/pause controls and timeline scrubber
- Expandable format deep dives for Tests, ODIs, T20Is, IPL, and First-class cricket
- Premium IPL chapter with season trends, franchise runs, phase analysis, heatmap, and venue cards
- Reusable wagon-wheel shot map built from typed mock shot-direction data
- Boundary, venue, opponent, partnership, player comparison, timeline, and news-ready sections
- Dark/light theme toggle with premium dark mode as default

## Tech Stack

- Next.js
- TypeScript
- Tailwind CSS
- Framer Motion
- Recharts
- Lucide React

## Data Architecture

Mock data is typed and split by domain under `src/data`, making it straightforward to replace with real feeds later:

- `klRahulCareer.ts`
- `formatStats.ts`
- `iplStats.ts`
- `sinceDebutRankings.ts`
- `barChartRace.ts`
- `venues.ts`
- `opponents.ts`
- `partnerships.ts`
- `achievements.ts`
- `wagonWheelMock.ts`
- `newsMock.ts`
- `comparisons.ts`

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Quality Checks

```bash
npm run lint
npm run build
```

## Roadmap

- Replace mock data with real cricket APIs or curated stat feeds
- Add richer scroll-driven narrative transitions
- Improve mobile-specific chart interactions
- Add screenshot assets and live deployment links
- Create deeper match, tournament, and phase-level drilldowns
