# Unitastic

A one-stop solution for all your university needs

## Calculator pages and search

`npm run build` prerenders the five public calculator routes to `dist/<route>/index.html`.
Netlify serves these files directly, and the React app makes the calculators
interactive after loading. Explicit Netlify rewrites serve the generated pages
for their existing URLs; the SPA redirect continues to handle other routes.
Update the calculator guide text and metadata together in
`src/components/CalculatorGuide/CalculatorGuide.jsx` when calculator
assumptions change.
Calculator and ad styles are included in the initial stylesheet so loading a
calculator route does not depend on a separate CSS preload.

## Ads

The existing responsive horizontal AdSense unit is placed once, after the main
content, on the home and materials pages. To prevent additional automatic
placements, turn off Auto ads for the site in AdSense and apply the change;
the AdSense script must remain enabled for the manually placed units to work.
The calculator pages use a separate sidebar display unit only at viewport widths
of 1400px or more; narrower screens do not request that ad.
Changes to Auto ads may take time to appear. The existing multiplex
(`autorelaxed`) unit is not used because it can display multiple ads and would
make the pages more crowded.
