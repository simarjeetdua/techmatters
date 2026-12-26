# TechMatters architecture

Status: proposed, Phase 1. Versions and external behaviour were checked on 2026-12-25.

## 1. What the environment looks like

The project folder was empty, so there is nothing to preserve or migrate.

| Item | Found | Action |
| --- | --- | --- |
| Node.js | 22.14.0 | **Upgrade to 24 LTS.** `@arcjet/next` 1.17 needs `>=22.21 <23` or `>=24.5` |
| npm | 11.6.0 | Use npm; pnpm, yarn and bun are not installed |
| Git | 2.56.0 | Ready |
| VS Code | 1.151.1, `vscode://` registered | Ready for real launch testing |
| Docker | CLI installed, engine not running | Optional; not required by this plan |
| MongoDB | Not installed | Use an Atlas development database |
| Vercel CLI | Not installed | Needed in Phase 12 |
| Git repository | None | Initialise in Phase 2 |

## 2. Stack

| Concern | Choice | Note |
| --- | --- | --- |
| Framework | Next.js 16.5, React 19.3 | Request interception lives in `proxy.ts`; `middleware.ts` is deprecated |
| Language | **TypeScript 6.0.3**, strict | 7.x is latest, but `eslint-config-next` and `typescript-eslint` require `<6.1` |
| Styling | Tailwind CSS 4, shadcn/ui | Components are copied in only when used |
| Animation | Motion 15 | CSS first; Motion only where CSS cannot do it |
| Forms | Server Actions, Zod 4 | Validated on the server; no form library needed |
| Data | MongoDB Atlas, Mongoose 9 | |
| Auth | Clerk 7 | |
| Abuse protection | Arcjet 1.17 | Rate limiting, bot detection, shield |
| Email | Gmail (nodemailer) or Resend | Gmail reaches buyers without owning a domain; Resend is called over HTTPS |
| Payments | Direct UPI, QR drawn by uqr | Free and no gateway; the owner confirms each payment at `/admin/orders` |
| Images | Vercel Blob, `next/image` | Added to the brief: Vercel's filesystem cannot store uploads |
| Tests | Vitest, Playwright, `mongodb-memory-server` | |

## 3. Request flow

```
Browser
  |-- public pages ----> Server Components --> services --> Mongoose --> Atlas
  |-- contact form ----> Server Action: honeypot -> Zod -> rate limit -> save -> email (Arcjet joins in Phase 8)
  |-- /projects/x ----> prerendered and public, like the other public pages
  |-- /projects/x/buy, /inside -> proxy.ts (signed in?) -> requireUser() in the page -> services
  |-- access click ----> direct link (vscode:// or GitHub ZIP) + analytics beacon
  |-- /admin ----------> proxy.ts (signed in?) -> requireAdmin() in every page and mutation
```

Rules:

- Only `server/services` touches Mongoose models. Pages and handlers call services.
- Services return plain typed DTOs, never Mongoose documents.
- `proxy.ts` is a convenience redirect, not the security boundary. `requireUser()` and
  `requireAdmin()` are.
- Public pages are cached and tagged. An admin save revalidates the affected tags.
- The session is never read while rendering public pages, so they stay static. The header shows the
  account button once Clerk has loaded in the browser.

## 4. Folder structure

```
docs/
public/
scripts/seed.ts
src/
  proxy.ts
  app/
    (marketing)/          home, about, contact, privacy, terms
    (marketing)/projects/ listing and [slug]
    (marketing)/ideas/
    (marketing)/resources/ MDX guides
    (auth)/               sign-in, sign-up
    dashboard/            saved projects
    admin/                projects, ideas, messages
    api/                  contact, events, admin/uploads
    sitemap.ts  robots.ts  not-found.tsx  error.tsx
  components/
    ui/  layout/  home/  projects/  access/  admin/
  server/                 marked "server-only"
    db/                   connection, models
    services/             projects, ideas, messages, bookmarks, analytics
    auth/                 requireUser, requireAdmin
    security/             arcjet, request limits
    email/
  lib/
    repo-access/          repository URL validation, link builders
    validation/           Zod schemas
    seo/  env/  utils/
  types/
tests/  unit/  integration/  e2e/
```

## 5. Project access engine

### What a website can and cannot do

Read from the Git extension shipped with the installed VS Code 1.151.1:

- `vscode://vscode.git/clone?url=<encoded>` runs VS Code's `git.clone` command.
- It also accepts `ref=<branch>`, and rejects malformed refs.
- If Git is missing, VS Code itself offers a link to download it.
- The user picks the destination folder. Nothing is installed or executed by us.

Limits the interface must state honestly:

- A page **cannot reliably detect** whether VS Code is installed. No browser API exists.
  The launcher watches for the page losing focus after the click. If it does not within about
  two seconds, it shows help worded as "Didn't open?", never "VS Code is not installed".
- Dependencies are never installed automatically.
- Phones cannot use this flow. Small touch devices get ZIP, copy and share options first.

### Link rules

The database stores a normalised `owner`, `repo` and `branch`. All links are built from those by
one module, so an arbitrary URL can never reach a button.

| Method | Link |
| --- | --- |
| VS Code | `vscode://vscode.git/clone?url=` + encoded `https://github.com/{owner}/{repo}.git` |
| ZIP | `https://github.com/{owner}/{repo}/archive/refs/heads/{branch}.zip` |
| Command | `git clone https://github.com/{owner}/{repo}.git` |

Validation accepts only `https://github.com/{owner}/{repo}`: no credentials, ports, query strings,
other hosts or extra path segments. When a project is saved, the server also confirms through the
GitHub API that the repository exists and is public. Cursor support uses its own scheme and will be
offered only after testing with Cursor installed; until then, Cursor users get written steps.

The ZIP is a plain link to GitHub, which was confirmed to return `application/zip`. We do not proxy
it: that would add cost and an abuse target.

### Setup assistant

Most of the existing repositories have separate `backend` and `frontend` folders, so the single
`installCommand` and `startCommand` in the brief cannot describe them. The schema stores ordered
steps instead, each with its own folder and commands. Commands are shown one per line, because
`&&` fails in Windows PowerShell 5.1.

## 6. Authentication and authorisation

- The homepage, project pages (summary, screens and price), ideas, about and contact pages are public.
  `/projects/[slug]/buy` and `/projects/[slug]/inside` (architecture and setup) require an account.
- Public pages never run Clerk's proxy, so they stay static and crawlers are not redirected.
- An account later adds saved projects.
- "Request to buy" is a server action that checks the session, reads the price from MongoDB and sends the
  request like a contact message. It never charges anyone.
- A project with a price or with `sourceAvailable: false` never sends its repository address to the browser.
- Admin status is `publicMetadata.role = "admin"` in Clerk, editable only from Clerk's dashboard or
  secret key. It is checked on the server for every admin page and mutation.
- The role is not duplicated in MongoDB, which avoids two sources of truth disagreeing.

## 7. Security

| Risk | Control |
| --- | --- |
| Contact spam | Arcjet limits and bot detection, honeypot, server-side Zod |
| Malicious repository URL | Strict parsing, owner/repo storage, links built server-side |
| Open redirect | No user-supplied redirect targets; Clerk redirects are allow-listed |
| Unsafe upload | Admin only, size limit, content sniffing, re-encoding, SVG rejected |
| CSRF | Origin check on mutating Route Handlers; Server Actions check origin already |
| XSS | React escaping; long text rendered from sanitised Markdown |
| Data leaks | DTOs, `server-only`, validated environment, generic error messages |
| Clickjacking, sniffing | CSP, `frame-ancestors 'none'`, `nosniff`, HSTS, Referrer-Policy |

**CSP trade-off:** a nonce-based policy would make every page render dynamically and lose caching.
The plan uses a static allow-list policy with `'unsafe-inline'` for scripts. It is weaker against
injected scripts, so no raw HTML is ever rendered from the database.

**If Arcjet is unavailable**, contact submissions still pass the honeypot, validation and a
MongoDB-backed limit.

## 8. SEO

- Every project has a unique title, description, canonical URL and social image.
- Filtered listing URLs canonicalise to `/projects`, avoiding thin duplicates.
- Structured data: `Person`, `WebSite`, `Organization`, `BreadcrumbList`, and `SoftwareSourceCode`
  for projects. `SoftwareApplication` is used only for projects with a working live app.
- `/resources` launches only with real guides, not placeholder posts.
- GA4 loads only when configured and only after consent.
- Indexing and ranking cannot be guaranteed.

"Open source" is a specific claim. None of the public repositories has a licence, so the site will
say "source code available" until licences are added.

## 9. Design direction

- Near-black neutral surfaces, one accent colour, hairline borders, radius of 8 to 12 px.
- Glass treatment only on the scrolled navbar and dialogs.
- The hero demonstrates the product: a preview that steps through Discover, Preview and Launch.
- Entrance animation uses transform and opacity only. The heading is visible in server HTML so
  animation never delays Largest Contentful Paint.
- `prefers-reduced-motion` removes movement and keeps every piece of content.

The brief gives two versions of the hero text and secondary button. The plan uses section 4's
version, since it is the more detailed specification. "Suggest a Project" moves to the ideas section.

## 10. External constraints

| Constraint | Effect |
| --- | --- |
| Clerk production requires a domain you own; `*.vercel.app` is not accepted | **A custom domain is needed to launch** |
| Resend's test sender only delivers to your own account email | Fine for contact alerts in development; verify the domain before launch |
| `create-next-app` rejects a folder name with capitals as a package name | Scaffold as `techmatters` in a temporary folder, then move in |
| GitHub's unauthenticated API allows 60 requests an hour | Check repositories on admin save, not on page views |
