# DOT loading screen

The original logo is rendered in the TanStack server HTML, and the inline
bootstrap restores the stored theme before paint. There is no server-side sleep:
the browser receives the page, logo, images and locally hosted font immediately.

For a full homepage visit or reload, the logo remains visible for at least
3 seconds after hydration while the actual DOM images decode and fonts become
ready. Gallery, About and event images are eager with low fetch priority; hero
beans and logo remain high priority. No duplicate preload image objects are made.
Images that fail to decode do not trap the visitor. Asset waiting is capped at
12 seconds after hydration, and a separate 15-second bootstrap fail-open protects
against missing client JavaScript. Keyboard focus can dismiss the overlay for
accessibility. The legal pages do not receive the forced three-second hold.

The CSS fade-out is 220 ms. The hero uses a boot-ready subscription to start
its entrance and real coffee-bean animation only when the loader releases.
Decorative CSS animation is paused behind the overlay. Reduced motion leaves
the logo static; the three-second asset-loading interval still applies. The
homepage clears the anchor and returns to the top on refresh. Ordinary anchor
navigation does not launch the splash.

The original photos are retained; the full image payload is still substantial.
Preloading helps prevent visible late loads but cannot guarantee completion in
three seconds on every connection. Optimizing the source images remains important.

## Validate
Run the existing typecheck, lint, Vitest and production build. Verify fresh visits,
refreshes, cached and throttled connections, image failure, mobile/desktop,
three themes, keyboard focus and reduced motion. Inspect the browser network
waterfall to ensure images complete before the reveal on normal connections.
