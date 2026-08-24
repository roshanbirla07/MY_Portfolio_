# Roshan Birla — Engineering Portfolio

A dark, engineering-focused portfolio built around production experience, backend/system-design work, project case studies and competitive programming.

## Portfolio structure

### Home
- Backend / full-stack positioning and contact links
- LeetCode, CodeChef and Codeforces proof points
- Featured projects with technical visualizations
- Delhivery and MPL experience
- Categorized technical toolkit
- About section and engineering principles
- Engineering notes and contact CTA

### Project case studies
Dedicated routes are available for:

- `/projects/digisutra` — marketplace payments, internal ledger, payouts, refunds, authorization and digital delivery
- `/projects/routeforge` — React graph IDE, Node.js orchestration, C++17 engine, Dijkstra/A* and playback events
- `/projects/qna-portal` — authenticated community platform and role-aware product architecture

Each case study covers the problem, approach, architecture, implementation highlights, trade-offs and possible next steps.

## Content source

Most public portfolio data lives in `src/portfolioData.js`. Updating a project, skill, experience item or engineering note generally does not require changing the layout components.

## Tech

- React 17
- React Router 6
- React Icons
- CSS
- Create React App

## Local development

```bash
npm ci
npm start
```

## Validation

```bash
npm test -- --watchAll=false
npm run build
```

GitHub Actions runs both commands for the redesign branch and pull requests into `master`.

## Design goals

- Show engineering decisions instead of generic progress bars
- Prefer a few deep projects over a long project gallery
- Make production experience and system boundaries easy to scan
- Keep the site responsive without hiding technical depth on mobile
- Keep claims grounded in work and repositories that can be explained in an interview

## Branch

`feature/portfolio-redesign`
