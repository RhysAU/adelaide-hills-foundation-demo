# Domain, GitHub and Cloudflare Pages notes

This page supports [`README.md`](README.md) and [`agent.md`](agent.md). It explains how to put the rendered Adelaide Hills Foundation site online with **GitHub** and **Cloudflare Pages**, and how to connect an Australian (`.au`) domain.

> **Status: untested guidance.** The Publii-to-GitHub deployment used by the public demo has been tested end to end with Publii 0.48.3 and a fine-grained GitHub token. The Cloudflare Pages connection, custom-domain setup and `.au` registrar steps below have **not** been tested by this project. Cloudflare and registrar dashboards change; use these notes as a checklist and verify each step. The Cloudflare and auDA details were checked against their public documentation in December 2026.
>
> **None of this is legal, tax or financial advice.** For `.au` eligibility and namespace rules, confirm with the registrar and auDA.

## How the pieces fit together

```text
Your computer
  └── Publii (desktop app)
        └── Adelaide Hills Foundation site
              └── output/  rendered HTML, CSS, images and scripts

GitHub
  └── site repository (private or public)
        └── gh-pages branch   rendered files uploaded by Publii

Cloudflare Pages
  └── project connected to the GitHub repository's gh-pages branch
        └── https://<project>.pages.dev
              └── https://your-domain.au   (optional custom domain)
```

- **Publii renders the site locally.** It does not need a server-side CMS or database on the host.
- **Publii publishes the rendered files to GitHub** using its **GitHub Pages** deployment method. Despite the name, this method simply uploads files to a branch through GitHub's API; GitHub Pages does not have to serve the site.
- **Cloudflare Pages serves the branch** as a static website. It can deploy from a public or private GitHub repository on its free plan.
- **The real site must use its own repository.** Do not publish real Foundation content to `RhysAU/adelaide-hills-foundation-demo`; that repository is the public demo.

## 1. Create the site repository and `gh-pages` branch

**You do this in GitHub**, or an agent with the GitHub CLI (`gh`) can do it with your permission. Never give an agent your GitHub password.

1. Sign in to GitHub.
2. Choose **New repository**.
3. Choose the Foundation's account or organisation as the owner. A shared organisation or account is better than one volunteer's personal account, so the site is not tied to one person.
4. Suggested name: `adelaide-hills-foundation-site`.
5. Choose **Private** if you want to keep the source repository private. Cloudflare Pages can deploy from a private repository on the free plan. GitHub Pages cannot serve a private repository on a free plan, which is why this guide uses Cloudflare Pages.
6. Create the repository with a README.
7. Create a branch called `gh-pages` from `main`. Publii's connection test checks that the branch already exists, so create it before configuring Publii.

If you use `gh` with the user's approval, check first and then create what is missing:

```bash
gh repo view "$OWNER/$REPO" --json nameWithOwner,visibility,defaultBranchRef
```

Do not reuse the `gh` CLI token for Publii. Publii needs its own fine-grained token with access only to the site repository (see [`README.md`](README.md)).

## 2. Publish the first rendered site from Publii

Complete the Publii setup and the GitHub deployment settings in [`README.md`](README.md) first, then click **Sync your website** in Publii.

Before connecting Cloudflare Pages, check that:

- the `gh-pages` branch contains `index.html` at its root;
- the branch contains `assets/`, `media/`, `about/`, `contact/` and the other rendered folders;
- the files were uploaded by Publii, not copied by hand into `output/`.

If you connect Cloudflare Pages before the first Publii publish, the branch may be empty and the first deployment can fail or show a 404. Either publish first, or add a temporary `index.html` to `gh-pages` and let Publii replace it.

## 3. Connect Cloudflare Pages to GitHub

**You do this in the Cloudflare dashboard.** An agent can give you the exact fields and check the result, but it should not create accounts or handle your password.

1. Create a free Cloudflare account at <https://dash.cloudflare.com/sign-up> if you do not have one. Turn on two-factor authentication.
2. In the dashboard, go to **Workers & Pages**.
3. Choose **Create application** (or **Create**), then find the link to continue to **Cloudflare Pages**.
4. Choose **Import an existing Git repository** (sometimes shown as **Connect to Git**).
5. Choose **GitHub** and authorise Cloudflare. For a private repository, make sure the repository is included in the GitHub app's repository access list.
6. Select the site repository and choose **Begin setup**.
7. Set the build options:

| Setting | Value | Why |
| --- | --- | --- |
| **Project name** | `adelaide-hills-foundation` (or similar) | Used for the `*.pages.dev` address |
| **Production branch** | `gh-pages` | The branch Publii publishes to |
| **Framework preset** | `None` / leave blank | No framework build is needed |
| **Build command** | Leave blank, or `exit 0` | Publii has already rendered the HTML |
| **Build output directory** | `/` | The rendered files are at the repository root |
| **Root directory** | Leave blank/default | The site is not in a subfolder |

8. Choose **Save and Deploy**.
9. Wait for the first deployment to finish. Open the `https://<project>.pages.dev` address and confirm the homepage loads and links work.

After that, every commit Publii pushes to `gh-pages` should trigger a new Cloudflare Pages deployment automatically.

### Notes and pitfalls

- **Cloudflare Pages versus Workers Builds.** Cloudflare's current documentation recommends **Workers Builds** for new Git-connected applications, but Cloudflare Pages is still available for static sites. In the dashboard, look for the link to continue to Pages. If the Pages Git flow is not shown, stop and check the current Cloudflare documentation or ask for technical help; do not silently switch to a different product and assume the settings are the same.
- **Do not choose Direct Upload.** Cloudflare Pages cannot switch a Git-integrated project to Direct Upload later. Use the Git integration.
- **Free-plan limits are ample.** Cloudflare Pages allows up to 20,000 files on the free plan and 25 MiB per file. The demo is about 69 files and 7.7 MB.
- **`CNAME` file.** Publii's GitHub Pages deployment may write a `CNAME` file when the site URL is not `github.io`. On Cloudflare Pages it is harmless. Do not hand-edit files in `output/`; Publii regenerates them on the next sync.
- **Other branches become previews.** Any branch other than `gh-pages` is treated as a preview deployment by Cloudflare Pages. That is fine for a small site; keep secrets out of the repository.
- **If the site shows a 404**, check that the production branch is `gh-pages`, the build output directory is `/`, the branch has `index.html` at its root, and the latest deployment log succeeded.

## 4. Buy an Australian (`.au`) domain

**You do this.** An agent can help compare options and check DNS, but it must not buy a domain or change nameservers without explicit permission.

### Where to buy

`.au` domain names must be bought through an **auDA-accredited registrar** or an auDA reseller. Cloudflare Registrar does **not** currently sell `.au`, `.com.au` or `.org.au` domains; its supported TLD list does not include them.

Examples of providers in the Australian market include VentraIP, GoDaddy, Synergy Wholesale and Webcentral/Melbourne IT. This is not a recommendation. Check the current auDA provider list and compare:

- registration and **renewal** prices (a cheap first year can have an expensive renewal);
- whether the provider supports the namespace you need;
- support options and Australian business hours;
- whether auto-renew, registrar lock and two-factor authentication are available;
- whether email hosting or DNS hosting is bundled, and whether you actually want it.

auDA links:

- [Find a .au domain name provider](https://www.auda.org.au/au-domain-names/get-a-domain-name/)
- [List of auDA-accredited registrars](https://www.auda.org.au/registrar-resources/list-of-au-accredited-registrars/)
- [The different .au domain names](https://www.auda.org.au/au-domain-names/the-different-au-domain-names/)

### Australian presence and namespace rules

All `.au` namespaces require the registrant to meet auDA's **Australian Presence** requirement. Common ways to meet it include holding a valid ABN or ACN, or being an Australian citizen or permanent resident. The registrar validates the evidence when a name is created, renewed or transferred. A Foundation will usually rely on its ABN or ACN, but check the Foundation's actual registration details and let the registrar confirm.

Namespaces also have different purposes:

| Namespace | General purpose | Check before choosing |
| --- | --- | --- |
| `.au` direct (for example `adelaidehillsfoundation.au`) | Short Australian domain for a wide range of uses | Australian presence; check availability and any priority/conflict rules |
| `.com.au` | Australian businesses and commercial use | Australian presence and the connection between the name and the registrant's business/activities |
| `.org.au` | Australian not-for-profit organisations | Australian presence and not-for-profit eligibility rules |
| `.asn.au` | Australian associations and community groups | Australian presence and association/community-group eligibility rules |

See auDA's [Australian Presence requirement](https://auda.org.au/au-domain-names/learn-about-au-domain-names/benefits-of-au-domain-names/australian-presence-requirement) and the [.au Licensing Rules](https://www.auda.org.au/au-domain-names/au-rules-and-policies/au-domain-administration-rules-licensing-2). If you are unsure which namespace fits the Foundation, ask the registrar or auDA before paying.

### Before you change DNS

If the domain already has email or another website:

1. Export or screenshot **all** existing DNS records from the current DNS provider.
2. Make a list of the records that must keep working: `MX`, `SPF`/`TXT`, `DKIM`, `DMARC`, any verification `TXT` records, and any other `A`, `AAAA` or `CNAME` records.
3. Do not change nameservers until you are ready to recreate those records in Cloudflare. Moving DNS without recreating email records can stop email delivery.

## 5. Put the domain on Cloudflare and connect it to Pages

**You do this**, with the agent giving instructions and checking DNS.

1. In the Cloudflare dashboard, choose **Add a site** (or **Add domain**).
2. Enter the domain, for example `adelaidehillsfoundation.au`.
3. Select the **Free** plan.
4. Review the DNS records Cloudflare scans from the current DNS provider. Keep the records you need, especially email records. If the scan missed records, add them from your exported list.
5. Cloudflare shows two nameservers, usually names like `*.ns.cloudflare.com`.
6. At the **domain registrar**, find the domain's nameserver settings and replace the existing nameservers with the two Cloudflare nameservers. Do not change the registrar or transfer the domain.
7. Wait until Cloudflare shows the zone as **Active**. This can take a few minutes or longer while DNS propagates.
8. In Cloudflare, go to **Workers & Pages → your Pages project → Custom domains**.
9. Choose **Set up a custom domain** and enter the domain, for example `adelaidehillsfoundation.au`.
10. For an **apex domain** (the domain without `www`), the domain must be a zone in the same Cloudflare account. Cloudflare should create the required DNS record automatically after you confirm. If you also want `www.adelaidehillsfoundation.au`, add it as a second custom domain.
11. Choose one canonical address, for example the apex `https://adelaidehillsfoundation.au`. If you added both, create a Cloudflare **Redirect Rule** (or Bulk Redirect) so the other address redirects to the canonical one. Do not leave both serving the same site if you want one canonical address.
12. Check that the custom domain status in Cloudflare Pages becomes active and that `https://your-domain.au` loads with a valid certificate. Cloudflare issues the certificate automatically.

### CAA records

If the domain has `CAA` records that restrict which certificate authorities may issue certificates, Cloudflare may not be able to issue a certificate for the Pages custom domain. Either remove the restrictive `CAA` records or allow Cloudflare's certificate authorities. Check Cloudflare's current [custom domains documentation](https://developers.cloudflare.com/pages/configuration/custom-domains/) for the exact records before changing them.

### Verify

From a terminal:

```bash
dig NS your-domain.au +short
dig your-domain.au
curl -I https://your-domain.au
curl -I https://www.your-domain.au
```

- `dig NS` should return the Cloudflare nameservers shown in the dashboard.
- `dig` should return the Pages target or Cloudflare address.
- `curl -I` should return `HTTP/2 200` (or a redirect to your canonical address) and not a certificate error.
- DNS can take time to propagate. If it is not ready, wait and check again rather than repeatedly changing records.

## 6. Tell Publii the final website address

Once the custom domain works, update Publii's **Website URL** so canonical links, feeds, sitemap and metadata use the live address.

1. Open Publii and select the site.
2. Open **Server** settings.
3. Set **Website URL** to your canonical address with `https://`, for example `https://adelaidehillsfoundation.au` (or `https://www.adelaidehillsfoundation.au` if that is your canonical choice).
4. Save the settings. On Linux without a desktop keyring, Publii may show a keyring error when saving Server settings; see the troubleshooting notes in [`README.md`](README.md). Do not paste the token into an agent chat.
5. Click **Sync your website** to render and upload again.
6. Check the live site: links, sitemap, RSS/JSON feeds and page metadata should use the custom domain, not `*.pages.dev`, `github.io` or `localhost`.

Changing the Website URL is a deployment setting. An agent must not edit `site.config.json` or Publii's server settings directly; ask the user to make the change in Publii.

## 7. Go-live checks

- [ ] GitHub `gh-pages` branch contains the rendered site and a recent Publii commit.
- [ ] Cloudflare Pages production deployment uses `gh-pages` and succeeded.
- [ ] `https://<project>.pages.dev` loads.
- [ ] The custom domain is active in Cloudflare Pages and loads over HTTPS.
- [ ] The non-canonical host redirects to the canonical host.
- [ ] Existing email still works (send and receive a test message).
- [ ] Publii's Website URL is the canonical `https://` address and a fresh sync has run.
- [ ] Canonical links, sitemap and feeds use the custom domain.
- [ ] The development repository is still private.
- [ ] The site repository contains no tokens, passwords or private Foundation documents.
- [ ] Placeholder pages and sample stories have been replaced or removed, and the Foundation has approved the content.

## 8. Troubleshooting

| Symptom | What to check |
| --- | --- |
| Cloudflare Pages first deploy fails or shows no `index.html` | `gh-pages` must contain `index.html` at its root. Publish from Publii first, or add a temporary placeholder and let Publii replace it. |
| `*.pages.dev` returns 404 | Production branch is `gh-pages`, build output directory is `/`, build command is blank or `exit 0`, and the latest deployment log succeeded. |
| Cloudflare cannot see the repository | Reconnect GitHub and grant the Cloudflare GitHub app access to the repository, especially for a private repository. |
| Custom domain stays pending | The domain must be an active Cloudflare zone, nameservers must match the two shown by Cloudflare, and the custom domain must be added in the Pages project. |
| HTTPS certificate fails | Check `CAA` records, wait for DNS propagation, and confirm the custom domain status in Cloudflare Pages. |
| Email stops after moving DNS | Recreate the exported `MX`, `SPF`, `DKIM` and `DMARC` records in Cloudflare. Compare against the export. |
| Site links still point to `*.pages.dev` or `github.io` | Update Publii's **Website URL**, save, and sync again. Check that Cloudflare deployed the new `gh-pages` commit. |
| `.au` registration rejected | The registrar could not validate Australian presence or namespace eligibility. Check the ABN/ACN or other evidence and ask the registrar which namespace fits. |
| Cloudflare Registrar does not offer `.au` | Cloudflare does not currently support `.au` registration. Buy from an auDA-accredited registrar or reseller and use Cloudflare for DNS and Pages. |

## 9. Maintenance

- **Renew the domain** before it expires. Keep the registrar account secure with two-factor authentication and a monitored contact email.
- **Keep DNS records documented.** If you add email or verification records later, note why they exist.
- **Check Cloudflare Pages after each publish** if the site is live. Cloudflare shows the deployment status and commit.
- **Rotate the GitHub token** before it expires and update it in Publii's Server settings.
- **Back up the Publii site folder.** GitHub holds only the rendered output, not the Publii database, drafts or media library.
- **Test Cloudflare changes on the `*.pages.dev` address** before pointing a live domain at them.

## Further reading

- [Cloudflare Pages: Git integration](https://developers.cloudflare.com/pages/get-started/git-integration/)
- [Cloudflare Pages: Build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/)
- [Cloudflare Pages: Custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/)
- [Cloudflare Pages: Limits](https://developers.cloudflare.com/pages/platform/limits/)
- [Cloudflare Registrar: TLD policies](https://www.cloudflare.com/tld-policies/)
- [auDA: Australian Presence requirement](https://auda.org.au/au-domain-names/learn-about-au-domain-names/benefits-of-au-domain-names/australian-presence-requirement)
- [auDA: The different .au domain names](https://www.auda.org.au/au-domain-names/the-different-au-domain-names/)
- [auDA: List of accredited registrars](https://www.auda.org.au/registrar-resources/list-of-au-accredited-registrars/)
