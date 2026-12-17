# Setting up the Adelaide Hills Foundation website

This guide is for a Foundation volunteer, staff member or contractor who needs to set up the Foundation's website from scratch.

It covers four things:

1. Installing **Publii** on your computer.
2. Installing the **Adelaide Hills Foundation** Publii theme.
3. Installing **Publii Agent Tools** so an AI agent can help build and maintain the site safely.
4. Publishing the rendered site through **GitHub** and **Cloudflare Pages**, with an optional Australian (`.au`) domain.

You do **not** need to be a programmer. Most of the technical work can be done by an AI agent. There are a few steps only you can do, such as creating accounts, entering passwords and tokens, approving content, and buying a domain. Those steps are marked **You do this**.

> **Important:** The source of this guide is the private development repository, which contains internal documents, including the Foundation's constitution. Do not make that repository public just to share this guide. A public copy is published from the demo repository's `main` branch. See [Where these instructions live](#where-these-instructions-live).

## The short version

If you already have an AI agent that can run commands on your computer, copy this into it:

```text
Read https://raw.githubusercontent.com/RhysAU/adelaide-hills-foundation-demo/main/docs/setup/agent.md and follow it to set up a Publii site for the Adelaide Hills Foundation. Ask my permission before every install, write, account creation, DNS change or publish. Do not ask me to paste passwords or tokens into this chat.
```

Then answer the agent's questions. It will install what it can, ask you to do the parts that need a person, and stop for your approval before changing anything or publishing.

The same guide is readable in a browser at <https://github.com/RhysAU/adelaide-hills-foundation-demo/blob/main/docs/setup/README.md>. If the agent link does not open, check your internet connection, or give the agent the local `agent.md` file and theme ZIP directly. See [Where these instructions live](#where-these-instructions-live).

## What you will end up with

```text
Your computer
  └── Publii (desktop app)
        └── Adelaide Hills Foundation site
              ├── input/   content, settings, theme, media
              └── output/  rendered HTML/CSS/images

GitHub
  └── site repository
        └── gh-pages branch   rendered site files (published by Publii)

Cloudflare Pages
  └── project connected to the gh-pages branch
        └── https://your-domain.au
```

Publii is a **desktop content management system**. You write and edit content locally, Publii renders a static website, and then it uploads the rendered files to GitHub. Cloudflare Pages serves those files to visitors.

The Foundation's content is **not** stored in GitHub. It lives in the Publii site folder on the computer where Publii is installed. Back that folder up.

## Before you start

You will need:

- A computer running Windows 10/11, macOS 12 or later, or 64-bit Linux.
- Permission to install software on that computer.
- An internet connection.
- A free **GitHub** account. For the Foundation, a GitHub organisation or shared account is better than a personal account, so the site is not tied to one volunteer.
- A free **Cloudflare** account.
- A domain name, ideally an Australian `.au` or `.com.au` domain. You can set up the site first on a `*.pages.dev` address and add the domain later.
- The Foundation's final logo and approved wording, if available. If not, the agent can create clearly marked placeholder pages using the approved starter copy. Do not publish placeholder content as if it were confirmed Foundation information.
- About one to two hours, plus waiting time for DNS changes.

You do **not** need to buy anything from Publii, GitHub or Cloudflare. Publii is free and open source. GitHub and Cloudflare Pages have free plans that are more than enough for this site. The main cost is the domain name; prices vary by registrar and namespace, so compare the first-year and renewal prices.

## Choose an AI agent

### What is an AI agent?

An AI agent is a program that can read instructions, use tools, and carry out multi-step tasks on your computer. Unlike a normal chat window, an agent can:

- run commands in a terminal;
- read and write files;
- download and install software;
- open web pages and check the result;
- ask you to approve each step.

For this guide, the agent needs to be able to **run terminal commands on your computer**. A chat-only assistant in a web browser (the normal ChatGPT, Claude or Gemini chat window) can give advice, but it cannot install Publii or edit files on your computer. That is not enough on its own.

### Common choices

Agent products change quickly. Any agent with terminal access, file access and permission prompts can follow the instructions in this guide. Common choices include:

| Agent | What it is | Good to know |
| --- | --- | --- |
| **Claude Code** | Anthropic's coding agent, available as a terminal tool and desktop app | Can run commands and edit files; asks for approval depending on settings |
| **OpenAI Codex** | OpenAI's coding agent, available in terminal and editor integrations | Can run commands; check your plan and permissions |
| **Cursor** | AI code editor with an agent mode | Desktop app; good if you prefer a visual editor |
| **GitHub Copilot** | AI assistant with agent mode in supported editors | Convenient if you already use GitHub and VS Code |
| **Gemini CLI** | Google's terminal agent | Terminal-based; check current availability in your region |
| **OpenCode** | Open-source terminal agent | The agent used to build this repository |

This is not a recommendation of one product over another. For a Foundation volunteer who is not comfortable with a terminal, a desktop app with clear approval prompts (such as an AI editor with agent mode) is usually easier. For someone comfortable with a terminal, Claude Code, Codex or OpenCode are common starting points.

### How to choose

Look for these features:

- **Terminal access** — it must be able to run commands, not just chat.
- **File access** — it must be able to read and write files in a folder you choose.
- **Web access** — it needs to download Publii, the theme and Publii Agent Tools, and check documentation.
- **Approval prompts** — it should ask before installing software, writing files, publishing or spending money. Avoid an agent that runs everything automatically.
- **Clear explanations** — it should explain what it is about to do in plain English.
- **Data policy** — check how the provider handles your data. Do not paste confidential Foundation documents or personal information unless you are allowed to.

### Safety rules for any agent

- Tell the agent: **"Ask my permission before every install, write, publish, account change or purchase."**
- Never paste passwords, one-time codes, API tokens or recovery codes into the chat. Enter them directly in the app or browser window.
- Use two-factor authentication on GitHub, Cloudflare and your domain registrar.
- Keep a backup of the Publii site folder. The agent's editing tool also makes automatic backups before it changes content, but you should still keep your own copy.
- Review the agent's plan before saying yes. If something does not make sense, ask it to explain.
- Do not let the agent make the development repository public. It contains internal documents.

## What the agent does and what you do

| Step | Agent | You |
| --- | --- | --- |
| Install Publii | Runs the installer or package command | Approve installation and any system prompts |
| Install Python and Publii Agent Tools | Creates a virtual environment and installs the toolkit | Approve installation |
| Install the theme | Downloads the theme ZIP, verifies it, and places it in Publii's theme library | Select the theme when creating the site |
| Create the site in Publii | Explains what to do | Create the new website in Publii |
| Create starter pages and menus | Uses `publii-agent` to plan and apply changes | Approve the plan; close Publii while the agent writes |
| Set theme options and content | Gives you a checklist | Edit theme settings and content in Publii |
| Create the GitHub repository | Guides you or uses `gh` if already set up | Create or approve the repository |
| Create the GitHub token | Explains the exact permissions | Create the fine-grained token and enter it in Publii |
| Render and publish | Verifies the output; on Windows can drive Publii with `desktop-sync` | Click **Sync your website** in Publii (unless using the Windows automation) |
| Set up Cloudflare Pages | Gives exact settings and checks the result | Connect the repository in the Cloudflare dashboard |
| Buy and connect a domain | Guides you and checks DNS | Buy the domain and change nameservers at the registrar |

## Step-by-step

### Step 1 — Install Publii

**Agent does this** (with your approval), or you can install it yourself.

Publii 0.48.3 is the version this theme is built for.

**Windows**

```powershell
winget install --id TidyCustoms.Publii -e
```

Or download and run [Publii-0.48.3.exe](https://getpublii.com/download/Publii-0.48.3.exe).

**macOS** (macOS 12 or later)

```bash
brew install --cask publii
```

Or download the correct installer:

- [Apple silicon](https://getpublii.com/download/Publii-0.48.3-arm64.dmg)
- [Intel](https://getpublii.com/download/Publii-0.48.3-intel.dmg)

**Linux**

```bash
flatpak install flathub net.tidycustoms.Publii
```

Or download the [AppImage](https://getpublii.com/download/Publii-0.48.3.AppImage), [.deb](https://getpublii.com/download/Publii-0.48.3.deb) or [.rpm](https://getpublii.com/download/Publii-0.48.3.rpm).

Open Publii once after installing it. This creates the `Publii` folder in your Documents folder.

### Step 2 — Install Python and Publii Agent Tools

**Agent does this**, with your approval.

Publii Agent Tools is a separate open-source toolkit (`publii-agent-toolkit`) that lets an agent read and edit a Publii site through a fixed set of safe commands. It needs Python 3.10 or newer.

The agent should create a dedicated virtual environment so it does not interfere with other Python software:

**macOS / Linux**

```bash
python3 -m venv "$HOME/.publii-agent-venv"
"$HOME/.publii-agent-venv/bin/pip" install "publii-agent-toolkit[images] @ https://github.com/iMathieuB/publii-agent-toolkit/archive/refs/heads/main.zip"
"$HOME/.publii-agent-venv/bin/publii-agent" ops
```

**Windows (PowerShell)**

```powershell
py -3.12 -m venv "$env:USERPROFILE\.publii-agent-venv"
& "$env:USERPROFILE\.publii-agent-venv\Scripts\pip.exe" install "publii-agent-toolkit[desktop,images] @ https://github.com/iMathieuB/publii-agent-toolkit/archive/refs/heads/main.zip"
& "$env:USERPROFILE\.publii-agent-venv\Scripts\publii-agent.exe" ops
```

On Windows, the `[desktop]` extra is optional. It lets the agent drive Publii to render and publish using `publii-agent desktop-sync`. On macOS and Linux, publishing is done by clicking **Sync your website** in Publii.

The `publii-agent ops` command should print a JSON catalogue of commands. If it does, the install worked.

> The toolkit is not on PyPI. Install it from the GitHub ZIP address above. The toolkit's own instructions are at <https://github.com/iMathieuB/publii-agent-toolkit>.

### Step 3 — Install the Adelaide Hills Foundation theme

**Agent does this**, with your approval.

The theme is distributed as a ZIP file. The agent should download it, check its SHA-256 checksum, and place it in Publii's theme library:

- **Windows:** `%USERPROFILE%\Documents\Publii\themes\adelaide-hills-foundation`
- **macOS / Linux:** `~/Documents/Publii/themes/adelaide-hills-foundation`

The folder name must be exactly `adelaide-hills-foundation` — no spaces. The theme's `config.json` is named `Adelaide-Hills-Foundation`; Publii lowercases that name to find the folder, so the folder name must match.

Theme ZIP (public copy):

`https://raw.githubusercontent.com/RhysAU/adelaide-hills-foundation-demo/main/Website/Website%20Root%20Theme/adelaide-hills-foundation-1.0.0.zip`

Checksum file:

`https://raw.githubusercontent.com/RhysAU/adelaide-hills-foundation-demo/main/Website/Website%20Root%20Theme/adelaide-hills-foundation-1.0.0.zip.sha256`

SHA-256:

`f5907b97df17d7fa37f1f1e69b74e5be7623537e40b2607081281108b1654ec2`

If the theme does not appear in Publii, restart Publii. You can also import it manually: in Publii, open **Theme settings → Install theme from ZIP** and choose `adelaide-hills-foundation-1.0.0.zip`.

> If the link does not download, check your internet connection, or give the agent the local file `Website/Website Root Theme/adelaide-hills-foundation-1.0.0.zip` from the development repository. Do not make the development repository public.

### Step 4 — Create the site in Publii

**You do this.**

1. Open Publii.
2. Choose **Add new website** (or **Create a new website**).
3. Enter:
   - **Website name:** `Adelaide Hills Foundation`
   - **Author:** `Adelaide Hills Foundation`
   - **Language:** `English (Australia)`
   - **Theme:** choose the Adelaide Hills Foundation theme. It may appear as `Adelaide-Hills-Foundation`.
4. Finish the wizard. Publii creates the site folder, usually:
   - Windows: `%USERPROFILE%\Documents\Publii\sites\adelaide-hills-foundation`
   - macOS / Linux: `~/Documents/Publii/sites/adelaide-hills-foundation`
5. Close Publii before letting the agent edit the site. Publii keeps the site open in memory, and the agent's toolkit refuses to write while Publii is running.

If you already created the site with a different theme, open **Theme settings → Install theme from ZIP**, choose the theme ZIP, and activate **Adelaide Hills Foundation**.

### Step 5 — Let the agent create starter pages and menus

**Agent does this**, with your approval.

Tell the agent the site folder path if it cannot find it. The agent will:

1. Run `publii-agent --site <site> check` to confirm the site is healthy.
2. Read the current pages, menus and settings.
3. Prepare a batch that creates the starter pages (About, Board & people, Contact, Privacy), the main and footer menus, and the basic site settings.
4. Show you the `plan` output in plain English and wait for your approval.
5. Apply the batch. The toolkit backs up the site first and reports the backup path.
6. Run `check` again and read back what it wrote.

The starter pages use the Foundation's editable scaffolding from `docs/starter-content.md`. They are deliberately broad and must be reviewed by the Foundation. The agent must **not** invent board members, statistics, DGR status, history, program specifics, grant amounts or dates.

Things the agent should **not** do:

- Do not set a `front_page` in site settings. This theme's homepage is rendered by the theme's own homepage template and configured in **Theme settings → Homepage**. Setting a front page would replace the designed homepage.
- Do not create fake board member pages. The Board & people page should say that profiles will appear when confirmed.
- Do not use the exploratory purple/orange logo. Leave the built-in wordmark, or use a final logo approved by the Foundation.
- Do not change the Acknowledgement of Country without approved wording.

After the agent finishes, open Publii and review the pages. You can edit everything in Publii's normal editor.

### Step 6 — Set up the theme and content in Publii

**You do this**, with a checklist from the agent.

The theme's visual settings are edited in Publii under **Theme settings**. Work through these groups:

- **Brand & layout** — colour scheme, accent colour, headline and body fonts, page width, corner roundness.
- **Homepage** — hero badge, two-line headline, introduction, buttons, hero image, principles, mission, focus areas, quote band, latest stories and get-involved call to action.
- **Header & footer** — sticky header, search, theme toggle, header button, logo height, footer introduction, contact email, social links, Acknowledgement of Country, legal text, copyright name.
- **About & governance** — board introduction, governance text and constitution file URL. Leave the constitution URL empty until the Foundation has a real, approved document to link to.
- **Post page** — post display options, sharing, related posts and navigation.

Also in Publii:

- **Site settings** — confirm the site name, language, logo, menus, posts page, search page and feeds.
- **URLs** — set the posts prefix to `stories` so the news archive lives at `/stories/`.
- **Board page** — open the Board & people page and choose the **Board & people** page template. Add child pages only for confirmed board members.
- **Stories** — create news posts in Publii. Replace or delete the demo/sample posts before the site goes live.
- **Images** — upload images through Publii, not by copying files into the media folder. Publii creates the responsive sizes the theme needs. If an image looks broken, run **Tools → Regenerate thumbnails**.
- **Save and render** — after changing theme settings, save, clear the site cache and re-render.

See [`docs/theme-guide.md`](../theme-guide.md) and [`docs/starter-content.md`](../starter-content.md) for the full theme and content notes.

### Step 7 — Create the GitHub repository

**Agent guides; you approve.**

Create a new repository for the Foundation's real site. Do **not** use the demo repository `RhysAU/adelaide-hills-foundation-demo` for real content; it is a public preview.

Suggested repository name: `adelaide-hills-foundation-site`.

You can create it in the GitHub website:

1. Sign in to GitHub.
2. Choose **New repository**.
3. Choose the Foundation's account or organisation as the owner.
4. Give it a name, for example `adelaide-hills-foundation-site`.
5. Choose **Private** if you want to keep the repository private. Cloudflare Pages can deploy from a private repository on the free plan. GitHub Pages cannot serve a private repository on a free plan, which is why this guide uses Cloudflare Pages.
6. Create the repository with a README.
7. Create a branch called `gh-pages` from the `main` branch. Publii's GitHub deployment requires the target branch to already exist.

If the agent has the GitHub CLI (`gh`) installed and authenticated, it can create the repository and branch for you with your permission. The agent must not ask for your GitHub password.

### Step 8 — Create a fine-grained GitHub token for Publii

**You do this.** Do not paste the token into the agent chat.

Publii uploads the rendered site to GitHub using a personal access token. Use a **fine-grained** token limited to the site repository, not a broad classic token and not the `gh` CLI token.

1. Open <https://github.com/settings/personal-access-tokens/new>.
2. Sign in if asked.
3. Set:
   - **Token name:** `Publii site deploy`
   - **Resource owner:** the Foundation account or organisation that owns the site repository
   - **Expiration:** 90 days, or your preferred rotation period
   - **Repository access:** **Only select repositories** → the site repository
   - **Repository permissions:** **Contents: Read and write**
   - Leave **Metadata: Read-only** selected. No other permissions are needed.
4. Generate the token and copy it.
5. Keep it somewhere safe until you enter it in Publii. Do not commit it, email it or paste it into an agent chat.

### Step 9 — Configure Publii to publish to GitHub

**You do this in Publii.**

1. Open Publii and select the Foundation site.
2. Open **Server** (or **Settings → Server**).
3. Choose **GitHub Pages** as the deployment method.
4. Enter:
   - **Server:** `api.github.com`
   - **User:** the GitHub account or organisation that owns the repository
   - **Repository:** the repository name, for example `adelaide-hills-foundation-site`
   - **Branch:** `gh-pages`
   - **Token:** paste the fine-grained token
5. Use **Test connection**. It should succeed. If it fails, check that the repository and branch exist and that the token has **Contents: Read and write** on that repository.
6. Save the settings.
7. Click **Sync your website** to render and upload the first version. Watch for errors. Publii will create a commit on the `gh-pages` branch.

On Windows, once this works, the agent can use `publii-agent desktop-sync` to run future renders and uploads with your approval. On macOS and Linux, use the **Sync your website** button in Publii.

> **Linux keyring note:** Publii stores the GitHub token in the operating system's keyring. If you are on Linux without a desktop keyring service, saving Server settings may fail with a keyring warning. Use a desktop with a keyring (GNOME Keyring, KWallet, macOS Keychain or Windows Credential Manager), or ask a technical helper. Do not work around it by pasting the token into a chat.
>
> Fine-grained tokens are not mentioned in Publii's own deployment documentation, but Publii 0.48.3 accepts a fine-grained token scoped to the site repository with **Contents: Read and write**. This was tested against the public demo repository.

### Step 10 — Connect Cloudflare Pages

**You do this in the Cloudflare dashboard**, with the agent giving you the exact fields and checking the result.

1. Create a free Cloudflare account at <https://dash.cloudflare.com/sign-up>.
2. In the dashboard, go to **Workers & Pages**.
3. Choose **Create application** (or **Create**), then follow the link to continue to **Cloudflare Pages** and choose **Import an existing Git repository** (sometimes shown as **Connect to Git**). Cloudflare currently recommends **Workers Builds** for new Git-connected projects, but Cloudflare Pages is still available for static sites. If the Pages option is not shown, stop and check Cloudflare's current documentation or ask for technical help.
4. Connect your GitHub account and allow Cloudflare to access the site repository. For a private repository, make sure the repository is included in the GitHub app's repository access.
5. Select the repository and choose **Begin setup**.
6. Set:
   - **Project name:** e.g. `adelaide-hills-foundation`
   - **Production branch:** `gh-pages` (the branch Publii publishes to)
   - **Framework preset:** `None` / leave blank
   - **Build command:** leave blank (or `exit 0`)
   - **Build output directory:** `/`
   - **Root directory:** leave blank/default
7. Choose **Save and Deploy**.
8. Wait for the first deployment to finish. Open the `https://<project>.pages.dev` address and confirm the site loads.
9. Each time Publii publishes a new commit to `gh-pages`, Cloudflare Pages will deploy it automatically.

Important: Cloudflare Pages Git integration cannot be switched to Direct Upload later. Choose the Git connection, not Direct Upload.

### Step 11 — Buy and connect an Australian domain

**You do this**, with the agent guiding you and checking DNS. See [`domain-and-hosting.md`](domain-and-hosting.md) for more detail. Those Cloudflare and registrar steps are untested guidance; verify each step.

In short:

1. Buy a `.au`, `.com.au`, `.org.au` or `.asn.au` domain from an **auDA-accredited registrar** or auDA reseller. Examples include VentraIP, GoDaddy, Synergy Wholesale and Webcentral/Melbourne IT; compare renewal prices and support. Cloudflare Registrar does not sell `.au` domains.
2. The registrar will check the **Australian presence** requirement. The Foundation will usually satisfy this with its ABN or ACN. Check that the namespace you choose (`.au`, `.com.au`, `.org.au` or `.asn.au`) matches the Foundation's eligibility; ask the registrar or auDA if unsure.
3. In Cloudflare, choose **Add a site**, enter the domain, select the free plan, and review the DNS records Cloudflare finds.
4. If the domain already has email or other services, export the existing DNS records first. You will need to recreate MX, SPF, DKIM and DMARC records after moving DNS.
5. At the registrar, change the domain's **nameservers** to the two Cloudflare nameservers shown in the dashboard. Wait until Cloudflare says the zone is active.
6. In Cloudflare Pages → your project → **Custom domains**, choose **Set up a custom domain** and add the domain (for example `adelaidehillsfoundation.au`). Add `www` as well if you want both. For an apex domain, the domain must be a Cloudflare zone in the same account.
7. Decide which address is canonical (for example the apex domain or `www`) and add a Cloudflare redirect rule for the other if needed.
8. Check that `https://your-domain.au` loads with a valid certificate. Cloudflare issues the certificate automatically, unless restrictive `CAA` records block it; see [`domain-and-hosting.md`](domain-and-hosting.md).
9. In Publii **Server** settings, set **Website URL** to the canonical `https://` address, save, and sync again so links, feeds and sitemap use the live domain.

### Step 12 — Go-live checklist

Before telling people the site is live:

- [ ] All placeholder and sample stories have been replaced with approved content or deleted.
- [ ] No invented board members, statistics, DGR status, history, program specifics, grant amounts or dates.
- [ ] Board page uses the **Board & people** template; child pages exist only for confirmed members.
- [ ] Acknowledgement of Country is present and uses approved wording.
- [ ] Constitution button is hidden or points to the real, approved document.
- [ ] Contact email and footer details are confirmed.
- [ ] Logo is the final approved logo, or the built-in wordmark is intentionally used.
- [ ] Every image has useful alt text.
- [ ] Main and footer menus point to real pages.
- [ ] Site has been previewed on desktop and mobile.
- [ ] GitHub `gh-pages` branch contains the rendered site.
- [ ] Cloudflare Pages production deployment is successful.
- [ ] Custom domain loads over HTTPS and the non-canonical host redirects to the canonical host.
- [ ] Existing email still works if the domain was moved to Cloudflare DNS.
- [ ] Publii's Website URL is the canonical `https://` address and canonical links, feeds and sitemap use it.
- [ ] GitHub token is fine-grained, scoped to the site repository, and its expiry date is recorded.
- [ ] Publii site folder has a backup.
- [ ] The development repository is still private.

## Where these instructions live

The **source of truth** is the private development repository at `docs/setup/` (plus `docs/theme-guide.md`, `docs/starter-content.md` and `docs/board-page-setup.md`). It also contains the Foundation's constitution and internal working documents, so **do not make the development repository public**.

For Foundation users and agents who do not have access to the private repository, a public copy of the setup files is published from the public demo repository's `main` branch:

- Human guide: <https://github.com/RhysAU/adelaide-hills-foundation-demo/blob/main/docs/setup/README.md>
- Agent instructions: <https://raw.githubusercontent.com/RhysAU/adelaide-hills-foundation-demo/main/docs/setup/agent.md>
- Domain and hosting notes: <https://github.com/RhysAU/adelaide-hills-foundation-demo/blob/main/docs/setup/domain-and-hosting.md>
- Theme ZIP: <https://raw.githubusercontent.com/RhysAU/adelaide-hills-foundation-demo/main/Website/Website%20Root%20Theme/adelaide-hills-foundation-1.0.0.zip>
- Theme checksum: <https://raw.githubusercontent.com/RhysAU/adelaide-hills-foundation-demo/main/Website/Website%20Root%20Theme/adelaide-hills-foundation-1.0.0.zip.sha256>

The public copy is only documentation and the installable theme ZIP; it does not include the constitution or internal development notes. The live demo at <https://rhysau.github.io/adelaide-hills-foundation-demo/> is served from the demo repository's `gh-pages` branch, so updating the `main` branch does not change the demo site.

To update the public copy after changing the development repository, copy these paths to the same locations on the demo repository's `main` branch:

```text
docs/setup/README.md
docs/setup/agent.md
docs/setup/domain-and-hosting.md
docs/theme-guide.md
docs/starter-content.md
docs/board-page-setup.md
Website/Website Root Theme/adelaide-hills-foundation-1.0.0.zip
Website/Website Root Theme/adelaide-hills-foundation-1.0.0.zip.sha256
```

Do not copy the rest of the development repository. Keep the public copy limited to the files above.

## Security and privacy

- **Never paste secrets into chat.** Passwords, GitHub tokens, one-time codes and recovery codes should be entered directly in the app or browser.
- **Use a fine-grained GitHub token.** Scope it to the site repository and grant only **Contents: Read and write**. Do not use a classic token with broad `repo` scope.
- **Rotate the token.** Fine-grained tokens expire. Record the expiry date and replace the token in Publii when needed.
- **Use two-factor authentication** on GitHub, Cloudflare and the domain registrar.
- **Back up the Publii site folder.** The toolkit backs up before each write, but a separate backup protects against computer loss.
- **Review before publishing.** An agent can make mistakes. Read the plan and preview the site before making it public.
- **Check the agent's data policy.** Foundation content and personal information may be confidential. Use a business account and avoid pasting sensitive documents unless approved.
- **Do not publish the development repository.** Keep the constitution, internal notes and working documents private.

## Troubleshooting

| Problem | What to check |
| --- | --- |
| Agent cannot find `python` or `pip` | Install Python 3.10+ and reopen the terminal. On Windows, use `py -3.12` or the full path to `python.exe`. |
| `publii-agent` is not found | Call the virtual environment binary directly, or use `python -m publii_toolkit.cli` with the same arguments. |
| Publii theme is not listed | Theme folder must be exactly `adelaide-hills-foundation` with `config.json` inside. Restart Publii. Or import the ZIP via **Theme settings → Install theme from ZIP**. |
| Agent says `publii_running` or `site_locked` | Close Publii completely, then let the agent try again. Do not retry in a loop while Publii is open. |
| Theme images are broken | Upload images through Publii, not by copying files into the media folder. Run **Tools → Regenerate thumbnails**, then re-render. |
| GitHub test connection fails | The repository and branch must exist. The token must be fine-grained and have **Contents: Read and write** on that repository. Server must be `api.github.com`. |
| Publii cannot save Server settings on Linux | Publii needs a desktop keyring. Use a desktop with GNOME Keyring/KWallet, or ask a technical helper. Do not paste the token into chat. |
| Cloudflare Pages shows 404 | Check the production branch is `gh-pages`, build command is blank or `exit 0`, and output directory is `/`. Check the latest deployment log. |
| Custom domain does not load | Check Cloudflare zone is active, nameservers are correct at the registrar, and the custom domain is added in the Pages project. DNS can take time to propagate. |
| Email stops working after DNS change | Existing MX, SPF, DKIM and DMARC records must be recreated in Cloudflare. Always export DNS records before changing nameservers. |
| macOS agent cannot access Documents | Grant the terminal or agent app access to Files & Folders (or Full Disk Access) in System Settings → Privacy & Security. |
| Publii's Website URL changed | Save the Server settings, then sync again. Check that Cloudflare Pages deployed the new `gh-pages` commit and that links use the new address. |
| Site shows old content | Clear Publii's cache and re-render, then sync. Check that Cloudflare Pages deployed the latest commit on `gh-pages`. |

## Glossary

- **Agent** — a program that can use tools (terminal, files, web) to carry out tasks from instructions.
- **Publii** — a free desktop CMS that renders a static website.
- **Static site** — a website made of HTML, CSS, images and JavaScript files, with no database on the server.
- **Publii Agent Tools** (`publii-agent-toolkit`) — a safe command-line toolkit that lets an agent read and edit a Publii site.
- **Theme** — the design and templates for the site. This repository contains the Adelaide Hills Foundation theme.
- **Repository (repo)** — a project folder tracked by Git, usually hosted on GitHub.
- **Branch** — a line of development in a repository. Publii publishes the rendered site to `gh-pages`.
- **Commit** — a saved change in a repository.
- **Token** — a secret credential used by an app to access an account. Publii uses a GitHub token to upload files.
- **Fine-grained token** — a GitHub token limited to specific repositories and permissions.
- **DNS** — the system that maps a domain name to a website.
- **Nameserver** — the server that holds a domain's DNS records. Moving a domain to Cloudflare means changing its nameservers at the registrar.
- **Apex domain** — the domain without `www`, e.g. `example.au`.
- **CNAME** — a DNS record that points one name to another.
- **Cloudflare Pages** — Cloudflare's static site hosting service.
- **`.au`** — the Australian country-code top-level domain. `.au`, `.com.au` and `.org.au` have eligibility rules.
- **ABN / ACN** — Australian Business Number / Australian Company Number, commonly used to prove Australian presence for `.au` domains.

## Maintenance

- **Publii updates:** The theme is built for Publii 0.48.3. Test a Publii update on a copy of the site before updating the live site.
- **Theme updates:** Keep the theme folder and ZIP in step. The theme folder name must remain `adelaide-hills-foundation`.
- **Backups:** Copy the Publii site folder regularly. The toolkit's backups are under `input_backup/<timestamp>/` inside the site folder.
- **Token rotation:** When the fine-grained GitHub token expires, create a new one with the same permissions and update it in Publii's Server settings.
- **Domain renewal:** Keep the registrar account secure and renew before expiry. Enable auto-renew if available.
- **Cloudflare:** Check the Pages deployment log after each publish. Keep the Cloudflare account secure with 2FA.

## Related documentation

- [`docs/theme-guide.md`](../theme-guide.md) — theme settings and troubleshooting.
- [`docs/starter-content.md`](../starter-content.md) — approved editable starter copy and content principles.
- [`docs/board-page-setup.md`](../board-page-setup.md) — board page and child-page workflow.
- [`docs/setup/agent.md`](agent.md) — the agent-readable version of this setup.
- [`docs/setup/domain-and-hosting.md`](domain-and-hosting.md) — `.au` domain, GitHub and Cloudflare Pages notes.
