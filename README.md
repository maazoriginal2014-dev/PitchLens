# PitchLens

PitchLens is a sponsorship intelligence workspace for creators, agencies and brand teams. It organizes sponsorship evidence, helps discover brand–creator relationships, and turns verified signals into actionable opportunities.

## Current status
This repository starts with the private application foundation and dashboard shell. Integrations are deliberately server-side and require environment variables. No API keys or payment credentials belong in source control.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS
- Notion as the sponsorship evidence workspace
- YouTube Data API + Apify for discovery (subject to provider terms and access)
- Gemini for assisted evidence classification
- Manual EasyPaisa payment review (not an automated payment gateway)

## Local development
1. Install Node.js 20.9+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and fill only credentials you own.
4. Run `npm run dev` and open http://localhost:3000.

## Environment variables
See `.env.example`. Never commit `.env.local`.

## Security notes
- The dashboard shell is not yet a production authentication system.
- Do not enter real payment details until secure authentication, protected file storage, server-side authorization, and audit logging are implemented and tested.
- The admin area must be protected by real server-side authorization; hiding a link is not access control.
- Notion is for sponsorship evidence, not passwords, session tokens, or public payment-proof storage.
- Respect YouTube, Instagram, Apify actor, Meta and Notion terms, rate limits, and privacy rules.

## Planned modules
1. Brand and creator discovery
2. Evidence review with source URL, excerpt, signal and confidence
3. Repeat sponsorship pairs and 30/60/90-day activity
4. Creator-to-brand matching and opportunity briefs
5. Plans, payment submissions and private admin review
6. Usage controls, audit trail and integration health

## Privacy
Keep this GitHub repository private. Do not enable public deployment until the owner explicitly approves it.
