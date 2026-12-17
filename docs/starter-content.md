# Starter content

These suggestions are **editable scaffolding**, not confirmed Foundation facts. Replace every line with language the Foundation has approved. Do not add named board members, statistics, DGR status, program outcomes, grant amounts, dates or history unless they are verified.

## Suggested site structure

```text
Home (Publii homepage — no page needed)
├── About                         /about/
│   ├── Board & people            /about/board/          [Board & people template]
│   │   ├── Board member profile  /about/board/<slug>/   [child page per confirmed member]
│   │   └── ...
│   └── Constitution              /about/constitution/   [link to the real document]
├── Contact                       /contact/
├── Stories                       /stories/              [Publii posts page]
└── (Optional) Governance         /about/governance/     [Full width template]
```

Use the **Full width** page template for long, text-led pages such as governance or annual reports. Use the **Board & people** template only on the main board page; individual profiles are ordinary child pages.

## Homepage fields

These are set in **Homepage** theme settings, not in a page:

- Badge: `A foundation for the Adelaide Hills`
- Two-line headline: `Rooted here.` / `Growing together.`
- Introduction: `A community foundation supporting the people and places of the Adelaide Hills.`
- Primary button: `Read our purpose` → `/about/`
- Secondary button: `Get involved` → `/contact/`
- Principles: `Local by nature`, `Here for the long term`, `Open and accountable`
- Floating badge: `For the Hills` / `Community-led. Independent. Here for the long term.`

If the Foundation has not confirmed a tagline or badge message, simplify these to `For the Adelaide Hills` and `Community foundation`.

## About page

**Title:** About us

**Introduction:**

> Adelaide Hills Foundation is a community foundation for the Adelaide Hills. We are here to listen, to work alongside local people and organisations, and to help good ideas grow.

**Sections to add only when confirmed:**

- Our purpose — use the mission text already in theme settings.
- How we work — describe decision-making and community involvement in approved language.
- Governance — link to the board page and constitution.

## Board page

**Title:** Board & people

**Introduction:** `Board member profiles will appear here as they are confirmed.`

Do not add invented names or photos. See `docs/board-page-setup.md`.

## Contact page

**Title:** Get in touch

**Body:**

> For general enquiries, partnership ideas or a conversation about the foundation, email us at [adelaidehillsfoundation@gmail.com](mailto:adelaidehillsfoundation@gmail.com).

Add a phone number, address or form only when the Foundation supplies one.

## Stories

Use Publii posts for news and updates. Suggested starter posts:

- `A new chapter for the Adelaide Hills`
- `Caring for the places that hold us`
- `Small grants, lasting local impact`
- `Listening across the Hills`

Keep each post short and factual. Use tags for topics such as Community, Environment, Grantmaking, People, Place and Events — but only publish tags that reflect real content. The tag count in the topics index updates automatically.

### Demo posts installed in the local Publii site

The local Publii site (`~/Documents/Publii/sites/adelaide-hills-foundation`) has these four titles as published placeholder posts, all tagged `Sample content`:

| Slug | URL |
| --- | --- |
| `a-new-chapter-for-the-adelaide-hills` | `/stories/a-new-chapter-for-the-adelaide-hills/` |
| `caring-for-the-places-that-hold-us` | `/stories/caring-for-the-places-that-hold-us/` |
| `small-grants-lasting-local-impact` | `/stories/small-grants-lasting-local-impact/` |
| `listening-across-the-hills` | `/stories/listening-across-the-hills/` |

Each post opens with a visible "Sample story" note and uses generic, non-factual copy; none of it asserts Foundation programs, people, dates, amounts or history. Featured images are generated from the abstract SVGs in `Website/Preview Assets/`. The posts prefix is set to `stories`, so the archive page is `/stories/`.

Replace the copy with confirmed updates, or delete the posts before the site goes live. They exist to demonstrate post cards, the article layout, tags, author pages and pagination.

## Constitution

Upload the confirmed constitution document through Publii's media manager, then copy its URL into **About & governance → Constitution file URL**. The board page button appears only when that field has a value. Do not link to an unconfirmed or draft document.

## Acknowledgement of Country

Keep the default acknowledgement unless the Foundation provides an approved alternative. It is shown in the footer on every page:

> The Adelaide Hills Foundation acknowledges the Peramangk and Kaurna peoples as the Traditional Custodians of the lands on which we live and work. We pay our respects to Elders past and present, and recognise their continuing connection to Country.

## Before publishing

- Replace `footerAbout`, `contactEmail`, `legalText` and `copyrightName` with confirmed details.
- Remove or complete empty social links.
- Confirm every menu label and URL.
- Confirm that featured images have useful alt text.
- Preview at desktop and mobile widths.
- Re-render the site after changing theme settings.
