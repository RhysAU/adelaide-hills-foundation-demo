# Board page setup

The **Board & people** page template builds a card grid from ordinary Publii child pages. It does not contain hard-coded board members.

## 1. Create the board page

1. In Publii, create a page titled `Board & people`.
2. Set its URL to `/about/board/` (or your chosen permalink).
3. In **Page settings → Template**, choose **Board & people**.
4. Add a short introduction. The default is `Board member profiles will appear here as they are confirmed.` Replace it only with confirmed wording.
5. Publish/render the page.

## 2. Add confirmed board members

For each confirmed member:

1. Create a **child page** of the board page.
2. Give it the member's confirmed name as the title. This is used as the card name and, if no photo is supplied, as the initials source.
3. Add a short, approved biography in the excerpt or body. The card uses the excerpt.
4. Optionally set a featured image:
   - portrait or square images work best;
   - the card crops with `object-fit: cover`;
   - provide meaningful alt text in Publii's image settings.
5. Set the child page to published and re-render.

**Initials fallback:** if a child page has no featured image, the card shows up to two initials derived from the page title (for example, `Ada Lovelace` → `AL`). This keeps the grid tidy without placeholder photos.

Do not create placeholder members to make the grid look full. If there are no child pages, the template shows a short empty-state message.

## 3. Add the constitution

1. Upload the confirmed constitution document via Publii's media manager.
2. Copy the resulting file URL.
3. In **Theme settings → About & governance**, paste it into **Constitution file URL**.
4. Optionally edit **Constitution button label** and **Constitution note**.
5. Save and re-render.

The button is hidden while the URL is empty. Do not link a draft file or a document whose status has not been confirmed.

## 4. Governance and contact panels

The same page includes two supporting panels:

- **Governance heading** and **Constitution note** use theme settings.
- **Contact card heading/text** uses theme settings; the email address comes from **Header & footer → Contact email**.

Keep these short and factual. Avoid claims about legal status, DGR endorsement, history or program outcomes unless the Foundation has approved the wording.

## 5. Check the result

Preview the board page at:

- 1440 px — four cards per row;
- 912 px — three cards per row;
- 768–480 px — two cards per row;
- below 480 px — one card per row for readable names and excerpts.

Confirm that:

- each card links to the correct child page;
- photos are cropped sensibly and alt text is present;
- initials are correct where no photo exists;
- the constitution button appears only with a real URL;
- the email address wraps on narrow screens;
- the Acknowledgement of Country appears in the footer.
