const base =
  "inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 gap-1.5 px-2.5";

export const primaryButtonClass = `${base} h-9 bg-primary text-primary-foreground hover:bg-primary/80`;
export const outlineButtonClass = `${base} h-9 border-border bg-background hover:bg-muted hover:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50`;
export const linkButtonClass = `${base} h-8 text-primary underline-offset-4 hover:underline`;
