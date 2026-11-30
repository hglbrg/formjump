# Formtest

Formtest explores **Flash.nvim-style keyboard navigation for web forms**. Instead of tabbing through every control or scrolling to find a field, open a hint overlay, press the key shown beside a field, and move focus directly to it.

The project is a small SvelteKit demo and experiment. It pairs that navigation idea with examples of accessible, native HTML forms and browser validation.

## Try it

- `/` — Community workshop registration form, with contact details, mailing address, session preferences, and accommodation fields.
- `/quick` — Short inquiry form for contacting the workshop team.
- `/dashboard` — Full-width maritime traffic dashboard concept with vessel calls, pilotage planning, alerts, activity, and an interactive map. Dashboard panes include metadata for their identity, display order, visibility, and summary.

On a form or the dashboard, press **Ctrl+Meta** to show keyboard hints. Press a displayed letter to scroll to and focus that field or dashboard pane. Press **Escape** or **Tab** to close the overlay; clicking also closes it. The overlay summarizes targets above or below the current viewport. Reduced-motion preferences are respected when scrolling.

## Forms and accessibility

The examples use semantic HTML controls and native constraint validation, with required and optional fields, autocomplete, associated labels, inline validation messages, and accessible status messages. The forms currently demonstrate client-side interaction only: submitting displays a confirmation message and does not send or store data.

## Development

Requires Node.js and npm.

```sh
npm install
npm run dev
```

Useful project commands:

```sh
npm run check       # Svelte and TypeScript checks
npm run lint        # Prettier and ESLint checks
npm run test:unit   # Unit and component tests
npm run build       # Production build
```

The app is built with SvelteKit and Svelte 5. Styling follows the project's SMA CSS theme, which preserves Pico's semantic HTML patterns with SMA-named custom properties.
