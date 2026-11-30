# Project conventions

- Follow Pico CSS conventions and use its built-in styles and patterns. Do not work against Pico CSS.
- Do not invent locally scoped CSS unless Pico CSS has no suitable solution for the requirement.
- Do not use shortcut CSS hacks to satisfy a prompt; implement the requirement with Pico CSS patterns or a clear, necessary custom solution.
- Keep any overrides of Pico CSS rules in `src/theme.css`.
- Each `+page.svelte` must have `<main class="container">` as its root element. The `container` class belongs only on that `<main>` element.
- Put page headers outside `<main>`, preferably in a separate component imported by `src/routes/+layout.svelte`.
- Use Conventional Commits and include a meaningful scope in the commit description (for example, `feat(forms): add validation feedback`).
