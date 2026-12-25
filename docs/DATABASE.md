# Database design

MongoDB Atlas through Mongoose. Separate databases for development and production.

## Project

| Field | Type | Rules |
| --- | --- | --- |
| `title` | string | required, max 100 |
| `slug` | string | required, unique, lowercase and hyphens |
| `shortDescription` | string | required, max 200 |
| `fullDescription` | string | Markdown, sanitised when rendered |
| `objectives` | string[] | |
| `category` | enum | `full-stack`, `ai`, `saas`, `backend`, `frontend`, `cloud-devops` |
| `difficulty` | enum | `beginner`, `intermediate`, `advanced` |
| `technologies` | string[] | normalised slugs, for filtering |
| `features` | string[] | |
| `frontendDetails`, `backendDetails`, `databaseDetails`, `architecture` | string | optional; empty sections are hidden |
| `screenshots` | subdocument[] | `url`, `alt` (required), `caption`, `width`, `height`, `device` (`desktop` or `mobile`), `order` |
| `repo` | subdocument | `owner`, `name`, `branch`, `verifiedAt` |
| `liveUrl` | string | optional, HTTPS only |
| `prerequisites` | string[] | for example "Node.js 20 or newer" |
| `setupSteps` | subdocument[] | see below |
| `environmentVariables` | subdocument[] | `name`, `description`, `required`, `example`, `file` |
| `featured`, `published` | boolean | default `false` |
| `seoTitle`, `seoDescription` | string | fall back to title and short description |
| `publishedAt`, `createdAt`, `updatedAt` | date | |

`setupSteps` replaces `packageManager`, `installCommand` and `startCommand` from the brief, so that
multi-folder projects can be described:

```ts
{
  title: "Start the API",
  cwd: "backend",             // relative to the project root
  packageManager: "npm",      // npm | pnpm | yarn | bun | pip | uv | poetry | none
  commands: ["npm install", "npm run dev"],
  note: "Runs on http://localhost:5000"
}
```

`repo` replaces `githubUrl`. The admin form still accepts a pasted GitHub URL and parses it.

`environmentVariables.example` holds placeholders only. The admin form warns if a value looks like
a real credential.

Indexes:

- `{ slug: 1 }` unique
- `{ published: 1, publishedAt: -1 }` for the listing
- `{ published: 1, featured: 1, publishedAt: -1 }` for the homepage
- `{ published: 1, technologies: 1 }` for filters
- text index on `title`, `shortDescription`, `technologies`

## ProjectIdea

`title`, `slug` (unique), `description`, `category` (`beginner`, `intermediate`,
`advanced-full-stack`, `ai-agentic`, `saas`, `cloud-devops`), `difficulty`, `technologies`,
`features`, `learningOutcomes`, `published`, `order`, timestamps.

Index: `{ published: 1, category: 1, order: 1 }`

## ContactMessage

`name`, `email`, `subject`, `message`, `status` (`new`, `read`, `replied`, `archived`),
`emailDelivered`, `createdAt`.

The message is saved before the email is sent, so a Resend outage cannot lose it. IP addresses are
not stored.

Index: `{ status: 1, createdAt: -1 }`

## orders

`reference` (unique, random), `clerkId`, `slug`, `title`, `priceInr`, `name`, `email`, `note`, `status` (`awaiting-payment`,
`checking`, `paid`, `completed`), `utr`, `paymentNotFound`, `delivery`, `buyerEmailed`, `history` (event and time of each step),
`createdAt`.

Title and price are copied when the order is placed. `utr` has a partial unique index, so one UPI payment can pay for one
order only. A reported `utr` is a claim, not proof: only the owner can set `paid`, and only the buyer can then set `completed`.

## User

`clerkId` (unique), `savedProjects` (project IDs), timestamps. Created on the first save.

Name, email and avatar stay in Clerk, and the role stays in Clerk metadata. This differs from the
suggested model because the brief also asks us not to store unnecessary personal information.

## ProjectStat

Daily counters: `project`, `day`, `views`, `vscodeClicks`, `zipClicks`, `copyClicks`, `demoClicks`.

Index: `{ project: 1, day: 1 }` unique. Counts are atomic increments with no visitor identifiers.
These count **clicks**: neither a finished clone nor a completed download is visible to the site.

## RateLimit

Fallback limiter for the contact form: `key` (salted hash), `count`, `expiresAt`, with a unique index
on `key` and a TTL index on `expiresAt`.
