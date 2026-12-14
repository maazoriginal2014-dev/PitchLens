# SalesKit Studio

A responsive portfolio website for an AI-native sales-material agency serving Pakistani manufacturers, wholesalers, distributors and product businesses.

## Services shown
- Product catalogs
- Company profiles
- Product specification sheets
- Quotation and price-list templates

## Project notes
- Portfolio visuals are demonstration concepts, not commissioned client work.
- The enquiry form prepares and copies a project brief in the visitor's browser. It does not send or store submissions on a server.
- Add the agency phone number to `CONTACT_PHONE` in `public/app.js` before launch to enable the click-to-call link.
- Confirm the agency name, phone number and final service pricing before promoting the site.

## Local build
1. Install Node.js 20+.
2. Run `npm install`.
3. Run `npm run build`.
4. Serve the `out` folder with any static web server.

## Deployment
Cloudflare Pages is connected to this repository's `main` branch. The build command is `npm run build` and the output directory is `out`.
