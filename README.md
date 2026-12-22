# Change Together — Day 2

A responsive React + Vite website concept for a community-impact organisation. Day 2 improvements build on the original Change Together design while retaining its existing visual identity, images, typography and green colour palette.

## Day 2 enhancements
- Scroll-triggered reveal animations across page sections and content cards
- Floating back-to-top button
- Volunteer interest form on the Campaigns page
- Required-field and email validation through native browser form controls
- Success confirmation state with an option to submit another response
- Improved responsive styling for the volunteer form
- Reduced-motion accessibility support retained

## Existing website features
- Three routed pages: Home, Our Story and Campaigns
- Responsive navigation with mobile menu
- Homepage hero, impact metrics, approach, campaign cards, quote and CTA
- About page story, values and timeline
- Campaign feature and campaign cards

## Run locally
1. Install Node.js (LTS).
2. Extract this ZIP and open the `change_together_day1` folder in VS Code.
3. Open a terminal in that folder.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build
```bash
npm run build
npm run preview
```

## Routes
- `/` — Home
- `/about` — Our Story
- `/campaigns` — Campaigns and volunteer form

## Important notes
- The volunteer form currently provides front-end validation and a success confirmation only. It does not send submissions to an email inbox or database. A backend or form service is needed for that.
- Campaign names, statistics and copy are sample content and should be replaced with verified organisation details before launch.
- Images are loaded from Unsplash and require an internet connection.
- `hello@changetogether.org` is a placeholder contact address; replace it with the organisation's actual email.
