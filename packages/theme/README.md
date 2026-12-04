# @karibari/theme

The karibari look as one Tailwind CSS v4 stylesheet: `@karibari/theme/globals.css`.

## Responsibility

- Loads Tailwind, `tw-animate-css` and the shadcn Tailwind preset.
- Loads the fonts (Zen Old Mincho, Zen Kaku Gothic New, IBM Plex Mono).
- Defines the `@theme` tokens (colors, fonts, radii, shadows) and the `@layer base` element rules.

It holds no components and no TypeScript. Components live with their consumer
(`@karibari/shadcn`, or the app itself) and are styled with the tokens defined here.

## Usage

Import it once at the top of an app's global stylesheet:

```css
@import "@karibari/theme/globals.css";
```

An app that uses `@karibari/shadcn` imports `@karibari/shadcn/globals.css` instead, which
imports this stylesheet and registers the package's components with Tailwind.
