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
- [ ] Hero with animated product preview
- [ ] How It Works
- [ ] Featured projects
- [ ] Why DevLaunch
- [ ] Project ideas by category
- [ ] Developer profile
- [ ] Contact section
- [ ] About, Privacy and Terms pages

## Phase 5: Marketplace
- [ ] Project listing and responsive grid
- [ ] Search with suggestions
- [ ] Technology, difficulty and category filters
- [ ] Newest and alphabetical sorting
- [ ] Empty and loading states
- [ ] Project detail pages
- [ ] Preview Studio: desktop and mobile views, lightbox, zoom, keyboard navigation
- [ ] Related and recently added projects
- [ ] Sharing

## Phase 6: Access engine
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
- [ ] Sign up, sign in, Google sign-in
- [ ] Account menu and profile
- [ ] Saved projects dashboard
- [ ] Server-side admin check on every page and mutation
- [ ] Project create, edit, delete, publish and feature
- [ ] Screenshot upload and ordering
- [ ] Project ideas management
- [ ] Contact message inbox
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
- [ ] Validated form with honeypot
- [ ] Message stored before email is sent
- [ ] Resend notification
- [ ] Fallback rate limit
- [ ] Email configuration guide

## Phase 10: SEO
- [ ] Unique metadata and canonical URLs
- [ ] Open Graph and Twitter images
- [ ] Structured data
- [ ] Sitemap and robots.txt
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
- [ ] Vercel production deployment
- [ ] Search Console submission
- [ ] Deployment guide
