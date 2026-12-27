# Aït Kine website

Serve the site over HTTP to test language switching, which fetches the English,
French, and Arabic catalogs from [`translations/`](translations/). When editing
the English copy, keep the initial text in [`index.html`](index.html) in sync.

The homepage preloads its hero image and lazy-loads the photo grid. Include the
image's intrinsic `width` and `height` when adding a gallery photo.

Use `rem` for typography and spacing. `--layout-rem` scales fixed layout
dimensions with browser font preferences while preserving the site's existing
responsive sizes. Media queries use `rem` relative to the browser's initial
font size. Keep the language picker's 44px minimum tap target.

Update the copyright range in the home page and all three translations together.

## Vendored dependencies

The site loads local scripts directly; there is no package installation or build
step. The browser builds below are copied unchanged from the pinned npm releases.

| Dependency | Version | Security references |
| --- | --- | --- |
| jQuery | 3.8.0 | [jQuery advisories](https://github.com/jquery/jquery/security/advisories), [3.8.0 release notes](https://blog.jquery.com/2026/11/17/jquery-4-1-0-and-3-8-0-released-passing-the-torch/) |

[`js/plugins.js`](js/plugins.js) still contains older plugins (jQuery Placeholder,
FitVids, Waypoints, Owl Carousel, Lity, parallax.js, and AOS). Before changing
jQuery or any of these plugins, check loading, mobile navigation, the video and
gallery overlays, and the weather carousel in all three languages. Verify both
weather slides fit after the icon loads and when the language changes.
