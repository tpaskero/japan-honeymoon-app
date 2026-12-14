# Theme
## Token summary
- Font: -apple-system, "SF Pro Text", Inter, system-ui. Headings 700, letter-spacing -0.022em, line-height 1.05. Body 16/1.5.
- Colors (light / dark via light-dark()): bg #f5f5f7/#000; ink #1d1d1f/#f5f5f7; mute #6e6e73/#a1a1a6; card #fff/#1c1c1e; line #e5e5ea/#2c2c2e; fill #f2f2f7/#2c2c2e; accent (vermilion) #e5402b/#ff5a45; blue #0071e3/#2997ff; pink #ff2d55/#ff375f; green #28a745/#30d158; gold #ffb800.
- Glass: layered white gradients, backdrop blur 28px saturate 230%, 1px white border, glossy inset top highlight, inner glow, shadow 0 20px 50px rgba(0,0,0,.2).
- Radii: panels 32px, inputs 14px, buttons/tab bar pill 999px. Tab bar: fixed bottom pill, 6 tabs, 52px tall, 22px stroke icons, 11px labels; active tab = brighter glass chip + accent color.
- Supports light and dark mode.
## Raw

### `app/globals.css`
```css
:root{color-scheme:light dark;
--bg:light-dark(#f5f5f7,#000);--ink:light-dark(#1d1d1f,#f5f5f7);--mute:light-dark(#6e6e73,#a1a1a6);
--card:light-dark(#fff,#1c1c1e);--line:light-dark(#e5e5ea,#2c2c2e);--fill:light-dark(#f2f2f7,#2c2c2e);
--accent:light-dark(#e5402b,#ff5a45);--blue:light-dark(#0071e3,#2997ff);--pink:light-dark(#ff2d55,#ff375f);--green:light-dark(#28a745,#30d158);--gold:#ffb800}
*{box-sizing:border-box;min-width:0}
html,body{height:100%}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 -apple-system,BlinkMacSystemFont,"SF Pro Text",Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased;overflow-x:clip}
h1,h2,h3{margin:0;line-height:1.05;letter-spacing:-.022em;font-weight:700}
button,input,select,textarea{font:inherit;color:inherit}
input,select,textarea{font-size:16px}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
```
