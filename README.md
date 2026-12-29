# Unitastic

[![Netlify Status](https://api.netlify.com/api/v1/badges/18988e93-5cde-486c-bf13-c003fa8fc944/deploy-status)](https://app.netlify.com/projects/unitastic/deploys)

A collection of university tools and study materials for students, with
semester-based resources, academic calculators, and personalized materials.

[Visit Unitastic](https://unitastic.netlify.app/) |
[Report an issue](https://github.com/ganeshkalyank/unitastic/issues)

## Features

| Feature | Route | Description |
| --- | --- | --- |
| Study materials | `/semesters` | Browse semester resources and subject or department links. |
| Semester materials | `/semesters/:id` | View resources for a selected semester. |
| SGPA calculator | `/sgpa` | Calculate semester GPA from subject credits and grades. |
| CGPA calculator | `/cgpa` | Calculate cumulative GPA from semester GPAs and credits. |
| Target CGPA calculator | `/targetcgpa` | Estimate the SGPA needed to reach a target CGPA. |
| Attendance calculator | `/attendance` | Estimate remaining skippable classes from credits and classes skipped. |
| External marks calculator | `/externals` | Estimate external marks needed for each grade from internal marks. |
| Material contributions | `/contribute` | Submit a resource link for review. |
| Feedback | `/feedback` | Send suggestions or report content discrepancies. |
| Accounts and profile | `/login`, `/signup`, `/profile` | Sign in, manage profile details, and access personalized materials. |

Calculators use the assumptions documented on their pages. Results are
estimates, not official academic records; check your institution's current
grading and attendance rules.

## Technology

- React with React Router for the client application and lazy-loaded routes.
- Vite with `@vitejs/plugin-react` for development and production builds.
- Bootstrap, custom CSS, and Font Awesome for the interface.
- Firebase Authentication, Firestore, and Analytics.
- Axios for contribution and feedback API requests.
- Vitest, Testing Library, and jsdom for tests.
- Netlify Git integration for deploy previews and production hosting.

## Local development

### Requirements

- Node.js 26, matching Netlify and CI.
- npm.
- A configured Firebase project for running the application.

### Setup

```sh
git clone https://github.com/ganeshkalyank/unitastic.git
cd unitastic
npm ci
```

Create `.env.local` in the repository root with your Firebase web app
configuration:

```dotenv
VITE_FIREBASE_API_KEY=your-web-app-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-storage-bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your-messaging-sender-id
VITE_FIREBASE_APP_ID=your-app-id
VITE_FIREBASE_MEASUREMENT_ID=your-measurement-id
```

These variable names are read by [src/config.jsx](src/config.jsx).
`.env.local` is ignored by Git. Restart the development server after changing
environment variables.

Vite embeds `VITE_*` values in the browser bundle. Never put service-account
credentials or other server secrets in these variables.

For a separate Firebase project, enable the email/password and Google sign-in
providers used by the application, configure authorized domains for local and
deployed access, and provide appropriate Firestore data and security rules.
Materials use `semesters` collections with `subjects` and `depts`
subcollections; personalization also reads user profiles from `users`.
This repository does not provision Firebase infrastructure or security rules.

```sh
npm run dev
```

Open the local URL printed by Vite.

### External services

Contribution and feedback forms call an external API configured in
[src/apis/contribution.js](src/apis/contribution.js). Running the frontend
does not start that service. Use mocks in tests; avoid submitting test data to
the live API.

Firebase Analytics and Google AdSense are also part of the browser application.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Build client assets and prerender the five calculator pages into `dist`. |
| `npm run preview` | Serve the existing production build locally; run the build first. |
| `npm test` | Start Vitest, normally in watch mode locally. |
| `npx vitest run` | Run the test suite once. |
| `npm run coverage` | Run tests with coverage reporting. |
| `npm run lint` | Run the configured ESLint checks; see the limitation below. |

The current ESLint setup uses `.eslintrc.cjs`, while ESLint 9 expects flat
configuration by default. The standard lint command currently fails; the
legacy configuration also has existing rule and test diagnostics. Do not
interpret a successful build as a successful lint check.

## Project structure

```text
.github/workflows/    GitHub Actions CI and analysis workflows
public/              Static files, redirects, robots.txt, and sitemap.xml
scripts/             Build-time calculator prerendering
src/
  apis/              Materials, contribution, feedback, and quote integrations
  assets/            Illustrations
  components/        Shared navigation, footer, ads, guides, and UI
  pages/             Home, materials, calculators, forms, and information pages
  utils/             Calculator functions and shared constants
  App.jsx            Route definitions
  config.jsx         Firebase environment configuration
  firebase.jsx       Firebase initialization
  main.jsx           Client entry point and initial styles
  prerender.jsx      Server-rendered calculator entry point
netlify.toml         Netlify build settings
vite.config.js       Vite and Vitest configuration
```

Tests live alongside the components and modules they cover.

## Calculator pages and search

`npm run build` prerenders the five public calculator routes to `dist/<route>/index.html`.
Netlify serves these files directly, and the React app makes the calculators
interactive after loading. Explicit Netlify rewrites serve the generated pages
for their existing URLs; the SPA redirect continues to handle other routes.
The homepage and Firestore-backed materials pages are not currently prerendered.

Update calculator explanations, examples, and metadata together in
[CalculatorGuide.jsx](src/components/CalculatorGuide/CalculatorGuide.jsx)
when calculator assumptions change.
Calculator and ad styles are included in the initial stylesheet so loading a
calculator route does not depend on a separate CSS preload.

The sitemap is maintained in [public/sitemap.xml](public/sitemap.xml).
Use canonical public URLs and set `lastmod` only for meaningful page changes,
not every deployment. Dynamic semester pages are not currently listed.

After a relevant production deployment, use Google Search Console's URL
Inspection live test to verify the rendered page and request indexing when
appropriate. A working browser page or a successful build alone does not
confirm that Google can render it.

## Netlify deployment

[netlify.toml](netlify.toml) defines:

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Publish directory | `dist` |
| Node.js version | `26` |

These settings apply to production and deploy previews and take precedence
over matching settings in the Netlify UI. They do not necessarily rewrite
the saved UI values; confirm the selected Node.js version in the build log.

In Netlify, keep:

- The Git integration connected with `main` as the production branch.
- Deploy previews enabled.
- The base directory at the repository root.
- The existing `VITE_FIREBASE_*` variables available to builds in the
  appropriate production and deploy-preview contexts.

Do not commit environment-variable values. Routing remains in
[public/_redirects](public/_redirects), which Vite copies into `dist`.

### CI and release flow

[GitHub Actions CI](.github/workflows/node.js.yml) installs dependencies,
builds, and runs tests on Node.js 26 for pull requests targeting
`main` and pushes to `main`.

The intended flow is:

1. Open a pull request.
2. Check CI and the Netlify deploy preview.
3. Merge after review and successful checks.
4. Netlify builds and deploys the production branch automatically.
5. Verify the production deployment and important calculator routes.

GitHub CI and Netlify run independently; Netlify does not wait for post-merge
GitHub tests. Require appropriate PR checks and reviews through repository
branch rules to gate merges.

The badge at the top links to Netlify deployments; it is not a GitHub check
attached to each production commit.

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

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for code contributions, study material
submissions, and feedback.

## License and terms

Unitastic's application code is licensed under the [MIT License](LICENSE).
The license does not cover study materials, third-party dependencies,
illustrations, logos, or branding, which retain their respective rights and
license terms.

The site's [Terms and Conditions](https://unitastic.netlify.app/terms) apply
to use of the hosted service.
