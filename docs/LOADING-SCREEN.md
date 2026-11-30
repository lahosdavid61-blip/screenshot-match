# DOT loading screen

The server shell contains an initially hidden, non-interactive loading layer. A small
inline bootstrap restores the stored theme before paint and shows that layer only if
hydration takes longer than 180 ms. The shell's hydration effect dismisses it with a
220 ms opacity transition. Keyboard or pointer interaction dismisses it immediately;
a five-second fail-open timeout protects the existing server-rendered content if
JavaScript fails. No minimum splash duration, asset-download gate, or fake progress.

TanStack Router uses the same component for actual pending routes after 180 ms,
with zero minimum pending time. Anchor links on the single-page website do not
trigger the route loader.

The component uses the original /dot-logo.png, the three existing theme token sets,
and localized status labels. Reduced motion disables the decorative animation.
No additional package is required.

## Remove only the coffee bean

In src/components/site/LoadingScreen.tsx, remove the LoadingCoffeeBean import and
the <LoadingCoffeeBean /> element. Optionally delete LoadingCoffeeBean.tsx and the
clearly marked coffee-bean styles in loading-screen.css. Keep the loader, bootstrap,
logo, and accessibility labels unchanged.

## Validate locally

- bun install --frozen-lockfile
- bunx tsc --noEmit
- bun run lint
- bun run test
- bun run build

In a browser, throttle CPU/network and reload in each theme; a slow hydration should
show the loading screen and a fast hydration should skip it. Check a narrow mobile
viewport, reduced-motion preference, keyboard navigation and normal anchor links.
