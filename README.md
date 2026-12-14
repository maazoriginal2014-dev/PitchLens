# SalesKit Studio

A responsive portfolio website for a Pakistan-focused AI-native agency creating sales materials for manufacturers, wholesalers, distributors and product businesses.

## Services
- Product catalogs
- Company profiles
- Product specification sheets
- Quotation and price-list templates

## Important notes
- Portfolio visuals are demonstration concepts, not commissioned client work.
- The enquiry form prepares and copies a project brief in the visitor's browser. It does not send or store submissions on a server.
- Add the agency phone number to `CONTACT_PHONE` in `public/app.js` before launch to enable click-to-call.
- Confirm the agency name, phone number and final service pricing before promoting the site.

## Local build
1. Install Node.js 20+.
2. Run `npm install`.
3. Run `npm run build`.
4. Serve the `out` folder with any static web server.

## Deployment
GitHub Actions deploys the `main` branch to GitHub Pages. The build command is `npm run build` and the output directory is `out`.
