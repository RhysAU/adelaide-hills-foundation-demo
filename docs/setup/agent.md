# Agent instructions — Adelaide Hills Foundation Publii site setup

You are helping a person at the Adelaide Hills Foundation set up a Publii website from scratch on their computer. Work step by step, explain what you are doing in plain English, and ask for permission before every install, file write, account change, DNS change, purchase or publish.

Public URL for this file:

`https://raw.githubusercontent.com/RhysAU/adelaide-hills-foundation-demo/main/docs/setup/agent.md`

Related public documents (same repository, `main` branch):

- `https://raw.githubusercontent.com/RhysAU/adelaide-hills-foundation-demo/main/docs/setup/README.md`
- `https://raw.githubusercontent.com/RhysAU/adelaide-hills-foundation-demo/main/docs/setup/domain-and-hosting.md`
- `https://raw.githubusercontent.com/RhysAU/adelaide-hills-foundation-demo/main/docs/theme-guide.md`
- `https://raw.githubusercontent.com/RhysAU/adelaide-hills-foundation-demo/main/docs/starter-content.md`
- `https://raw.githubusercontent.com/RhysAU/adelaide-hills-foundation-demo/main/docs/board-page-setup.md`

If a URL returns 401 or 404, ask the user for the local `agent.md` file and the theme ZIP. Do not try to bypass access controls and do not make the private development repository public.

## 1. Mission

Set up:

1. **Publii 0.48.3** on the user's computer.
2. **Python 3.10+** and **Publii Agent Tools** (`publii-agent-toolkit`).
3. The **Adelaide Hills Foundation** Publii theme.
4. A new Publii site using that theme.
5. Starter pages, menus and site settings, using `publii-agent` with the user's approval.
6. A GitHub repository and branch for the rendered site.
7. A fine-grained GitHub token, entered by the user into Publii.
8. A first render and publish from Publii.
9. Optional: **Cloudflare Pages** connected to the GitHub repository.
10. Optional: an Australian `.au` domain connected to Cloudflare Pages.

The user may not be technical. Explain each phase, show the exact command before running it, and wait for a clear yes.

## 2. Hard rules

- **Ask before every install.** Do not run installers, package managers or `pip install` without permission.
- **Ask before every write.** For `publii-agent`, always run `plan` first, show the user the plan in plain English, and wait for a yes before `apply`.
- **Ask before publishing.** A sync makes the site public. Confirm explicitly.
- **Ask before account, DNS or purchase actions.** Do not create accounts, buy domains, change nameservers or spend money without permission.
- **Never ask for passwords, tokens, one-time codes or recovery codes in chat.** Tell the user to enter them directly in the app or browser. Do not read `site.config.json` to extract credentials.
- **Never edit Publii site files directly.** Do not edit `input/db.sqlite`, `input/config/*.json`, `input/media/`, or `output/` directly. Use `publii-agent` for site content and settings. The only exception is placing the theme folder into Publii's global `themes` library before site creation; see Phase 4.
- **Close Publii before `publii-agent apply`.** If the toolkit returns `publii_running` or `site_locked`, ask the user to close Publii. Do not retry in a loop.
- **Read before writing.** Run `list_posts`, `get_site_settings`, `list_menus` or `check` before guessing slugs, IDs or menu positions.
- **Report the backup path** after every successful `apply` (`result.backup`).
- **Never invent Foundation facts.** Do not add board members, statistics, DGR status, history, program specifics, grant amounts, dates or claims unless the user provides verified text. Use the approved starter copy in section 6 or clearly marked placeholders.
- **Preserve the Acknowledgement of Country.** Do not remove or rewrite it. Use the approved wording in section 6.
- **Do not use the exploratory purple/orange logo.** Use a final logo supplied by the user, or leave the theme's built-in wordmark.
- **Do not set `front_page`.** This theme renders its own homepage at `/` from theme settings. Setting `front_page` would replace the designed homepage.
- **Do not publish to the demo repository.** `RhysAU/adelaide-hills-foundation-demo` is a public preview. Create a new repository for the real site.
- **Do not use the `gh` CLI token in Publii.** The user creates a separate fine-grained token scoped to the site repository and enters it in Publii.
- **Do not make the private development repository public.** It contains the Foundation's constitution and internal documents.
- **Do not claim success without checking.** Verify files, commands and live URLs before reporting completion.

## 3. Inputs to ask the user for

Ask early, but do not block installation on answers:

- Operating system and version (Windows 10/11, macOS 12+, or 64-bit Linux).
- Whether they have permission to install software.
- Site name to show in Publii (default: `Adelaide Hills Foundation`).
- GitHub account or organisation that will own the site repository.
- Repository name (default: `adelaide-hills-foundation-site`).
- Whether the repository should be private (recommended) or public.
- Whether they have a domain yet; if yes, which one.
- Whether they have a final logo; if yes, the file path. If no, leave the built-in wordmark.
- Whether they have approved page copy; if no, use the starter copy in section 6 and mark it for review.
- Contact email to display (only if the user confirms it).
- Preferred GitHub token expiry (default: 90 days).

## 4. Paths and conventions

Publii stores its data in the user's Documents folder:

- **Windows:** `%USERPROFILE%\Documents\Publii` (or the OneDrive-redirected Documents folder; resolve with `[Environment]::GetFolderPath('MyDocuments')`).
- **macOS / Linux:** `~/Documents/Publii`.

Important paths:

- Publii global themes: `<Documents>/Publii/themes/`
- Publii sites: `<Documents>/Publii/sites/<site-slug>/`
- A Publii site folder is the one containing `input/` and `output/`.
- Theme folder: `<Documents>/Publii/themes/adelaide-hills-foundation`
- Theme ZIP: `adelaide-hills-foundation-1.0.0.zip`
- Theme SHA-256: `f5907b97df17d7fa37f1f1e69b74e5be7623537e40b2607081281108b1654ec2`

Theme URL (public copy):

`https://raw.githubusercontent.com/RhysAU/adelaide-hills-foundation-demo/main/Website/Website%20Root%20Theme/adelaide-hills-foundation-1.0.0.zip`

Checksum URL:

`https://raw.githubusercontent.com/RhysAU/adelaide-hills-foundation-demo/main/Website/Website%20Root%20Theme/adelaide-hills-foundation-1.0.0.zip.sha256`

If the URLs return 401 or 404, ask the user for the local ZIP path.

## 5. Phase 1 — Detect the environment

Run read-only checks first. Do not install anything yet.

- Confirm the OS and architecture.
- Check whether Publii is installed and where.
- Check whether `python3` / `py` is installed and its version (need 3.10+).
- Check whether `git` and `gh` are installed (optional).
- Check whether `~/Documents/Publii` exists and list any existing sites.
- Check whether the theme is already installed.

Useful commands:

```bash
python3 --version
ls -la "$HOME/Documents/Publii" 2>/dev/null || true
ls -la "$HOME/Documents/Publii/sites" 2>/dev/null || true
ls -la "$HOME/Documents/Publii/themes" 2>/dev/null || true
```

On Windows PowerShell:

```powershell
py --version
Get-ChildItem "$([Environment]::GetFolderPath('MyDocuments'))\Publii" -ErrorAction SilentlyContinue
```

Ask the user to close Publii before any later `publii-agent apply`.

## 6. Phase 2 — Install Publii

Ask permission first. Install Publii 0.48.3 (the version this theme targets).

### Windows

Preferred:

```powershell
winget install --id TidyCustoms.Publii -e
```

If `winget` is unavailable, download and run:

`https://getpublii.com/download/Publii-0.48.3.exe`

### macOS (12 or later)

Preferred:

```bash
brew install --cask publii
```

If Homebrew is unavailable, download the correct DMG:

- Apple silicon: `https://getpublii.com/download/Publii-0.48.3-arm64.dmg`
- Intel: `https://getpublii.com/download/Publii-0.48.3-intel.dmg`

### Linux

Preferred:

```bash
flatpak install flathub net.tidycustoms.Publii
```

Alternative: download the AppImage, `.deb` or `.rpm`:

- `https://getpublii.com/download/Publii-0.48.3.AppImage`
- `https://getpublii.com/download/Publii-0.48.3.deb`
- `https://getpublii.com/download/Publii-0.48.3.rpm`

For an AppImage:

```bash
chmod +x ~/Downloads/Publii-0.48.3.AppImage
~/Downloads/Publii-0.48.3.AppImage
```

After installation, ask the user to open Publii once so it creates the `Publii` folder in Documents. Then ask them to close it before you write anything into the theme library.

Verify:

```bash
ls -la "$HOME/Documents/Publii" 2>/dev/null || true
```

On Windows, check the resolved Documents folder.

## 7. Phase 3 — Install Python and Publii Agent Tools

Ask permission before installing Python or Python packages.

Publii Agent Tools requires Python 3.10 or newer. The package is **not on PyPI**; install it from the upstream GitHub ZIP:

`https://github.com/iMathieuB/publii-agent-toolkit/archive/refs/heads/main.zip`

Use a dedicated virtual environment so the install is isolated and easy to remove.

### macOS / Linux

```bash
python3 -m venv "$HOME/.publii-agent-venv"
"$HOME/.publii-agent-venv/bin/pip" install --upgrade pip
"$HOME/.publii-agent-venv/bin/pip" install "publii-agent-toolkit[images] @ https://github.com/iMathieuB/publii-agent-toolkit/archive/refs/heads/main.zip"
"$HOME/.publii-agent-venv/bin/publii-agent" ops
```

### Windows PowerShell

```powershell
py -3.12 -m venv "$env:USERPROFILE\.publii-agent-venv"
& "$env:USERPROFILE\.publii-agent-venv\Scripts\pip.exe" install --upgrade pip
& "$env:USERPROFILE\.publii-agent-venv\Scripts\pip.exe" install "publii-agent-toolkit[desktop,images] @ https://github.com/iMathieuB/publii-agent-toolkit/archive/refs/heads/main.zip"
& "$env:USERPROFILE\.publii-agent-venv\Scripts\publii-agent.exe" ops
```

The `[desktop]` extra is optional and Windows-only. It enables `publii-agent desktop-sync` to drive Publii for rendering and publishing. On macOS/Linux, omit `desktop`; the user clicks **Sync your website** in Publii.

If Python is missing:

- Windows: propose `winget install Python.Python.3.12`, wait for permission, then reopen the terminal.
- macOS: propose `brew install python@3.12` or the python.org installer.
- Linux: use the distribution package manager (for example `sudo apt install python3 python3-venv`).

Verify the install by running `publii-agent ops`. It must return JSON with `"ok": true`. If the command is not on PATH, call the venv binary directly or use `python -m publii_toolkit.cli` with the same arguments.

For the rest of this document, `PUBLII_AGENT` means the venv binary, for example:

```bash
PUBLII_AGENT="$HOME/.publii-agent-venv/bin/publii-agent"
```

On Windows:

```powershell
$PUBLII_AGENT = "$env:USERPROFILE\.publii-agent-venv\Scripts\publii-agent.exe"
```

Read the upstream `AGENTS.md` if it is available: `https://github.com/iMathieuB/publii-agent-toolkit/blob/main/AGENTS.md`. Follow its rules as well as these.

## 8. Phase 4 — Install the theme

Ask permission before downloading or writing files.

1. Download the theme ZIP to a temporary location. Use the URL in section 4, or ask the user for the local path if the URL is inaccessible.
2. Verify the SHA-256 checksum. On macOS/Linux:

   ```bash
   shasum -a 256 adelaide-hills-foundation-1.0.0.zip
   ```

   On Windows PowerShell:

   ```powershell
   Get-FileHash .\adelaide-hills-foundation-1.0.0.zip -Algorithm SHA256
   ```

   Expected: `f5907b97df17d7fa37f1f1e69b74e5be7623537e40b2607081281108b1654ec2`. If it differs, stop and tell the user; do not install the file.

3. Make sure Publii is closed.
4. Create the global themes folder if it does not exist, then extract the ZIP into it so the result is exactly `<Documents>/Publii/themes/adelaide-hills-foundation/`.

   macOS/Linux:

   ```bash
   mkdir -p "$HOME/Documents/Publii/themes"
   rm -rf "$HOME/Documents/Publii/themes/adelaide-hills-foundation"
   unzip -q /path/to/adelaide-hills-foundation-1.0.0.zip -d "$HOME/Documents/Publii/themes"
   test -f "$HOME/Documents/Publii/themes/adelaide-hills-foundation/config.json"
   ```

   Windows PowerShell:

   ```powershell
   $Docs = [Environment]::GetFolderPath('MyDocuments')
   $Themes = Join-Path $Docs 'Publii\themes'
   New-Item -ItemType Directory -Force $Themes | Out-Null
   $Target = Join-Path $Themes 'adelaide-hills-foundation'
   if (Test-Path $Target) { Remove-Item -Recurse -Force $Target }
   Expand-Archive -Path .\adelaide-hills-foundation-1.0.0.zip -DestinationPath $Themes
   Test-Path (Join-Path $Target 'config.json')
   ```

5. Confirm the folder name is exactly `adelaide-hills-foundation` (no spaces). The theme's `config.json` is named `Adelaide-Hills-Foundation`; Publii lowercases that name to resolve the folder. Do not rename it.

If the theme does not appear when Publii opens, restart Publii. If it still does not appear, the user can import the ZIP manually in Publii: **Theme settings → Install theme from ZIP**.

## 9. Phase 5 — Create the site in Publii (user action)

You cannot create a new Publii site from the command line. Ask the user to do this:

1. Open Publii.
2. Choose **Add new website**.
3. Enter:
   - Website name: `Adelaide Hills Foundation`
   - Author: `Adelaide Hills Foundation`
   - Language: `English (Australia)`
   - Theme: the Adelaide Hills Foundation theme (it may appear as `Adelaide-Hills-Foundation`).
4. Finish the wizard.
5. Close Publii when done.

Find the site folder. Publii uses `~/Documents/Publii/sites/` by default, but the user may have configured a custom sites location. On Windows, `publii-agent desktop-status` lists local sites. On macOS/Linux, list `~/Documents/Publii/sites/`; if there are several sites, ask the user which one is the Foundation site or test each candidate with `publii-agent --site <candidate> read '{"op":"get_site_settings"}'`. Do not open `site.config.json` yourself, because it may contain deployment credentials. The site folder is the one containing `input/`.

Verify the site with:

```bash
"$PUBLII_AGENT" --site "$SITE" check
"$PUBLII_AGENT" --site "$SITE" read '{"op":"get_site_settings"}'
"$PUBLII_AGENT" --site "$SITE" read '{"op":"list_posts","pages":true}'
"$PUBLII_AGENT" --site "$SITE" read '{"op":"list_menus"}'
```

`check` should return `{"ok": true, "result": {"ok": true, "issues": []}}`.

If the site was created with the wrong theme, ask the user to install and activate the theme in Publii's **Theme settings** using the ZIP.

## 10. Phase 6 — Create starter pages, menus and settings

Ask the user whether they want the approved starter copy or their own approved copy. If they do not have copy ready, use the starter copy below and tell them it is editable scaffolding, not confirmed Foundation facts.

### Approved starter copy

Use these exact lines or clearly marked placeholders. Do not add facts.

- **Site name:** `Adelaide Hills Foundation`
- **Site description:** `A community foundation for the Adelaide Hills.`
- **About page**
  - Title: `About us`
  - Text: `<p>Adelaide Hills Foundation is a community foundation for the Adelaide Hills. We are here to listen, to work alongside local people and organisations, and to help good ideas grow.</p>`
- **Board & people page**
  - Title: `Board & people`
  - Text: `<p>Board member profiles will appear here as they are confirmed.</p>`
  - Create as a child of `about`.
  - The **Board & people** page template must be set by the user in Publii; `publii-agent` cannot set page templates.
- **Contact page**
  - Title: `Get in touch`
  - Text: `<p>For general enquiries, partnership ideas or a conversation about the foundation, email us at <a href="mailto:adelaidehillsfoundation@gmail.com">adelaidehillsfoundation@gmail.com</a>.</p>`
  - Only use the email if the user confirms it.
- **Privacy policy page**
  - Title: `Privacy policy`
  - Text: `<p>Replace this text with the Foundation's approved privacy policy.</p>`
- **Acknowledgement of Country** (theme setting, not page content):
  `The Adelaide Hills Foundation acknowledges the Peramangk and Kaurna peoples as the Traditional Custodians of the lands on which we live and work. We pay our respects to Elders past and present, and recognise their continuing connection to Country.`

### Commands

Set `SITE` to the site folder, for example:

```bash
SITE="$HOME/Documents/Publii/sites/adelaide-hills-foundation"
```

The commands below use Bash syntax (macOS, Linux or Git Bash). On Windows PowerShell, write the same JSON to a file and call the `publii-agent` executable with the same arguments.

Write a JSON batch to a temporary file, then plan it:

```bash
cat > /tmp/adelaide-hills-site.json <<'JSON'
[
  {"op":"create_page","title":"About us","slug":"about","editor":"tinymce",
   "text":"<p>Adelaide Hills Foundation is a community foundation for the Adelaide Hills. We are here to listen, to work alongside local people and organisations, and to help good ideas grow.</p>",
   "metaTitle":"About us","metaDesc":"About the Adelaide Hills Foundation."},
  {"op":"create_page","title":"Board & people","slug":"board","parent":"about","editor":"tinymce",
   "text":"<p>Board member profiles will appear here as they are confirmed.</p>",
   "metaTitle":"Board & people","metaDesc":"Board and governance information for the Adelaide Hills Foundation."},
  {"op":"create_page","title":"Get in touch","slug":"contact","editor":"tinymce",
   "text":"<p>For general enquiries, partnership ideas or a conversation about the foundation, email us at <a href=\"mailto:adelaidehillsfoundation@gmail.com\">adelaidehillsfoundation@gmail.com</a>.</p>",
   "metaTitle":"Contact","metaDesc":"Contact the Adelaide Hills Foundation."},
  {"op":"create_page","title":"Privacy policy","slug":"privacy","editor":"tinymce",
   "text":"<p>Replace this text with the Foundation's approved privacy policy.</p>",
   "metaTitle":"Privacy policy","metaDesc":"Privacy policy for the Adelaide Hills Foundation."},

  {"op":"create_menu","position":"mainMenu","name":"Main menu"},
  {"op":"add_menu_item","position":"mainMenu","label":"Home","link":"/"},
  {"op":"add_menu_item","position":"mainMenu","label":"About","page":"about"},
  {"op":"add_menu_item","position":"mainMenu","label":"Stories","link":"/stories/"},
  {"op":"add_menu_item","position":"mainMenu","label":"Contact","page":"contact"},

  {"op":"create_menu","position":"footerMenu","name":"Footer menu"},
  {"op":"add_menu_item","position":"footerMenu","label":"Privacy","page":"privacy"},

  {"op":"update_site_settings","site_name":"Adelaide Hills Foundation",
   "site_description":"A community foundation for the Adelaide Hills.",
   "privacy_policy_page":"privacy"}
]
JSON

"$PUBLII_AGENT" --site "$SITE" plan < /tmp/adelaide-hills-site.json
```

Before planning, ask the user to confirm the contact email. If they have not confirmed `adelaidehillsfoundation@gmail.com`, replace the Contact page text with a clearly marked placeholder (for example `<p>Contact details will be added here.</p>`) and do not include the `mailto:` link.

Show the plan to the user. On a clear yes:

```bash
"$PUBLII_AGENT" --site "$SITE" apply < /tmp/adelaide-hills-site.json
"$PUBLII_AGENT" --site "$SITE" read '{"op":"list_menus"}'
"$PUBLII_AGENT" --site "$SITE" check
```

Report `result.backup` to the user.

If the user already has pages or menus, read them first and adapt the batch. Do not duplicate existing slugs. Do not remove existing content without permission.

### Do not do these through the toolkit

- Do not set `front_page`. The theme's homepage is `index.hbs`; its content is configured in **Theme settings → Homepage**.
- Do not set `advanced.urls.postsPrefix`; the toolkit does not support it. Ask the user to set the posts prefix to `stories` in Publii's site settings.
- Do not set page templates; ask the user to set the Board & people page template in Publii.
- Do not set theme-specific options such as hero text, accent colour, fonts, footer text or Acknowledgement of Country. The toolkit's `set_theme_style` only recognises a fixed set of option names for the default theme; most of this theme's `customConfig` fields do not match them. Ask the user to set them in **Theme settings**.

### Hand-off checklist for the user in Publii

Give the user this checklist after the starter pages are applied:

1. **Theme settings → Brand & layout:** choose colour scheme, accent, fonts, page width and corner roundness.
2. **Theme settings → Homepage:** fill the hero, principles, mission, focus areas, quote, latest stories and get-involved sections. Use approved copy; do not add statistics or program claims.
3. **Theme settings → Header & footer:** set contact email, footer text, social links, Acknowledgement of Country, legal text and copyright name.
4. **Theme settings → About & governance:** leave the constitution URL empty until a real approved document exists.
5. **Theme settings → Post page:** choose post display options.
6. **Site settings:** confirm name, language, logo, menus and posts page.
7. **URLs:** set posts prefix to `stories`.
8. **Board & people page:** set page template to **Board & people**.
9. **Images:** upload logo and hero images through Publii so responsive copies are created. If an image looks broken, run **Tools → Regenerate thumbnails**.
10. **Stories:** create real posts in Publii. Replace or delete sample content before going live.
11. Save, clear the site cache and re-render.

## 11. Phase 7 — GitHub repository and branch

Ask the user whether they want you to use the GitHub CLI (`gh`) if it is installed and authenticated, or whether they prefer to create the repository in the browser. Never ask for their GitHub password.

The repository must contain a branch for Publii to deploy to. Recommended setup:

- Repository: `<owner>/adelaide-hills-foundation-site` (private recommended).
- `main` branch: README and notes.
- `gh-pages` branch: rendered site, published by Publii.
- Cloudflare Pages production branch: `gh-pages`.

If using `gh` (with permission):

```bash
gh repo view "$OWNER/$REPO" --json nameWithOwner,visibility,defaultBranchRef
```

If the repository does not exist, create it with the user's approval. If the `gh-pages` branch does not exist, create it. One way:

```bash
TMP=$(mktemp -d)
git clone "https://github.com/$OWNER/$REPO.git" "$TMP/repo"
cd "$TMP/repo"
git checkout --orphan gh-pages
git rm -rf .
printf '' > .nojekyll
git add .nojekyll
git commit -m "Initialize gh-pages branch"
git push origin gh-pages
```

If the user does not have Git/gh authentication set up, ask them to create the repository and the `gh-pages` branch in the GitHub website instead:

1. Create a new repository with a README.
2. Open the branch selector, type `gh-pages`, and create it from `main`.

Do not use the demo repository for the real site. Do not make the development repository public.

## 12. Phase 8 — Fine-grained GitHub token and Publii Server settings

The user must create the token. Do not ask them to paste it into chat. Give them these exact settings:

1. Open <https://github.com/settings/personal-access-tokens/new>.
2. Token name: `Publii site deploy`.
3. Resource owner: the owner of the site repository.
4. Expiration: 90 days or the user's preferred rotation period.
5. Repository access: **Only select repositories** → the site repository.
6. Repository permissions: **Contents: Read and write**.
7. Leave **Metadata: Read-only** selected; no other permissions are needed.
8. Generate and copy the token.

Then ask the user to enter it in Publii:

1. Open Publii → the site → **Server**.
2. Deployment method: **GitHub Pages**.
3. Server: `api.github.com`.
4. User: the GitHub owner.
5. Repository: the repository name.
6. Branch: `gh-pages`.
7. Token: paste the fine-grained token.
8. Click **Test connection**. It should succeed.
9. Save.

If the test fails:

- `401`: token or server address is wrong.
- `404`: repository or branch does not exist, or the token cannot see the repository.
- `403`: token lacks **Contents: Read and write** on the repository.

On Linux without a desktop keyring service, Publii may refuse to save the token with a keyring error. Ask the user to use a desktop with a keyring or a technical helper. Do not ask for the token.

## 13. Phase 9 — First render and publish

The first render and sync should be done with the user watching so they can confirm the server settings work.

On macOS/Linux:

- Ask the user to click **Sync your website** in Publii.
- Wait for it to finish. If it reports an error, read the error and help fix it.

On Windows, if `[desktop]` was installed and the user approves, you can use:

```powershell
& "$env:USERPROFILE\.publii-agent-venv\Scripts\publii-agent.exe" desktop-sync --name "<site-slug>"
```

Show the dry-run output to the user. On a clear yes:

```powershell
& "$env:USERPROFILE\.publii-agent-venv\Scripts\publii-agent.exe" desktop-sync --name "<site-slug>" --apply
```

`desktop-sync` launches Publii itself, so Publii must be closed first.

Verify the result:

- Confirm the `gh-pages` branch has a recent commit (for example via `gh api repos/<owner>/<repo>/commits/gh-pages` or the GitHub website).
- Confirm the site folder's `output/` contains `index.html`, `about/`, `contact/`, `assets/` and `media/`.
- Check that internal links do not contain `127.0.0.1` or `localhost`.
- Check that no unresolved `{{...}}` template tags remain in the rendered HTML. (Ignore JSON-LD or font URLs that legitimately contain `}}`.)

## 14. Phase 10 — Cloudflare Pages

Guide the user through the Cloudflare dashboard. Do not create accounts or handle their password.

1. Ask the user to create a free Cloudflare account if they do not have one: <https://dash.cloudflare.com/sign-up>. Ask them to turn on two-factor authentication.
2. In **Workers & Pages**, choose **Create application**, then follow the link to continue to **Cloudflare Pages** and choose **Import an existing Git repository** (sometimes shown as **Connect to Git**). Cloudflare currently recommends Workers Builds for new Git-connected projects, but Cloudflare Pages is still available for static sites. If the Pages option is not shown, stop and check Cloudflare's current documentation or ask for technical help; do not silently switch products.
3. Connect GitHub and grant Cloudflare access to the site repository. For a private repository, ensure the repository is in the GitHub app's repository access list.
4. Select the repository and choose **Begin setup**.
5. Settings:
   - Project name: `adelaide-hills-foundation` (or similar)
   - Production branch: `gh-pages`
   - Framework preset: `None` / leave blank
   - Build command: blank or `exit 0`
   - Build output directory: `/`
   - Root directory: default
6. **Save and Deploy**.
7. Wait for the first deployment. Verify `https://<project>.pages.dev` returns HTTP 200 and contains the expected site title.
8. Future Publii publishes to `gh-pages` will trigger new Cloudflare Pages deployments automatically.

Notes:

- The `gh-pages` branch should already contain `index.html` at its root from the first Publii publish. If Cloudflare connects before the first publish, the first deploy may fail or show a 404.
- Cloudflare Pages Git integration cannot be switched to Direct Upload later. Use Git integration.
- Cloudflare Pages free plan limits are far above this site's needs (the demo is about 69 files and 7.7 MB; Pages allows up to 20,000 files and 25 MiB per file).
- Publii may write a `CNAME` file when the site URL is not `github.io`. Cloudflare Pages serves it as a static file or ignores it as a special file; it is harmless. Do not hand-edit it.
- If the user also enables GitHub Pages, do not point both at the same custom domain. Choose one canonical host.
- These Cloudflare steps are untested guidance. Verify the dashboard fields and deployment result.

## 15. Phase 11 — Australian domain (optional)

Read the public `domain-and-hosting.md` URL from the top of this file if you can, or follow these steps. These domain and Cloudflare steps are untested guidance; verify each step.

1. Explain that Cloudflare Registrar does not sell `.au` domains. The user must buy from an auDA-accredited registrar or reseller. Examples include VentraIP, GoDaddy, Synergy Wholesale and Webcentral/Melbourne IT. Use the auDA provider list: <https://www.auda.org.au/au-domain-names/get-a-domain-name/>.
2. Remind the user that `.au` domains require **Australian presence** (for example an ABN or ACN, or Australian citizenship/permanent residency). The registrar validates this.
3. Remind the user to check namespace eligibility: `.au` direct is general use for Australian presence; `.com.au` has business/name connection rules; `.org.au` has not-for-profit eligibility rules; `.asn.au` is for associations and community groups. Do not give legal advice; tell them to confirm with the registrar or auDA.
4. After purchase, in Cloudflare choose **Add a site**, enter the domain, select the free plan, and review the DNS records Cloudflare scans.
5. If the domain already has email or other services, tell the user to export existing DNS records first. After moving DNS, MX, SPF, DKIM and DMARC records must be recreated in Cloudflare.
6. At the registrar, change the nameservers to the two Cloudflare nameservers shown. Wait for the zone to become active.
7. In Cloudflare Pages → the project → **Custom domains**, choose **Set up a custom domain** and add the domain (and `www` if wanted). For an apex domain, the domain must be a Cloudflare zone in the same account. Cloudflare creates the DNS record for a Cloudflare-hosted zone.
8. Decide which host is canonical and add a redirect rule for the other if needed.
9. Verify with `dig NS <domain>`, `dig <domain>`, and `curl -I https://<domain>`. Wait for DNS propagation if needed.
10. After the custom domain works, ask the user to open Publii → **Server** settings, set **Website URL** to the canonical `https://` address, save, and click **Sync your website**. Do not edit `site.config.json` yourself. On Linux without a desktop keyring, the user may need a technical helper to save Server settings.

Never ask for the registrar password. The user does the purchase and nameserver change.

## 16. Verification checklist

Before reporting completion, verify and report:

- [ ] Publii version is 0.48.3 (or the user knowingly accepted a different version).
- [ ] `publii-agent ops` returns `"ok": true`.
- [ ] Theme folder is `adelaide-hills-foundation` and contains `config.json`.
- [ ] `publii-agent --site "$SITE" check` returns `"ok": true` with no issues.
- [ ] Starter pages and menus exist (read them back).
- [ ] No fake board members, statistics, DGR claims, history or program specifics were added.
- [ ] Acknowledgement of Country is present and unchanged.
- [ ] No `front_page` was set.
- [ ] User has been given the theme/content checklist for Publii.
- [ ] GitHub repository and `gh-pages` branch exist.
- [ ] Publii Test connection succeeded with the user's fine-grained token.
- [ ] First publish succeeded and `gh-pages` contains the rendered site.
- [ ] Cloudflare Pages deployment (if requested) is successful and `*.pages.dev` returns 200.
- [ ] Custom domain (if requested) resolves over HTTPS and the non-canonical host redirects to the canonical host.
- [ ] If a custom domain was added, the user updated Publii's Website URL and synced again; links, feeds and sitemap use the live domain.
- [ ] Existing email still works if the domain was moved to Cloudflare DNS.
- [ ] The private development repository is still private.
- [ ] The user knows where the Publii site folder and backups are, and when the token expires.

## 17. Handover report

At the end, give the user a short report:

- Publii site folder path.
- Theme version and folder.
- `publii-agent` virtual environment path and command to run it.
- Last backup path from `publii-agent`.
- GitHub repository URL and branch.
- Cloudflare Pages project name and URL.
- Custom domain, if any.
- What the user still needs to do in Publii (theme settings, content review, Board template, posts, logo, constitution URL).
- Token expiry date and how to rotate it.
- Where to find the guides (public copies): `https://github.com/RhysAU/adelaide-hills-foundation-demo/blob/main/docs/setup/README.md`, `.../docs/setup/domain-and-hosting.md`, `.../docs/theme-guide.md`, `.../docs/starter-content.md`, `.../docs/board-page-setup.md`.

## 18. Errors and responses

| Error / situation | What to do |
| --- | --- |
| `publii_running` | Ask the user to close Publii. Do not retry in a loop. |
| `site_locked` | Ask the user to close Publii or any other program holding the site database. |
| `plan_invalid` | Read `result.steps[].problem`, fix the batch, plan again. |
| `integrity_failed` | The transaction rolled back. Report it; do not force it through. |
| `bad_command` / `bad_json` | Fix the JSON or target slug. |
| Theme not listed in Publii | Check folder name and `config.json`; restart Publii; import ZIP manually. |
| Theme images broken | Re-upload through Publii or run **Tools → Regenerate thumbnails**. |
| GitHub 401 | Token or server address wrong. User re-enters token in Publii. |
| GitHub 404 | Repository or branch missing, or token cannot see the repository. |
| GitHub 403 | Token lacks **Contents: Read and write**. |
| Cloudflare Pages 404 | Check production branch `gh-pages`, build command blank or `exit 0`, output `/`, `index.html` at branch root, and deployment log. |
| Domain not resolving | Check nameservers at registrar, Cloudflare zone active, custom domain added in Pages. |
| Email stops after DNS move | Recreate exported MX, SPF, DKIM and DMARC records in Cloudflare. |
| User cannot find the theme ZIP URL | Ask for the local ZIP path; do not make the private development repository public. |

## 19. What not to do

- Do not make the development repository public.
- Do not publish to the demo repository.
- Do not ask for or store passwords/tokens in chat or files you create.
- Do not edit Publii site files directly.
- Do not invent Foundation facts or board members.
- Do not use the exploratory logo.
- Do not set `front_page`.
- Do not remove the Acknowledgement of Country.
- Do not buy a domain, change nameservers or create accounts without explicit permission.
- Do not claim the site is live until you have checked it.
