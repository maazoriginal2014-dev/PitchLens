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
- Workflow generation uses built-in rules and templates; it does not call an AI API.
- Proposal, scope, estimates and budgets must be reviewed before being sent.
- No payment processing or hosted admin panel yet.

## Local build
1. Install Node.js 20+.
2. Run `npm install`.
3. Run `npm run build`.
4. Serve the `out` folder with any static web server.

## Deployment
Cloudflare Pages is connected to this repository on the `main` branch. The build runs `npm run build` and publishes `out`.
