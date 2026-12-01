# DOT loading screen

The original logo and inline startup scripts are server-rendered. The head
restores theme preferences; the body script immediately after the logo starts
a fixed 2,000 ms deadline independent of hydration and asset completion.
At 1,800 ms the 200 ms fade begins; at 2,000 ms the overlay is hidden.
Reduced motion holds the static mark until the same deadline. Keyboard focus
can dismiss the decorative splash early. Ordinary legal-page navigation does
not force a two-second splash.

The logo is centered using the dynamic mobile viewport, safe-area padding,
fluid dimensions, and a short-landscape size cap. Only the original mark is
visible. The hero animation starts at release, with shorter entrance delays.

The original logo and real coffee beans remain eager; offscreen About, event
and gallery photos are lazy again to avoid saturating mobile bandwidth. Eager
image decoding is best-effort, not a gate. Slow resources continue loading
after release. A fixed two-second screen cannot guarantee all pictures or the
application bundle are downloaded on every connection. Browser scheduling,
main-thread stalls or a backgrounded tab can also affect observed timing.

On refresh the homepage clears its anchor and resets to the top. Legal URLs
remain directly accessible. No new dependencies.

Validate with the existing test/build commands and real-device browser
measurements on cached and throttled connections, portrait and landscape,
all themes, and reduced motion.

## Consent integration
Stored theme and language are restored only after accepting optional preferences. The consent prompt waits until the two-second startup overlay has finished. The startup timing is unchanged.

Language and appearance storage are now separately opted into using dot_consent_v2; the boot script honors each independently. The splash duration is unchanged.
