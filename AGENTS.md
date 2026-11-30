# Project conventions

- Follow SMA CSS conventions and use its semantic HTML styles and patterns. Do not work against SMA CSS or reintroduce Pico CSS.
- SMA CSS is a lightly reskinned version of Pico CSS, with Pico custom properties renamed from `--pico-*` to `--sma-*`. Preserve Pico's semantic HTML patterns and behavior; SMA should change the visual styling without breaking them.
- Do not invent locally scoped CSS unless SMA CSS has no suitable solution for the requirement.
- Do not use shortcut CSS hacks to satisfy a prompt; implement the requirement with SMA CSS patterns or a clear, necessary custom solution.
- Keep any overrides of SMA CSS rules in `src/theme.css`.
- Each `+page.svelte` must have `<main class="container">` as its root element.
- Put page headers outside `<main>`, preferably in a separate component imported by `src/routes/+layout.svelte`. The shared header component may use `class="container"` on its root element to align its content with the page.
- Use Conventional Commits and include a meaningful scope in the commit description (for example, `feat(forms): add validation feedback`).
