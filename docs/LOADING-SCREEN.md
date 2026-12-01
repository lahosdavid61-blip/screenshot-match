# DOT loading screen

## Design

Only the original `/dot-logo.png` is visible. It is centered in the viewport, with
a 340 ms restrained opacity, scale and position reveal, using the existing
`--ease-dot` easing. The background and foreground come from the existing theme
tokens. There is no visible loading text, progress indicator, extra branding,
divider, or decorative container. The status text is clipped to a screen-reader-only
region with the existing Serbian, Hungarian and English translations.

The optional `LoadingCoffeeBean.tsx` component remains in the source tree but is
not imported or rendered by the loading screen. It does not download an image or
participate in loading. The homepage's real coffee-bean motion is unchanged.
The old loading-specific bean CSS has been removed; any future reintroduction
should keep its styles isolated with the optional component.

## Loading behavior

The existing initialization script restores the stored theme before paint and
shows the initial layer only if hydration takes longer than 180 ms. The shell's
hydration effect dismisses it with a 220 ms opacity transition. Keyboard or pointer
interaction releases the overlay; a five-second fail-open timeout protects the
server-rendered content if hydration fails. There is no artificial minimum
splash duration, asset-download gate or fake progress.

TanStack Router uses the same component for genuine pending routes after 180 ms,
with zero minimum pending time. Ordinary homepage anchor links do not trigger
the route loader. Reduced motion displays the original mark without animation.

## Validate locally

- bun install --frozen-lockfile
- bunx tsc --noEmit
- bun run lint
- bun run test
- bun run build

In a browser, throttle CPU/network and reload in Emerald, Noir and Chalk. Check
fast and slow hydration, a narrow viewport, reduced motion, keyboard navigation,
language selection and ordinary anchor links. Verify that no visible text or
extra artwork appears. The loader must never block usable server-rendered content.

## References

- TanStack Router, data loading and pending component behavior:
  https://tanstack.com/router/latest/docs/guide/data-loading
- Webflow, loading animation design examples:
  https://webflow.com/blog/loading-animation
- Awwwards-inspired motion study, Olivier Larose:
  https://blog.olivierlarose.com/tutorials/awwwards-landing-page

Only general motion and restraint principles are used; no third-party code or
visual assets have been copied.

## Refresh behavior

On reload the original logo appears immediately with a brief 450 ms hold after hydration, except with reduced motion. Home reload clears the section hash and scrolls to the top. Legal pages retain their address for direct access. Fast ordinary visits retain the 180 ms threshold and the five-second fail-open guard.
