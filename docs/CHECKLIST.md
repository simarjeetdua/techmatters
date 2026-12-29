# Feature checklist

An item is ticked only after it has been tested.

## Phase 1: Planning
- [x] Inspect folder and toolchain
- [x] Check package compatibility
- [x] Verify the VS Code clone handler and GitHub ZIP links
- [x] Architecture, database design, roadmap
- [x] Approach approved

## Phase 2: Foundation
- [ ] Node.js 24 LTS installed (22.14 works until Phase 8)
- [x] Git repository with `.gitignore` covering all `.env` files except `.env.example`
- [x] Next.js, strict TypeScript, Tailwind, shadcn/ui
- [x] Linting, Vitest, Playwright
- [x] Validated environment and complete `.env.example`
- [x] Database connection, models and indexes
- [x] Seed script with real project data
- [x] Local development guide

## Phase 3: Design system
- [x] Colour, type, spacing and motion tokens
- [x] Navbar with scroll effect and mobile menu
- [x] Footer
- [x] Buttons, cards, badges, dialogs, skeletons
- [x] Reduced-motion support and visible focus styles
- [x] 404 and error pages

## Phase 4: Homepage
- [x] Hero with animated product preview
- [x] How It Works
- [x] Featured projects
- [x] Why TechMatters
- [x] Project ideas by category
- [x] Opening statement with a moving wall of project screens, full developer profile on About
- [x] Services with drawings that animate on scroll
- [x] Contact section (links and message form)
- [x] About, Privacy and Terms pages

## Phase 5: Marketplace
- [x] Project listing and responsive grid (signed-in visitors only)
- [ ] Search with suggestions
- [ ] Technology, difficulty and category filters
- [ ] Newest and alphabetical sorting
- [x] Empty and loading states
- [x] Animated project pages with screenshots, features, walkthrough, architecture and learning points
- [x] Prices in rupees (minimum 1,000) and orders for signed-in visitors
- [x] UPI payment by QR code or UPI app, and a page where the owner confirms payments
- [x] Emails to buyer and owner for each step of an order (needs Gmail or a verified domain)
- [x] Order tracking: list, progress, dated history and completion by the buyer
- [ ] A real order placed, paid and confirmed end to end
- [ ] Online payment (needs a decision and payment provider keys)
- [ ] Preview Studio: desktop and mobile views, lightbox, zoom, keyboard navigation
- [ ] Related and recently added projects
- [ ] Sharing

## Phase 6: Access engine
- [ ] Decide how buyers receive the code: projects with a price never show their repository link
- [ ] Repository URL parser with hostile-input tests
- [ ] Open in VS Code with fallback help
- [ ] Download ZIP
- [ ] Copy clone command and repository URL
- [ ] Requirements notice shown before access
- [ ] Setup wizard with per-folder commands
- [ ] Instructions for Cursor and other editors
- [ ] Mobile-appropriate options
- [ ] Access analytics
- [ ] Real clone, ZIP and setup tested on Windows

## Phase 7: Authentication and admin
- [x] Project pages are public; buying and the inside details require sign-in, checked on the server
- [ ] Sign up and sign in tried with a real account, including Google
- [ ] Account menu and profile
- [ ] Saved projects dashboard
- [x] Server-side admin check on every page and mutation
- [x] Project prices, publishing and featuring
- [ ] Project create, edit text and delete
- [ ] Screenshot upload and ordering
- [ ] Project ideas management
- [x] Contact message inbox
- [x] Admins approved and removed by the owner only
- [ ] Analytics view

## Phase 8: Security
- [ ] Arcjet rate limiting, bot detection and shield
- [ ] Security headers and CSP
- [ ] Origin checks and restrictive CORS
- [ ] Payload size limits
- [ ] Upload validation and re-encoding
- [ ] Safe errors and log review
- [ ] Security configuration guide

## Phase 9: Contact and email
- [x] Validated form with honeypot
- [x] Message stored before email is sent
- [ ] Resend notification (key added, needs a real delivery test)
- [x] Fallback rate limit
- [x] Email configuration guide (README)

## Phase 10: SEO
- [x] Unique metadata and canonical URLs
- [x] Open Graph and Twitter images
- [x] Structured data about TechMatters as an organisation, without naming a founder
- [x] About page with both founders, and projects from both
- [x] Sitemap and robots.txt
- [ ] Resources section with real guides
- [ ] Search Console verification tag and guide
- [ ] GA4 with consent

## Phase 11: Testing
- [ ] End-to-end tests for public, user and admin journeys
- [ ] Authorisation tests
- [ ] Rate-limit and bot tests
- [ ] Accessibility audit
- [ ] Mobile layouts
- [ ] Lighthouse results recorded

## Phase 12: Deployment
- [ ] Atlas production database
- [ ] Custom domain
- [ ] Clerk and Resend production setup
- [x] Vercel production deployment
- [ ] Search Console submission
- [ ] Deployment guide
