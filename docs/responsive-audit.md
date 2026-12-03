# Responsive audit — 2026-12-02

Reference: `C:\system-self\src\EventsPage.css`, especially its `100dvh`/`100svh` sizing, safe-area padding, viewport-aware `clamp()`, and short-landscape breakpoint.

The institutional site uses mobile-first rules in `src/styles/base.css`, `layout.css`, and `editorial.css`. The landing page fills the dynamic viewport; static, dynamic, and editorial pages may scroll vertically.

Headless WebKit checked `/`, `/static`, `/dynamic`, and eleven editorial routes at 320×568, 360×800, 375×812, 390×844, 430×932, 768×1024, 1024×768, 1366×768, and 1920×1080, each in portrait and landscape, FR/EN, WHITE/BLACK: 1,008 scenarios. The checks covered horizontal overflow, clipped primary elements, hero/button overlap, theme and language state, and landing viewport height. Final result: zero reported issues. Hot resizing of `/`, `/static`, and `/content/history` through six viewport sizes also reported no overflow. Visual captures were reviewed at 320×568, 568×320, and mobile black theme.
