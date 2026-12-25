# Development roadmap

Each phase ends with type checking, linting, tests and a production build passing, then an update to
[CHECKLIST.md](CHECKLIST.md).

| Phase | Delivers | Done when |
| --- | --- | --- |
| 1. Planning | These documents | You approve the approach |
| 2. Foundation | Next.js, TypeScript, Tailwind, validated environment, database connection, models, seed script | App builds; seed fills a development database |
| 3. Design system | Tokens, typography, navbar, footer, buttons, cards, dialogs | Keyboard and 360 px checks pass |
| 4. Homepage | All homepage sections with animation | Works with reduced motion; every link resolves |
| 5. Marketplace | Listing, search, filters, detail pages, Preview Studio gallery | Filters survive reload and sharing |
| 6. Access engine | VS Code launcher, ZIP, copy, setup wizard | Real clone and ZIP tested on this Windows PC |
| 7. Auth and admin | Clerk, saved projects, admin dashboard, uploads | Non-admin requests to every admin endpoint are refused |
| 8. Security | Arcjet, headers, limits, upload checks | Automated abuse tests pass |
| 9. Contact and email | Form, storage, notification | Message arrives; survives an email failure |
| 10. SEO | Metadata, structured data, sitemap, consent, GA4, first guides | Structured data validates |
| 11. Testing | Full end-to-end, accessibility and Lighthouse passes | Report written with real results |
| 12. Deployment | Vercel, Atlas, domain, Search Console guide | Production smoke test passes |

Two adjustments to the brief's order:

- URL validation and server-side authorisation ship with the features that need them in Phases 6
  and 7. Phase 8 hardens and tests them; they are never temporarily missing.
- Projects are sold (1,000 rupees minimum), so Phase 6 "Open in VS Code" and "Download ZIP" apply to
  buyers, not every visitor.
- The contact form, sign-in for exploring projects and basic project pages were brought forward into
  Phase 4 at the owner's request.

## What is needed from you

| Before | Item |
| --- | --- |
| Now | Rotate the exposed credentials described below |
| Phase 2 | Node.js 24 LTS; a MongoDB Atlas development connection string |
| Phase 5 | Choice of launch projects; real screenshots |
| Phase 7 | Clerk application keys; Vercel Blob store |
| Phase 8 | Arcjet key |
| Phase 9 | Resend key; address that should receive messages |
| Phase 12 | A domain name; Vercel account |
| Any time | Short bio and achievements; licence for each repository |

Secrets go into `.env.local`, never into chat or a commit.

## Blocker: exposed credentials

Real-looking credentials are readable in three public repositories:

| Repository | Exposed |
| --- | --- |
| `WorkLance-AI-Powered-jobHunt` | Atlas connection string with password, JWT and token secrets |
| `CRM-BOOKING-SYSTEM` | Atlas connection string with password, JWT secret, Razorpay test key and secret |
| `AI-FINANCE-MANAGEMENT` (ExpenseX) | Atlas connection string, Clerk secret key, Arcjet key. The file was deleted on 2026-08-16 but remains in earlier commits |

Whether the credentials still work was not tested. Deleting the files is not enough, because they
stay in Git history. For each repository:

1. Change the Atlas database user's password and review the network access list.
2. Generate new JWT and token secrets.
3. Regenerate the Razorpay test keys, the Clerk secret key and the Arcjet key.
4. Update the deployed app's environment variables.
5. Remove `.env` from Git, add it to `.gitignore`, and commit an `.env.example`.

TechMatters would send more people to these repositories, so none of their source links is shown until this is done.
WorkLance and BookFlow CRM are listed with `sourceAvailable: false`, which hides the repository.
ExpenseX is seeded as unpublished.

## Candidate launch projects

Based on public repository metadata and `package.json` files. The code has not been reviewed or run.
"Live" means the URL returned a successful response, not that its features work.

| Repository | Stack | Live | Before publishing |
| --- | --- | --- | --- |
| PrepFlow | React, Express, MongoDB, LangChain, Mistral | Yes | Remove the committed `.git-backup` folder and history bundle (no committed `.env` secrets found in the bundle) |
| AI-FINANCE-MANAGEMENT (ExpenseX) | Next.js, Express, MongoDB, Clerk | No | Rotate credentials, add a README, replace invented statistics such as "50K+ Active Users" |
| WorkLance | React, Express, MongoDB, JWT | Yes | Rotate credentials |
| Real-Time-User-Editor | React, Monaco, Yjs, Socket.IO | **Listed URL is dead** | Remove or fix the URL |
| student-auth-system | Express, MongoDB, JWT | API only | Stop logging tokens; leave the password hash out of the profile update reply |
| AI-Emotion-Detector-app | Next.js, MongoDB, face-api | Yes | None found |
| CRM-BOOKING-SYSTEM | React, Express, MongoDB, Razorpay | Yes | Rotate credentials, add a README, remove committed `node_modules` |
| blog-generator | React, Express, MongoDB | Yes | None found |
| student-auth-system | Express, MongoDB, JWT | No | None found |
| flat-finder-indore | Python, MapLibre | No | None found |

Recommended first three: PrepFlow, Real-Time-User-Editor and AI-Emotion-Detector, with ExpenseX and
WorkLance following once their credentials are rotated.

Leave out `message-bomber-creator`, which would hurt the site's credibility, and empty or practice
repositories. AI-Multi-Chat-App also needs 3,788 committed `node_modules` files removed first.

Almost no repository contains screenshots, and previewing before download is central to the product.
Capturing them is the largest content task.
