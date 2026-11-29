# Rina Sarbhukan Portfolio - Complete Technical Documentation

This document explains every active section, visual effect, interaction, responsive behavior, asset, and source-file dependency in the portfolio.

## 1. Project overview

This is a single-page, static portfolio built with:

- `index.html` for content and document structure.
- `style.css` for layout, typography, colors, effects, animation, and responsive rules.
- `script.js` for dynamic text, navigation, copying, form behavior, scroll behavior, and optional chart interactions.
- Local image, PDF, SVG, and MP4 assets loaded directly by relative paths.
- Google Fonts and Devicon as external resources.

The page is intended to run without a framework or build step. Opening `index.html` in a browser is sufficient for local static use. Hosting on a static host is sufficient for deployment.

### Source files

| File | Purpose |
|---|---|
| `index.html` | Complete HTML structure and portfolio content |
| `style.css` | All active and legacy visual rules |
| `script.js` | All custom JavaScript behavior |
| `rina.png` | About-section portrait |
| `favicon.svg` | Browser tab favicon |
| `Rina_Sarbhukan_Resume (3).pdf` | Downloadable resume |
| `Enclave.mp4` | ENCLAVE project demo |
| `taskmate.mp4` | TaskMate project demo |
| `skycast.mp4` | SkyCast project demo |
| `android_internship_enhanced.png` | Android internship certificate |
| `python_internship_enhanced.png` | Python internship certificate |
| `claude_certificate_preview.png` | Claude certificate preview |
| `claude-academy-badge-claude-code-101.pdf` | Claude certificate PDF |
| `powerbi_certificate_preview.png` | Power BI preview |
| `powerbi.pdf` | Power BI certificate PDF |
| `singing compition.jpeg` | Singing extracurricular image |
| `mahindra.jpeg` | Soft-skills extracurricular image |

No local package manifest or generated build output is present.

## 2. Loading and document setup

The HTML begins with `<!DOCTYPE html>` and an `en` language declaration.

The `<head>` contains:

- UTF-8 character encoding.
- A responsive viewport declaration.
- SEO-style page description.
- Browser title: `Rina Sarbhukan | Portfolio`.
- A versioned SVG favicon.
- Preconnections to Google Fonts.
- Google Fonts imports for:
  - `Space Grotesk` for headings and display text.
  - `Plus Jakarta Sans` for body text and interface elements.
  - `JetBrains Mono` for labels, code-like text, and badges.
- Devicon CSS for branded technology icons.
- `style.css?v=python-internship-layout` as a cache-busting stylesheet reference.
- The body loads `script.js` at the end of the page.

The cache query string on the stylesheet forces browsers to request a new stylesheet version if the query value changes.

## 3. Global design system

### Box model

Every element uses `box-sizing: border-box`, and browser margins/padding are reset.

### Page background

The body uses:

- `#f6f9fe` as the primary background.
- A fixed three-layer radial-blue gradient.
- `overflow-x: hidden` to prevent unwanted horizontal overflow.
- Plus Jakarta Sans as the default typeface.
- `1.6` line height.

### Content width

The `.container` wrapper:

- Takes 100% width.
- Has a maximum width of `1240px`.
- Is horizontally centered.
- Uses 24px of horizontal page padding.

### Reusable colors

The CSS variables in `:root` define:

| Variable | Value | Typical use |
|---|---|---|
| `--bg-primary` | `#f6f9fe` | Main page sections |
| `--bg-secondary` | `#edf3fa` | Alternating/project/education sections |
| `--bg-tertiary` | `#e2eaf5` | Reserved tertiary background |
| `--bg-dark` | `#0f172a` | Footer |
| `--bg-dark-card` | `#1e293b` | Reserved dark card |
| `--text-main` | `#111827` | Headings and primary text |
| `--text-muted` | `#6b7280` | Secondary text |
| `--text-light` | `#9ca3af` | Low-emphasis text |
| `--accent-blue` | `#2563eb` | Main active accent |
| `--accent-blue-hover` | `#1d4ed8` | Blue hover state |
| `--accent-blue-light` | `#eff6ff` | Pale blue backgrounds |
| `--accent-green` | `#10b981` | Success/status |
| `--accent-amber` | `#f59e0b` | Warning/latency |
| `--accent-purple` | `#8b5cf6` | Reserved accent |
| `--border-light` | `#e2e8f0` | Standard card borders |

### Shape and motion variables

- Pill radius: `9999px`.
- Card radius: `20px`.
- Small radius: `10px`.
- Fast transition: `0.18s` with an easing curve.
- Smooth transition: `0.3s` with an easing curve.
- Three reusable shadow levels: small, medium, and large.

### Smooth anchors

`html` enables:

- `scroll-behavior: smooth`.
- `scroll-padding-top: 86px`.

The scroll padding keeps section headings clear of the 76px sticky header.

## 4. Navbar

### Desktop structure

The header uses `.site-header` and contains:

- A brand link to `#home`.
- The name `RINA SARBHUKAN`.
- The role `FULL STACK DEVELOPER`.
- A nine-item navigation menu.
- A resume download button.
- A hidden-at-desktop mobile toggle.

The desktop menu has no external pill container: links are displayed directly in a neutral header. The resume action is the only special action in the right side of the header.

### Sticky behavior

The header is `position: sticky`, anchored to `top: 0`, and has a `z-index` of `100`.

JavaScript adds or removes `.scrolled` when `window.scrollY` passes 20px:

- Below 20px: no added scrolled state.
- 20px or more: `.scrolled` is added.

For this stylesheet, the scrolled state has deliberately neutralized shadows and blur: it remains a solid white header rather than creating a transparent or floating glass effect.

### Brand

The brand name uses Space Grotesk, 1.25rem type, bold weight, and slight negative letter spacing. The role uses the blue accent and is smaller and spaced.

### Navigation links

Desktop links:

- Use uppercase small text.
- Have 12px horizontal padding.
- Turn blue with white text on hover.
- Become blue with white text when JavaScript marks them active.
- Use a 6px corner radius in their hover/active states.

### Mobile menu

Below `768px`, `.nav-menu` becomes a fixed dropdown beneath the header:

- It starts translated 150% upward.
- It is non-interactive and `opacity: 0`.
- `.active` translates it into view.
- `.active` restores pointer events and full opacity.
- Maximum height is `calc(100vh - 76px)`.
- Overflow is vertical, so long menu content remains reachable.

The hamburger has three 24px-wide spans. JavaScript toggles `aria-expanded` and the `.active` class. Clicking any menu link closes the menu and resets `aria-expanded` to `false`.

The JavaScript does not add or remove `overflow: hidden` from the page; the menu is still a fixed overlay panel rather than a full-page lock.

### Scrollspy

The scroll listener:

1. Gets every `<section id="...">`.
2. Gets every `.nav-menu a`.
3. Computes `scrollY + 120`.
4. Determines which section contains that position.
5. Removes `.active` from all menu links.
6. Adds `.active` to the link whose `href` equals `#section-id`.

The extra 120px compensates for the header and makes a section become active slightly before its top reaches the very top of the viewport.

## 5. Hero / landing section

The hero is `<section id="home">` and uses a full-screen, centered composition.

### Layout

- Height is at least `100vh` minus the 76px header.
- The `100svh` form is also used for dynamic mobile browser viewport height.
- The hero is vertically and horizontally centered.
- The main content is padded 56px vertically on desktop.
- The hero has a faint blue radial glow and a background circular outline.

### `HELLO, I'M` badge

This text is inserted through `.hero-landing-new::before`, not as visible HTML:

- Blue text on a pale blue pill.
- JetBrains Mono.
- Uppercase.
- 0.14em letter spacing.
- Small 32px minimum height.
- Fade-up entrance animation.

### Name

The name uses:

- A fluid size from `3.2rem` to `7.4rem`.
- A gradient from charcoal to blue.
- `background-clip: text`.
- `-webkit-text-fill-color: transparent`.
- 1-line reveal via `clip-path`.
- Movement from -16px left and 82% scale.
- A 1.5-second name entrance.
- A 0.16-second delay.

The name remains a real `<h1>` for semantics and has an explicit `aria-label`.

### Typed role

The visible role is controlled by `script.js`.

At startup, JavaScript detects:

```js
window.matchMedia('(prefers-reduced-motion: reduce)').matches
```

If reduced motion is not requested, the initial text is cleared after 350ms and the role cycles through:

1. `FULL STACK DEVELOPER`
2. `MERN STACK DEVELOPER`
3. `PYTHON DEVELOPER`
4. `BUILDING RELIABLE WEB APPS`

The typing behavior adds one character every 85ms. At the end of a phrase, it pauses for 1400ms, then deletes one character every 45ms. After deletion reaches zero, it pauses for 300ms before advancing to the next phrase. The text wraps back to the first item after the final item.

The typed text is `aria-hidden="true"` and an off-screen accessible sentence immediately follows it. That sentence includes all role descriptions, preventing the screen reader from hearing the constantly changing text.

If reduced motion is enabled, JavaScript leaves the HTML fallback text unchanged and does not schedule typing timers.

The cursor is a 2px-blue right border that blinks every 0.8 seconds using `steps(2, start)`.

### Hero buttons

The hero has four links:

- Resume download.
- LinkedIn.
- GitHub.
- Instagram.

All open in a new tab except for no navigation? The resume and social links use `target="_blank"` and `rel="noopener"`.

The Resume button is blue in normal state. Social buttons start white and become pale blue with a blue border on hover. All buttons have a focus-visible 3px blue outline. Each button receives icon SVG markup rather than icon-font markup.

The hero link group fades upward after 0.58 seconds.

### Reduced-motion rules

For `prefers-reduced-motion: reduce`, the hero badge, name, role, cursor, and links receive no entrance animation. Name/role/link elements become visible immediately and remain in their final position.

## 6. About section

### Section label

`01 / ABOUT ME` is a pill-style label with:

- JetBrains Mono.
- Uppercase and wide letter spacing.
- Blue text and pale-blue fill.
- A subtle blue border and shadow.
- A 1px upward movement and stronger shadow on hover.

### Headline

The headline reads:

> From database to deployment / I build things that actually work.

The `about-headline-accent` class gives the final phrase blue text.

### Two-column layout

At desktop/tablet width:

- Left column: `320px`.
- Right column: remaining width.
- 36px gap.
- `align-items: stretch`, making card heights match.

Below `1080px`, the layout becomes one column and the left portrait card is capped at `360px` and centered.

### Portrait card

The image uses `rina.png`:

- 290px fixed height.
- `object-fit: cover`.
- `object-position: center top`.
- 18px corner radius.
- 1.04 scale on card hover.
- 0.5-second transition.

The card also contains:

- Name.
- Role/degree status.
- A short description of Rina's engineering focus.

Card hover adds a larger shadow and a blue-tinged border.

### Description card

The right card contains:

- A subheadline.
- Four paragraphs.
- Bold emphasis for important names and technical themes.

Its hover state is a subtle 12px/36px shadow and blue-tinged border.

The current HTML does not contain the `.about-resume-btn` or `.about-card-badge` elements even though matching CSS rules exist.

## 7. Experience section

The section label is `02 / WORK & EXPERIENCE`, and the headline is `Experiences I've Built`.

### Timeline cards

There are two `<article class="timeline-card">` items:

1. Android Application Development Intern.
2. Python Intern.

Both use a common card style:

- White background.
- 20px radius.
- 38px vertical/40px horizontal padding.
- Blue border and upward 4px movement on hover.
- Large hover shadow.

### Card header

The header uses a flex row that wraps on narrow screens:

- Left: role title and company.
- Right: date badge.

The company is blue and the date badge is a light outlined pill.

### Card body

Desktop uses a `1fr 340px` two-column grid:

- Text on the left.
- Certificate preview on the right.

The Python card reverses the visual order at desktop using CSS grid areas:

- Certificate: left.
- Text: right.

Below `860px`, both cards become one column. The Python certificate moves above the text, and the certificate preview is capped at 340px and centered.

### Experience content

Each text block contains:

- A summary paragraph.
- An unordered list with blue bullet marks.
- Technology pills separated from the description by a top border.

Certificate images are:

- Anchors to the full-size PNG.
- Lazy-loaded.
- 220px tall with `object-fit: cover`.
- Positioned to show the top of the certificate.
- Zoomed to 1.03 on preview-card hover.
- Equipped with a permanent bottom "View Certificate" overlay.
- Opened in a new tab.

## 8. Projects section

The section label is `03 / PROJECTS`, and the headline is `Production systems built with Purpose`.

### Project card layout

Each project is an article using `.project-feature-card`.

- Desktop: content and preview use a `1.15fr / 0.85fr` grid.
- Cards are 22px-radius white panels.
- 22px vertical/34px horizontal padding.
- 28px gap.
- Reversed cards swap content and preview into `0.85fr / 1.15fr`.
- Cards lift visually through shadow and a blue-tinged border on hover.

Below `1080px`:

- Both normal and reversed cards become one-column layouts.
- Reversed content remains first.
- Reversed previews remain second.
- This is done intentionally instead of preserving desktop visual reversal.

### ENCLAVE

ENCLAVE is a normal card.

Its description highlights:

- A privacy-first browser analytics tool.
- In-browser CSV, TSV, and TXT processing.
- 15+ reversible operations.
- Live previews and undo.
- Interactive charts and table filtering.
- In-browser CSV/PDF exports.

The preview is an MP4 video:

- `autoplay`.
- `loop`.
- `muted`.
- `playsinline`.
- MP4 source: `Enclave.mp4`.

The card provides:

- A live-demo link.
- A GitHub repository link.

The stack pills list JavaScript ES6+, HTML5, CSS3, jsPDF, client-side memory, and zero-server footprint.

### TaskMate

TaskMate is a reversed card.

It describes:

- Django task tracking.
- Create/edit/delete/complete operations.
- Status, priority, and optional due dates.
- Status and priority filters.
- Django and SQLite persistence.

The preview uses `taskmate.mp4` with the same autoplay/loop/mute/inline behavior.

It provides only a GitHub repository link in the current HTML.

### SkyCast

SkyCast is a normal card.

It describes:

- City forecast search.
- Unit switching.
- Current conditions.
- Hourly information.
- A 7-day outlook.
- Dynamic seasonal visual themes.

The preview uses `skycast.mp4`.

The card provides both live-demo and GitHub links.

### PingPilot

PingPilot is a reversed card marked `In Development`.

The status badge is positioned absolutely at the top-right of the card.

The description covers:

- URL checks every 1–15 minutes.
- Status and response-time tracking.
- Historical cleanup.
- JWT authentication.
- Failure alerts.
- Public status pages.
- SSRF protection.
- Request timeouts.
- Rate limiting.

The right/preview side is a static telemetry mockup, not a live dashboard:

- A header: `PINGPILOT // TELEMETRY HUB`.
- Two server rows.
- Green uptime figures.
- A green status dot.
- 20 narrow bar slices.
- One amber `warn` slice for simulated high latency.
- Feature pills for SSRF Guard, cron, TTL expiry, and smart alerts.

The GitHub link points to Rina's general GitHub profile rather than a separate PingPilot repository.

### Project video sizing

The video wrapper and video:

- Use a 16px radius.
- Are dark while loading.
- Reserve at least 220px height.
- Have a 270px maximum height.
- Use `object-fit: cover`.

### Project interaction effects

Project cards receive shadow, border, and hover state changes. Project action links use the reusable pill-button hover behavior.

## 9. Skills section

The skills section label is `04 / TECHNICAL SKILLS`, and the headline is `Tools & technologies behind my Craft`.

### Category rows

The skills are grouped into five horizontal rows:

1. Languages.
2. Frontend & Web UI.
3. Backend & Databases.
4. Developer Tools & Cloud.
5. Soft Skills.

Each row has:

- A numbered JetBrains Mono index.
- A category title.
- A flex-wrap badge list.

Desktop row layout:

- `240px` left label column.
- Remaining width for badges.
- 32px gap.

At `860px` and below:

- Label and badges stack vertically.
- Horizontal padding is reduced.
- Badge gap and icon size are reduced.

### Badge behavior

Each badge:

- Is a 8px-corner interface pill/rectangle.
- Uses a 1.5px gray border.
- Uses Devicon icons where available.
- Uses inline SVG icons for concepts, cloud tools, or categories without suitable Devicons.

On hover:

- Border and text become blue.
- The badge moves 2px upward.
- A blue shadow appears.
- Its icon scales to `1.15`.

The badges are not buttons: they are static `<div>` elements with cursor-default behavior.

## 10. Education section

The section label is `05 / EDUCATION & PATHWAY`, and the headline is `Foundations that shape my Engineering`.

### Vertical connected timeline

The `.education-connected-path` contains four items.

A pseudo-element line is drawn:

- 2px wide.
- 21px from the left.
- From 32px below the top to 32px above the bottom.
- Gray `#e2e8f0`.

### Milestones

The cards appear in newest-first source order:

1. MCA, 2026-present, pursuing status.
2. BCA, 2023-2026, 8.02 CGPA.
3. 12th, 2020-2022, 81%.
4. 10th, 2019-2020, 89.80%, distinction.

The MCA item has `.active`:

- Blue marker border.
- Pale-blue marker background.
- Blue shadow.
- Stronger card border and shadow.

### Marker circles

Each marker:

- Is 44px wide.
- Uses a 50% radius.
- Displays the milestone number.
- Changes to blue and scales to `1.08` on item hover.

### Education cards

Each card contains:

- Degree title.
- Institution.
- Year badge.
- Grade/status block.
- Description.

Cards move 4px right and gain a stronger border/shadow on hover.

At `768px` and below:

- Card padding decreases.
- Item gap decreases.
- Marker becomes 36px.
- Title size decreases.
- The connected line remains 21px from the left.

## 11. Certifications section

The section label is `06 / CERTIFICATIONS`, and the headline is `Verified credentials that validate my Expertise`.

### Grid

Desktop uses a two-column certificate grid.

- Maximum width: `1040px`.
- 24px gap.
- Cards are white, rounded, and softly bordered.

The final odd card is centered and intentionally spans half of the grid width.

Below `768px`:

- Cards become one column.
- The odd-card centering rule is disabled.

### Certificate cards

The portfolio shows four certificates:

1. Claude Code 101.
2. Android Application Development.
3. Python Programming.
4. Power BI Workshop.

Each card includes:

- A preview image or certificate badge.
- Certificate title.
- Issuer.
- Summary text.
- A bottom view-certificate link.

Preview frames:

- 210px tall.
- Center the image.
- Use `object-fit: contain`.
- Use a pale gray background.

On hover:

- Card moves 4px upward.
- Border becomes blue.
- Large hover shadow appears.

Both the preview and footer text open a new tab. The Claude certificate preview opens a PDF, while the Android/Python certificates open their PNG files and the Power BI preview opens a PDF.

## 12. Extracurriculars section

The section label is `07 / EXTRACURRICULARS`, and the headline is `Creativity and confidence beyond the Classroom`.

There are two cards:

### Singing

- Uses `singing compition.jpeg`.
- Lazy-loaded.
- Describes competition participation, confidence, and stage presence.

### Soft skills

- Uses `mahindra.jpeg`.
- Describes communication, collaboration, and professional confidence.

Desktop uses two columns. Below `768px`, it becomes one column.

Each image:

- Has a 340px fixed height.
- Uses `object-fit: contain`.
- Uses a pale-blue-gray background.
- Has a 12px radius.

Cards lift 4px and gain a blue border/shadow on hover.

## 13. Contact section

The section label is `08 / CONTACT`, and the headline is `Let’s discuss opportunities & Collaborate`.

Desktop uses a `1fr / 1.15fr` grid:

- Left: direct contact channels.
- Right: message form.

Below `1080px`, both columns stack.

### Contact intro

A short paragraph invites full-time openings, collaboration, software architecture discussions, and general connection.

### Contact channels

Four direct channels are displayed:

1. Email:
   - Address: `rinasarbhukan31@gmail.com`.
   - Copy button.
2. Phone / WhatsApp:
   - `+91-7385956276`.
   - No JS or `tel:` link is attached.
3. GitHub:
   - Opens Rina's general GitHub profile in a new tab.
4. LinkedIn:
   - Opens Rina's LinkedIn profile in a new tab.

Every channel row includes an icon, label, value, and either a copy/visit control.

On hover:

- Row border becomes blue.
- Row moves 4px right.

### Email copying

The copy button has:

- ID `copy-email-btn`.
- `data-email="rinasarbhukan31@gmail.com"`.

On click:

1. JavaScript reads the `data-email` attribute.
2. It falls back to the same email if the attribute is missing.
3. It calls `navigator.clipboard.writeText(email)`.
4. If successful:
   - Text becomes `Copied! ✓`.
   - Background becomes green.
   - Border becomes green.
   - Text becomes white.
5. After 2200ms, original text and inline styles are restored.

If clipboard access fails or is unavailable, JavaScript opens `window.prompt('Copy email:', email)`, allowing manual copying.

The inline success styles are intentionally set directly on the button and take precedence over normal CSS until removed.

### Contact form

The form uses `novalidate`, so native browser validation popups are disabled. JavaScript performs the required-field check.

Fields:

| Field | HTML name | Type | Required |
|---|---|---:|---|
| Name | `name` | text | Yes |
| Email | `email` | email | Yes |
| Discussion Subject | `topic` | select | No |
| Message | `message` | textarea | Yes |

Discussion subjects:

- Full-Time Developer Opening.
- Project Architecture & Collaboration.
- Technical Discovery Call.
- General Discussion.

The name and email fields are side-by-side on wide screens. Below `768px`, they stack.

Input, textarea, and select controls:

- Use a 10px radius.
- Turn blue on focus.
- Receive a 3px pale-blue focus ring.
- Allow the textarea to be resized vertically.
- Start with an 80px minimum height.

### Form submission behavior

The form posts to FormSubmit at `https://formsubmit.co/rinasarbhukan31@gmail.com`. JavaScript intercepts submission and sends the form as JSON to FormSubmit's AJAX endpoint for the same address; the form action provides a regular POST fallback if JavaScript is unavailable.

On submission:

1. Name, email, and message are trimmed.
2. If any required value is empty, an alert requests that all fields be completed.
3. If valid:
   - Submit button text becomes `Sending Message...`.
   - Button becomes disabled.
   - On a successful FormSubmit response, the form is reset and `.form-success-banner` is displayed as flex.
   - If submission fails, `.form-error-banner` is displayed and the entered values are retained.
   - The original button markup is restored and the button is re-enabled.
4. A 6000ms timer hides the success banner.

The success banner is green, has a 10px radius, and includes a circular-check SVG.
The error banner uses red styling and provides the recipient address as an alternate contact method.

## 14. Footer

The footer uses:

- Dark `#0f172a` background.
- Muted light-gray text.
- 40px top padding.
- 28px bottom padding.
- A 1px white-tinged top border.

### Header banner

The footer opening banner includes:

- `Let’s engineer something together.` in white.
- A white `GET IN TOUCH` mailto button.
- A transparent resume button.

The `GET IN TOUCH` button opens the user's email client through:

```text
mailto:rinasarbhukan31@gmail.com
```

The resume button opens the PDF in a new tab.

### Footer navigation

The footer repeats all nine section links horizontally. It wraps onto multiple lines if required.

Hover changes the link text to white.

### Footer bottom

The bottom row contains:

- Copyright text for 2026.
- Technology statement.
- Maharashtra, India location.
- Availability for global remote opportunities.

Below `768px`, bottom items stack and become center-aligned.

## 15. Buttons and micro-interactions

### Base button

All `.btn` elements:

- Are inline-flex.
- Center content.
- Use 10px gaps.
- Use 9999px pill corners.
- Use 13px vertical/26px horizontal padding.
- Use 0.9rem semibold text.
- Disable text wrapping.
- Transition all supported visual properties with the smooth easing variable.

### Primary button

Normal state:

- Charcoal fill.
- White text.
- Charcoal border.

Hover state:

- Blue fill.
- Blue border.
- 2px upward movement.
- Blue shadow.

### Outline and blue variants

Additional `.btn-blue` and `.btn-outline` variants exist in CSS.

- Blue fills become darker on hover.
- Outline buttons become pale gray and move upward.

The current HTML mostly uses primary, hero-specific, white, outline-dark, and small-button styles.

### Arrow animation

If a button contains `.btn-arrow svg`, the arrow moves 4px right on hover.

## 16. Responsive breakpoints

### `1080px`

At this breakpoint:

- The legacy `.hero-grid` stacks.
- About columns stack.
- Project cards stack.
- PingPilot padding changes.
- Reversed project content is forced first.
- Reversed preview is forced second.
- Legacy `.skills-bento-grid`, `.education-grid`, and `.certs-grid` switch to two columns.
- Contact columns stack.
- Legacy footer grid switches to two columns.

### `860px`

- Experience timeline grids become one column.
- Python experience preview moves above text.
- Skills category rows become stacked.

### `768px`

- The mobile navigation opens.
- Hero stat grids become two columns.
- About headline shrinks.
- Legacy grids become one column.
- Extracurricular grid becomes one column.
- Odd final certificate becomes full width.
- Footer stacks.
- The announcement banner stacks.
- Two-column form fields stack.

### `600px`

- Hero height and vertical padding adjust.
- Hero name shrinks.
- Hero role shrinks and uses tighter letter spacing.
- Hero action buttons use smaller horizontal padding.
- Mobile hero glow width shrinks.

### `700px`

- Legacy intro-header/intro-hero CSS switches to mobile styles.
- These styles are not connected to current HTML.

## 17. Reduced motion

The main hero rules and typed-role script both recognize `prefers-reduced-motion: reduce`.

They remove:

- Hero badge animation.
- Hero name reveal.
- Hero role fade.
- Cursor blink.
- Hero links fade.

The typed role script also skips all type/delete timers.

A reduced-motion block for a legacy `.intro-*` design also exists in CSS, disabling its animations and transitions. Those classes are not used by the current HTML.

## 18. Accessibility features

Active accessibility features include:

- Semantic `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>` elements.
- HTML language declaration.
- Viewport declaration.
- Page title.
- Meta description.
- Favicon.
- Explicit brand `aria-label`.
- Navigation `aria-label="Main Navigation"`.
- Mobile toggle `aria-label`.
- Mobile toggle `aria-expanded`.
- Hero name `aria-label`.
- A visually clipped accessible role sentence.
- Form labels linked to field IDs.
- Required attributes on name, email, and message.
- Lazy-loading on several large certificate and extracurricular images.
- `noopener` on links that open new tabs.
- Focus-visible outline on hero social/action buttons.
- Inline SVG accessibility is mostly handled with `aria-hidden="true"` on the main hero icons.
- The logo and navigation text remain real text rather than inaccessible image-only labels.

### Accessibility caveats

- The form uses `novalidate` and JavaScript-only alert validation.
- The form does not send data to a backend.
- The phone number is not represented by a `tel:` link.
- Several inline SVGs do not receive `aria-hidden` in certificate and footer areas.
- The animated typed role is hidden from screen readers and replaced by static text.
- The project mockup and many cards are visual and do not contain equivalent interactive data tables.

## 19. Asset loading behavior

### External resources

The page depends on:

- Google Fonts CDN.
- Devicon CDN.

If external CDNs are unavailable:

- Fonts fall back to system fonts.
- Devicon `<i>` elements may lose their icons.
- Inline SVG technology icons remain available.

### Local images

The main About and extracurricular images use direct relative paths. Certificate images use lazy loading in timeline and certification cards. The extracurricular images use lazy loading.

### Videos

All three project videos use MP4 sources and mute themselves. No poster image is declared, and no JavaScript player controls are present. Native browser video controls are not shown because no `controls` attribute exists.

### PDFs

Resume, Claude certificate, and Power BI certificate open in a new tab by direct download/open behavior. Browsers decide whether to display or download them based on browser settings.

## 20. Dormant and legacy code

The stylesheet and HTML contain styles for components that are not in the current markup.

Examples:

- `.top-announcement` and `.announcement-*`.
- `.hero-grid`, `.hero-content`, `.hero-stats-strip`, `.hero-showcase-card`, and terminal showcase classes.
- `.about-card-badge`, `.about-card-footer`, and `.about-resume-btn`.
- `.enclave-metrics-grid`, `.mock-stat`, `.mock-chart-container`, `.mock-chart-bars`, `.mock-chart-bar`, `.mock-feature-pills`, and `.mock-pill`.
- Legacy `.skills-bento-grid` and `.education-grid` media references.
- Legacy `.intro-*` header and hero component styles.
- `.top-announcement` markup is absent.
- `.eyebrow-pill` is unused in favor of `.about-eyebrow`.
- A complete alternate intro hero is styled but not rendered.
- The Enclave mock-chart HTML is absent, although `script.js` still binds hover interactions to `.mock-chart-bar`.

The `.mock-chart-bar` JavaScript therefore does not affect visible content at present.

The `.badge-production` and `.badge-status` CSS exists, but only `.badge-dev` is used by the active PingPilot badge in the current HTML.

The CSS also includes some duplicate or overlapping section declarations:

- `.hero-section` is defined once for legacy desktop markup and later redefined for the active landing style.
- `.skills-section` is defined twice consecutively with the same active padding/background values.

These overlap without changing the final active section background, because later declarations repeat the same values.

## 21. JavaScript implementation details

The complete JavaScript runs after `DOMContentLoaded`.

### Guarded DOM access

Most dynamic components are looked up by ID and only used if present. This prevents the script from throwing on missing typed-role, menu, copy, or form elements.

### Optional chaining

The sticky-header listener uses optional chaining:

```js
siteHeader?.classList.add('scrolled')
```

This allows the script to run even if the header element is absent.

### Scroll listener

The sticky-header and scrollspy listeners run independently on every scroll event. Their execution is simple and does not use requestAnimationFrame or debouncing.

### Copy fallback

Clipboard behavior only succeeds in secure contexts or supported browsers. Failure falls back to `prompt()`.

### Form timer behavior

The form:

- Saves original submit markup.
- Disables submission.
- Waits 700ms.
- Replaces markup.
- Resets fields.
- Shows success.
- Hides success after 6000ms.

No cancellation or timeout cleanup is performed. Submitting the form repeatedly while it is still enabled creates independent timers, but JavaScript disables it for the 700ms sending state.

### Chart timer behavior

Each `.mock-chart-bar` is given mouseenter/mouseleave listeners. On enter:

- `transform` becomes `scaleY(1.08)`.
- `transition` becomes 150ms ease.

On leave:

- `transform` becomes `scaleY(1)`.

No matching element currently exists in the active project markup.

## 22. Page section order

The rendered document order is:

1. Sticky header.
2. Home hero.
3. About.
4. Experience.
5. Projects.
6. Skills.
7. Education.
8. Certifications.
9. Extracurriculars.
10. Contact.
11. Footer.

Section comments in `index.html` have numbering inconsistencies (`projects` says SECTION 4 and skills says SECTION 4), but the navigation and actual visual order are correct.

## 23. Deployment notes

Because the site is fully static:

- No server runtime is required.
- No database is required.
- No environment variables are required.
- No build command is required.
- Relative asset paths must remain beside `index.html`.
- Resume and media files with spaces or special characters should retain their exact names.
- The resume path uses URL-encoded spaces in HTML: `Rina_Sarbhukan_Resume%20(3).pdf`.
- The singing image is referenced with the exact spelling `singing compition.jpeg`.
- External font and Devicon CDN availability affects visual completeness.
- Clipboard copying requires browser clipboard support and usually HTTPS or localhost.

## 24. Safe customization guide

### Change page content

Edit text directly in `index.html`. Keep corresponding IDs, classes, and navigation `href` values intact.

### Change colors

Prefer editing CSS custom properties in `:root` rather than replacing individual hex values.

### Change section order

Reorder the `<section>` elements in `index.html` and update both:

- The main navbar links.
- The footer navigation links.

If the section IDs change, update:

- Navigation `href` values.
- Scrollspy logic automatically reads `section[id]`.
- `html scroll-padding-top`.

### Change the typed role

Edit the `phrases` array in `script.js`. Keep phrase lengths reasonable for visual stability.

### Change copy email

Update both:

- The `data-email` attribute in `index.html`.
- The fallback email string in `script.js`.

### Add a real contact backend

The current form requires an implementation change:

- Remove or replace `preventDefault()`.
- Send a `fetch()` request or submit to a form service.
- Replace the simulated 700ms send state with actual success/failure states.
- Preserve and improve client-side validation.
- Handle network errors explicitly.

### Add a new project

Use the existing `.project-feature-card` structure:

- Alternate `.reversed` for visual variety.
- Keep preview and content direct children.
- Use `.project-actions` for buttons.
- Use `.project-stack-pills` and `.tech-tag` for technology labels.
- Update the MP4 wrapper if adding video.

### Add or remove certificates

Use `.cert-card` and `.cert-preview-link` markup. For a 4-card set, the existing final-card centering rule is appropriate. If the certificate count changes to an even or unusual total, verify `.cert-card:last-child:nth-child(odd)` behavior.
