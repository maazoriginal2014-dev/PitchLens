# FlowBrief

FlowBrief turns a client brief into a practical freelance project workflow.

## What it does
- Accepts a client's project brief, notes or requirements.
- Creates a structured project summary and clarification questions.
- Generates a step-by-step workflow for website, design, video, marketing, AI automation and general projects.
- Produces deliverables, acceptance checks and a client handoff checklist.
- Drafts a client-ready proposal and exports the complete project pack as a text file.
- Saves projects in the current browser using local storage.

## Current MVP limitations
- No account system or cross-device sync.
- Project data is stored in the browser where it was created. Clearing browser storage can erase it.
- Workflow generation currently uses built-in rules and templates; it does not call an AI API.
- Proposal, scope, timelines and budgets must be reviewed by the freelancer before being sent.
- This version does not process payments or provide a hosted admin panel.

## Run locally
1. Install Node.js 20.9+.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open http://localhost:3000.

## Deployment
The repository uses GitHub Actions and GitHub Pages for a static export. The repository path is retained as `/PitchLens` for the Pages URL.

## Production hosting
Cloudflare Pages is connected to this repository on the `main` branch. Production builds use `npm run build` and publish the `out` directory.
