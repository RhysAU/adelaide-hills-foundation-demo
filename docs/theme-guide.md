# Theme guide

This guide assumes Publii 0.48.3 and the theme folder `adelaide-hills-foundation`.

## 1. Install and activate

1. In Publii, select the site, then open **Theme settings**.
2. Use **Import theme** and choose `Website/Website Root Theme/adelaide-hills-foundation-1.0.0.zip`.
3. Activate the theme.
4. In the normal site settings, confirm:
   - site name and language;
   - site logo (optional — the built-in wordmark is used until one is uploaded);
   - main menu and footer menu;
   - posts page, search page and feed settings.
5. In theme settings, replace starter text with confirmed Foundation copy, then save and render.

Publii creates `/theme/css/style.css`, `/theme/js/scripts.js` and dynamic font assets when it renders the site. Clear the site cache and re-render after changing theme settings.

**Keep the theme name and folder aligned.** Publii derives several paths from `config.json`'s `name` with `name.toLowerCase()`, so the name must lowercase to the theme directory — `"Adelaide-Hills-Foundation"` → `adelaide-hills-foundation`. A display name with spaces (for example `"Adelaide Hills Foundation"`) makes Publii look in a folder that does not exist: images uploaded in Theme settings get no responsive copies, **Tools → Regenerate thumbnails** reports that the theme has no responsive-image configuration, and the `@css`/`@js` theme helpers cannot resolve their files.

## 2. Brand & layout

| Setting | What it does |
| --- | --- |
| Colour scheme | `light` (default), `dark` or `auto`. Visitors can still override it with the header switch; their choice is stored locally. |
| Accent colour | Lemon (default), Tangerine, Sky or Autumn. Accent colours are applied to buttons, pills, links and highlights in both light and dark modes. |
| Headline font | Bebas Neue by default; Antonio, Oswald or Playfair Display can be selected. |
| Body font | Inter by default; DM Sans, Figtree, Work Sans or system UI can be selected. |
| Page width / reading width | CSS length values. The default page container is `82rem`; article measure is `44rem`. |
| Corner roundness | Controls card, image and button radius. |

The core palette is fixed in `theme-variables.js`: Pine `#184939`, Vine `#006c5f`, Sage `#97be91`, Light Sage `#d1ddcd`, Bark `#e8e1d9`, Lemon `#febb36`, Sky `#a3f1ee` and Tangerine `#ff7240`. Mencken Narrow is not bundled; Bebas Neue is the free headline alternative.

Playfair Display italic is always loaded for pull quotes. The built-in wordmark also uses Bebas Neue.

## 3. Homepage

The homepage is driven by theme settings rather than a page, so it can be edited without touching code.

### Hero

- `heroEnable` — show or hide the hero.
- `heroEyebrow` — the small badge pill above the headline; `heroTitle`, `heroTitleAccent` — the two-line headline. Keep each line short; the design expects **two lines** on desktop.
- `heroIntro` — short introduction (one sentence works best).
- Primary and secondary buttons — label plus URL. Use `/about/`, `/contact/` or a confirmed email link.
- `heroImage` — optional upload. A portrait or square image works best in the arched frame. If empty, the built-in contour artwork is used.
- `heroImageAlt`, `heroCaption` — accessibility text and visible caption. The caption hides on small screens; the badge floats above it.
- `heroBadgeLabel`, `heroBadgeText` — floating badge.
- `principleOne` to `principleThree` — three short principles in the strip below the hero.
- `heroScrollText` — scroll cue.

### Sections

- **Mission / purpose** — `showMission`, opening line (set in italic serif), heading, WYSIWYG body text, link, optional upload image and alt text. A purpose card uses `missionCardLabel` and `missionCardText`.
- **Focus areas** — `showFocus`, heading, introduction and the `focusAreas` repeater. Each row has an icon key (`community`, `landscape`, `connection`, `governance`, `place` or `idea`), title, text, link and link label.
- **Quote band** — `showQuote`, quote text, attribution and optional link.
- **Latest stories** — `showNews`, heading and link. Posts come from Publii's normal post feed.
- **Get involved** — `showCta`, heading, text and two buttons.

Avoid statistics or program claims in these fields unless the Foundation has confirmed them.

## 4. Header and footer

- `stickyHeader` — keeps the header visible on scroll.
- `showSearch` — shows the search button. If a search plugin provides custom input, the theme uses it; otherwise the header offers a simple fallback form.
- `showThemeToggle` — shows the light/dark switch. The switch updates `aria-pressed`, its title and the browser theme colour.
- `headerCtaLabel` / `headerCtaUrl` — the header button. It is hidden if there is neither a URL nor a contact email.
- `logoMaxHeight` — maximum uploaded-logo height in pixels.
- Footer fields control the introduction, contact email, menu headings, four optional social links, the Acknowledgement of Country, legal text, copyright name and back-to-top button.

The Acknowledgement of Country is on by default and reads:

> The Adelaide Hills Foundation acknowledges the Peramangk and Kaurna peoples as the Traditional Custodians of the lands on which we live and work. We pay our respects to Elders past and present, and recognise their continuing connection to Country.

Edit it only with confirmed wording. Do not remove it without consultation.

## 5. Pages and posts

### Page templates

| Template | File | Use |
| --- | --- | --- |
| Default | `page.hbs` | Standard pages, optional featured image, meta, child pages and comments. |
| Full width | `page-full-width.hbs` | Long-form pages with aligned header/body and images that break out of the reading measure. |
| Board & people | `page-board.hbs` | Board profiles, governance panel, constitution button and contact card. |

All page templates support Publii's block editor content, custom HTML after the page and optional comments.

### Post templates

| Template | File | Use |
| --- | --- | --- |
| Default | `post.hbs` | Standard stories with hero image, meta, tags, share links, author bio, related posts, navigation and comments. |
| Feature story | `post-feature.hbs` | Immersive full-bleed hero for major stories. |

Post display options (date, author, last-updated date, tags, share buttons, author bio, post navigation, related posts and comments) are controlled in the **Post page** settings group and in each post's view settings.

Estimated reading time is calculated from the rendered article text. The copy-link button copies an absolute URL and briefly confirms the action.

### Tag and author templates

`tag.hbs` and `author.hbs` use large archive heroes; `tag-compact.hbs` and `author-compact.hbs` use a restrained header. Both render posts in the archive grid and support optional featured/avatar images, descriptions and pagination.

## 6. Board page and governance

See `docs/board-page-setup.md` for the full workflow. In short:

1. Create a page, choose the **Board & people** template and set its URL to `/about/board/`.
2. Add one child page per confirmed board member.
3. Add a featured image for a photo card; otherwise the card shows initials from the child page title.
4. Enter a real constitution URL in **About & governance → Constitution file URL**. The button is hidden while the field is empty.

Never create placeholder board members just to fill the grid. The empty state is intentional.

## 7. Search, feeds, embeds and custom code

- **Search** — the theme supports Publii's custom search plugin output. Without it, the header search button opens a basic form pointing at the search page.
- **Feeds** — RSS and JSON feed links are emitted through Publii's `feedLink` helper when feeds are enabled.
- **Embeds** — Publii's GDPR/embed consent output is preserved in article content.
- **Sharing** — if the social sharing plugin is active, its custom output is used; otherwise the theme renders Facebook, LinkedIn, email and copy-link buttons according to theme settings.
- **Comments** — set `displayComments` and provide a comments plugin; the theme renders `@commentsCustomCode` inside a styled section.
- **Custom code** — head, body and footer custom code hooks are emitted. `customCss` appends an override stylesheet and `footerCustomText` adds footer fine print.

## 8. Responsive images

`config.json` defines responsive groups:

- `featuredImages` — `hero`, `card` and `feed` groups for posts and pages.
- `tagImages` — a single srcset string for tag heroes and tag cards.
- `authorImages` — a single srcset string for author heroes.
- `optionImages` — `hero`, `split`, `card` and `badge` groups for uploaded homepage images.
- `contentImages` — article body images.

Do not swap tag and featured-image helper calls: tag images use the ungrouped srcset, while post/page featured images use the grouped object.

Homepage images chosen in **Theme settings** are rendered with `responsiveImageAttributes`, so the `srcset` points at `media/website/responsive/<name>-<size>.jpg`. Publii writes those copies when the image is uploaded through the app. A file copied straight into `input/media/website/` has no copies, and the hero appears broken in the preview until they exist — re-upload it through Theme settings, or run **Tools → Regenerate thumbnails** in Publii.

## 9. Troubleshooting

| Symptom | Check |
| --- | --- |
| Dark mode flashes light on load | Confirm the inline theme script in `partials/head.hbs` is before the stylesheet and that the theme JavaScript is published. |
| Theme switch does not persist | Check browser local storage is available; private browsing may block it. |
| Constitution button missing | `About & governance → Constitution file URL` is still empty. |
| Board cards show initials | The child page has no featured image; this is the intended fallback. |
| Search page is empty | Install/configure Publii's search plugin, or use the header fallback form. |
| Images use original files | Enable responsive images in Publii/theme settings and re-render the site. |
| Homepage hero image is broken in preview | The `srcset` names `media/website/responsive/<name>-<size>.jpg`. Upload the image through Theme settings, or run Publii's **Tools → Regenerate thumbnails**; copying a file into `input/media/website/` by hand does not create the copies. |
| Fonts do not load | Publish dynamic assets or re-render; font files live under `assets/dynamic/fonts/`. |
| Menu looks wrong on mobile | Keep the main menu within the configured level limit; submenu toggles are generated automatically. |

## 10. Validation commands used

The following checks were run against the final source:

- Publii 0.48.3 `theme-config.js` validator → `true`.
- `node --check` on all theme JavaScript files.
- Handlebars `precompile` on all 29 `.hbs` files.
- Translation-key, config-reference and helper/context audits.
- Forbidden-word and stock-raster scans.
- Browser checks at 1440, 1200, 912, 768, 640, 390, 360 and 320 px.

## 11. Security notes

The theme deliberately keeps all sanitisation with the Publii app and adds a small number of theme-side guards. What an operator needs to know:

- **Author profiles carry HTML authority.** The author *biography* is rendered as HTML (it is written in a rich-text editor) and the author *website* field becomes a clickable link on the author page. In Publii 0.48.3 there is no separate author-login role, so keep author profiles in the hands of trusted operators.
- **URL allowlist helper.** All link fields rendered from theme settings (social profiles, CTA/hero links, constitution file, author website) pass through a `siteUrl` helper, which itself applies a `safeUrl` allowlist: only `http`, `https`, `mailto`, `tel`, `ftp` and `ftps` schemes are accepted, plus relative paths and anchors. A `javascript:` or other executable-scheme value collapses to a harmless `#` anchor.
- **Root-relative link settings resolve against the site base path.** Publii's desktop preview serves each site under a sub-path (for example `/adelaide-hills-foundation/`), while a published site sits at the domain root. The `siteUrl` helper joins a setting such as `/about/` onto the base path reported by Publii, so the same setting works in preview and in production. It also preserves Publii's relative-URL token when **Relative URLs** is enabled, and adds `index.html` to directory links when that URL style is selected. External URLs, `mailto:`/`tel:` links and anchors pass through unchanged.
- **Page width / reading width settings are pattern-checked.** Only plain CSS lengths (`90rem`, `1200px`, `50%`, …) are accepted; anything else silently falls back to the shipped defaults so the stylesheet can never be corrupted by a typo or injected rule.
- **Custom CSS and the footer fine-print field render verbatim** (they are stylesheet/HTML by design) — treat them as you would Publii's own site-level custom-code fields.
- **Copy-link** only ever places an `http(s)` URL on the clipboard; any other value falls back to the current page address.
- **No security headers are emitted by the theme** (CSP, HSTS and friends are hosting-layer configuration). If your host does not set them, add them there.
