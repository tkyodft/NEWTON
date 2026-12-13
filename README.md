# NEWTON

A mobile-first personal site design built with HTML, SCSS, and vanilla JavaScript.

---

## Getting Started

Compile SCSS to CSS with your preferred tool (e.g. `sass --watch assets/scss/main.scss assets/css/main.css`), then open `index.html`. Alternativly, download the `assets/css/main.min.css` along with `index.html` to use as is, as it's already compiled and minified.

### File Structure

```
NEWTON/
├── index.html
├── assets/
│   ├── css/
│   │   └── main.css          # Compiled output — do not edit directly
│   ├── scss/
│   │   ├── main.scss         # Entry point (@use imports only)
│   │   ├── _variables.scss   # Tokens: colors, spacing, breakpoints, etc.
│   │   ├── _mixins.scss      # breakpoint(), between(), fluid-type(), grid-layout(), flex-layout(), col-span()
│   │   ├── _resets.scss      # Box-sizing, base resets, skip link, focus styles
│   │   ├── _base.scss        # Body, links, headings, site-wrapper, .content
│   │   ├── _nav.scss         # Mobile topbar + sidebar
│   │   ├── _header.scss      # Hero image block (.hero)
│   │   ├── _footer.scss      # Footer grid, affiliate list, social list
│   │   ├── _forms.scss       # Inputs, textarea, select, button, .form-group
│   │   └── _utils.scss       # b/strong, i/em utility overrides
│   ├── js/
│   │   └── main.js           # Sidebar toggle with focus trap and keyboard support
│   └── images/
│       ├── header.png        # Hero image
│       ├── h1.png            # h1 background texture
│       └── button.png        # Affiliate button placeholder
```

---

## Layout

The page uses a CSS Grid layout controlled by `.site-wrapper`.

| Breakpoint          | Columns                                                            |
| ------------------- | ------------------------------------------------------------------ |
| `< 992px` (mobile)  | `1fr` — single column, topbar fixed                                |
| `≥ 992px` (desktop) | `$sidebar-width-expanded 1fr` — sidebar sticky left, content right |

```
Mobile                        Desktop (≥ 992px)
┌─────────────────────┐       ┌──────────┬──────────────────┐
│  topbar (fixed)     │       │          │  hero image      │
├─────────────────────┤       │ sidebar  ├──────────────────┤
│  hero image         │       │ (sticky) │  content         │
├─────────────────────┤       │          ├──────────────────┤
│  content            │       │          │  footer (4-col)  │
├─────────────────────┤       └──────────┴──────────────────┘
│  footer (4-col)     │
└─────────────────────┘
```

The sidebar slides in from the left on mobile (JS toggle), and becomes a sticky column on desktop.

---

## Design System

### Colors

| Token                | Value     | Usage                                  |
| -------------------- | --------- | -------------------------------------- |
| `$color-accent`      | `#8279b4` | Links, focus ring, skip link           |
| `$color-accent-dark` | `#6d6597` | Link hover, button border              |
| `$color-text`        | `#434343` | Body text                              |
| `$color-text-strong` | `#adc3b4` | `<strong>` / `<b>` override            |
| `$color-text-em`     | `#a4c0b7` | `<em>` / `<i>` override, input borders |
| `$color-bg-page`     | `#f9fafc` | Page background                        |
| `$color-bg-footer`   | `#1d1d1d` | Footer background                      |
| `$color-white`       | `#fff`    | Sidebar, topbar, input backgrounds     |

Social colors (`$color-facebook`, `$color-twitter`, `$color-instagram`, `$color-spotify`, `$color-github`, `$color-steam`, `$color-deviantart`, `$color-codepen`) and their matching `$color-*-border` variants are defined in `_variables.scss`.

### Typography

| Token        | Value                      | Role                          |
| ------------ | -------------------------- | ----------------------------- |
| `$font-body` | `"Oxygen", sans-serif`     | Body copy                     |
| `$font-ui`   | `"Montserrat", sans-serif` | Sidebar nav, UI labels, forms |

#### Heading Scale

All headings use `@include fluid-type($min, $preferred, $max)` which compiles to `clamp()`, scaling fluidly with the viewport.

| Element | Min        | Max        |
| ------- | ---------- | ---------- |
| `h1`    | `1.5rem`   | `2.25rem`  |
| `h2`    | `1.25rem`  | `1.875rem` |
| `h3`    | `1rem`     | `1.5rem`   |
| `h4`    | `0.875rem` | `1.125rem` |
| `h5`    | `0.75rem`  | `0.875rem` |

To adjust a heading's scaling speed, change the middle `vw` argument in `_base.scss`:

```scss
@include fluid-type(1.5rem, 4.5vw, 2.25rem);
//                  min    ^^^^^ preferred   max
```

### Spacing

The `$padding` map provides consistent spacing tokens:

| Key   | Value     |
| ----- | --------- |
| `xs`  | `0.25rem` |
| `sm`  | `0.5rem`  |
| `md`  | `1rem`    |
| `lg`  | `1.5rem`  |
| `xl`  | `2rem`    |
| `xxl` | `3rem`    |

Usage: `map.get($padding, "md")` — requires `@use "sass:map"`.

### Breakpoints

| Key   | Min-width |
| ----- | --------- |
| `xs`  | `0`       |
| `sm`  | `576px`   |
| `md`  | `768px`   |
| `lg`  | `992px`   |
| `xl`  | `1200px`  |
| `xxl` | `1400px`  |

Usage: `@include breakpoint("lg")` → `@media (min-width: 992px)`.

For a range between two breakpoints: `@include between("sm", "lg")` → `@media (min-width: 576px) and (max-width: 991px)`.

### Mixins

All mixins live in `_mixins.scss` and are available to any partial that `@use`s it.

| Mixin                                                        | Parameters                                             | Output                                                   |
| ------------------------------------------------------------ | ------------------------------------------------------ | -------------------------------------------------------- |
| `breakpoint($key, $direction)`                               | key from `$breakpoints`; direction defaults to `"min"` | `@media (min/max-width: ...)`                            |
| `between($min-key, $max-key)`                                | two keys from `$breakpoints`                           | `@media (min-width: ...) and (max-width: ...)`           |
| `fluid-type($min, $preferred, $max)`                         | rem values + vw preferred                              | `font-size: clamp(...)`                                  |
| `grid-layout($display, $columns, $rows, $gap)`               | all optional, all default to `null`                    | grid properties — only those passed are emitted          |
| `flex-layout($display, $dir, $align, $justify, $wrap, $gap)` | all optional; `$display` defaults to `flex`            | flex properties — only those passed are emitted          |
| `col-span($start, $end)`                                     | start and/or end grid line                             | `grid-column`, `grid-column-start`, or `grid-column-end` |

**`grid-layout` note:** pass `$display: grid` only on the element that first establishes the grid context. Breakpoint overrides on the same element can omit it since `display` is already set.

```scss
.wrapper {
  @include grid-layout($display: grid, $gap: 1rem); // sets display + gap

  @include breakpoint("lg") {
    @include grid-layout($columns: 21.875rem 1fr); // only updates columns
  }
}
```

### Transitions

| Token                 | Value              |
| --------------------- | ------------------ |
| `$transition-default` | `0.4s ease-in-out` |
| `$transition-fast`    | `0.2s ease-in-out` |

### Z-index

| Token        | Value | Element            |
| ------------ | ----- | ------------------ |
| `$z-topbar`  | `3`   | `.header-wrapper`  |
| `$z-sidebar` | `2`   | `.sidebar-wrapper` |

---

## Components

### Mobile Topbar (`.header-wrapper`)

- `position: fixed`, full width, `$navbar-height` (4.8em) tall.
- Hidden on desktop (`display: none` at `lg`).
- Slides up with `translateY(-100%)` when sidebar is open (`.is-hidden` added by JS).

### Sidebar (`.sidebar-wrapper`)

- Mobile: `position: fixed`, `$sidebar-width-expanded` (21.875rem) wide, hidden off-screen left via `translateX(-100%)`.
- Opened by JS adding `.is-open`, closed via the close button, overlay click, or **Escape key**.
- Desktop (`lg`): `position: sticky`, always visible as the left grid column.

### Hero (`.hero`)

- `background-size: cover`, responsive heights: `533px` mobile / `300px` at `lg` / `650px` at `xl`.
- Replace `assets/images/header.png` with your own image.

### Content (`.content`)

- `padding: 2rem`, `margin-block: 3rem`, `min-width: 0` (prevents grid blowout).
- `max-width: $content-max-width` (75rem) with `margin-inline: auto` to keep lines readable.

### Footer (`.footer`)

- Single column stacked on mobile, `repeat(4, 1fr)` grid at `lg`.
- Uses `grid-column: 2 / -1` on desktop to sit under the content column only.
- Each column is a `.footer-column` flex container.

### Affiliate List (`.affiliate-list`)

- `display: grid; grid-template-columns: repeat(4, 5.75rem)` — 4 buttons per row.
- Each `.affiliate-link` shows `.affiliate-text` at rest; hovering fades it out and fades the button image in.

### Social List (`.social-list`)

- `display: grid; grid-template-columns: repeat(4, 2.75rem)` — 4 icons per row.
- Each `.social-link` has a brand-coloured background and a darker `border-bottom`. Hover presses it down with `translateY(3px)`.
- Supported modifiers: `social-facebook`, `social-twitter`, `social-instagram`, `social-spotify`, `social-github`, `social-steam`, `social-deviantart`, `social-codepen`.

### Forms (`_forms.scss`)

Styles `label`, `input`, `textarea`, `select`, and `button`/`.button` globally.

- Inputs have a `$color-text-em` border at rest, `$color-accent` border on hover/focus, and a soft glow ring on focus.
- `select` uses a custom SVG chevron in `$color-accent`.
- `.form-group` — spacing wrapper for a label + input pair.
- `.form-hint` — small helper text displayed below an input.
- `button` / `.button` — accent-coloured with a darker bottom border; presses down on `:active`.

---

## JavaScript

`main.js` manages the mobile sidebar with full keyboard and accessibility support.

| Feature        | Detail                                                                   |
| -------------- | ------------------------------------------------------------------------ |
| Open           | `mobileToggle` click → adds `.is-open` to sidebar                        |
| Close          | `sidebarToggle` click, overlay click, or **Escape** key                  |
| Focus on open  | First focusable element inside the sidebar receives focus                |
| Focus on close | Focus returns to `mobileToggle`                                          |
| Focus trap     | `Tab` / `Shift+Tab` cycles only within the sidebar while it is open      |
| ARIA           | `aria-expanded` and `aria-hidden` are kept in sync with open/close state |

---

## Accessibility

- **Skip link** — `.skip-link` jumps keyboard users to `#main-content`. Visually hidden until focused.
- **Focus styles** — `:focus-visible` shows a `2px $color-accent` outline with offset. Mouse users are unaffected.
- **Reduced motion** — `@media (prefers-reduced-motion: reduce)` collapses all transitions and animations.
- **ARIA** — toggle buttons have `aria-expanded` / `aria-controls`; sidebar has `aria-hidden`; icon-only links have `aria-label`; decorative icons have `aria-hidden="true"`.
- **`rel="noopener noreferrer"`** on all `target="_blank"` links.

---

## Editing for your site

### Replacing the hero image

Swap `assets/images/header.png` with your own image. Keep the filename or update the path in `_header.scss`:

```scss
background-image: url("../images/your-image.jpg");
```

### Changing fonts

1. Swap the Google Fonts URL in `index.html` for your chosen fonts.
2. Update the font tokens in `_variables.scss`:

```scss
$font-body: "Your Font", sans-serif;
$font-heading: "Your Font", cursive;
$font-ui: "Your Font", sans-serif;
```

### Adding or removing a footer column

1. Add or remove a `.footer-column` div in `index.html` inside `.footer`.
2. Update the `$columns` argument in the `lg` breakpoint in `_footer.scss` to match the new count:

```scss
@include breakpoint("lg") {
  @include grid-layout($columns: repeat(5, 1fr), $gap: map.get($padding, "xxl")); // adjust number to match column count
}
```

### Adding a sidebar nav link

Add an `<li>` inside `.sidebar-nav ul` in `index.html`:

```html
<li><a href="/your-page">Your Page</a></li>
```

Remove an `<li>` the same way to take a link away.

### Adding or removing an affiliate

Add an `<li>` inside `.affiliate-list` in `index.html`:

```html
<li>
  <a class="affiliate-link" href="#" target="_blank" rel="noopener noreferrer">
    <span class="affiliate-text">Site Name</span>
    <img src="assets/images/button.png" alt="" />
  </a>
</li>
```

To adjust how many buttons appear per row, update the `$columns` argument on `.affiliate-list` in `_footer.scss`:

```scss
@include grid-layout(
  $display: grid,
  $columns: repeat(4, 5.75rem),
  $gap: map.get($padding, "md")
); // adjust number to match button count
```

Be sure to change the image link to your affiliate's button and the name.

### Adding or removing a social link

The following platforms are supported out of the box: `facebook`, `twitter`, `instagram`, `spotify`, `github`, `steam`, `deviantart`, `codepen`.

Add an `<li>` inside `.social-list` in `index.html` using the matching modifier class:

```html
<li>
  <a class="social-link social-github" href="#" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
    <i class="fa-brands fa-github" aria-hidden="true"></i>
  </a>
</li>
```

Remove an `<li>` the same way to take a link away. To adjust how many icons appear per row, update the `$columns` argument on `.social-list` in `_footer.scss`:

```scss
@include grid-layout(
  $display: grid,
  $columns: repeat(4, 2.75rem),
  $gap: map.get($padding, "md")
); // adjust number to match icon count
```

To add a platform that isn't in the list above:

1. Add color variables to `_variables.scss`:

```scss
$color-yoursite: #hexcolor;
$color-yoursite-border: #hexcolor;
```

2. Add a modifier rule inside `.social-link` in `_footer.scss`:

```scss
&.social-yoursite {
  background: $color-yoursite;
  border-bottom-color: $color-yoursite-border;
}
```
