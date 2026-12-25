# TechMatters

A platform for discovering, previewing and launching full-stack projects without needing to know GitHub.

Built with Next.js, TypeScript, Tailwind CSS and MongoDB. Development is phased; see the
[roadmap](docs/ROADMAP.md) and [checklist](docs/CHECKLIST.md).

## Local development (Windows)

You need Node.js 22.14 or newer (24 LTS recommended, and required from Phase 8) and a MongoDB database.

1. Install packages:

   ```powershell
   npm install
   ```

2. Create your environment file, then fill in `MONGODB_URI` and the two Clerk keys:

   ```powershell
   Copy-Item .env.example .env.local
   ```

3. Add the starter data. This only adds missing records, so it is safe to run again:

   ```powershell
   npm run seed
   ```

4. Start the site at http://localhost:3000:

   ```powershell
   npm run dev
   ```

If PowerShell refuses to run `npm` because scripts are disabled, use `npm.cmd` in its place.

### MongoDB Atlas

1. Create a free cluster and a database user with read and write access.
2. Under Network Access, allow your current IP address.
3. Choose Connect, then Drivers, and copy the connection string into `.env.local`.
4. Add a database name before the `?`, for example `...mongodb.net/techmatters_dev?...`.

Special characters in the password must be URL-encoded. Use a separate database for production.

### Emails

Contact messages and orders are always saved first. Emails about them need one of these in `.env.local`:

- **Gmail (free, reaches buyers):** turn on 2-Step Verification, create an app password at
  myaccount.google.com/apppasswords, then set `GMAIL_USER` and `GMAIL_APP_PASSWORD`.
- **Resend:** set `RESEND_API_KEY`. Until you verify a domain and set `CONTACT_FROM_EMAIL`, it only delivers to the
  Resend account's own address, so buyers get no email.

Set `CONTACT_TO_EMAIL` to the address that should receive messages and orders. Gmail is used when both are set.

### UPI payments

Set `UPI_ID` (for example `name@okaxis`) and, if needed, `UPI_NAME`. Buyers pay you directly by QR code or UPI app, with no
gateway and no fee from this site. Nothing can confirm such a payment automatically, so orders wait at `/admin/orders` until
you find the money in your own bank or UPI app and confirm it. That page opens only for an account whose verified email is
`CONTACT_TO_EMAIL`.

Run `npm run seed` once after updating, so the database gets the index that stops one payment paying for two orders.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build`, `npm start` | Production build and server |
| `npm run typecheck`, `npm run lint` | Static checks |
| `npm run test:unit` | Fast tests, no services needed |
| `npm run test:integration` | Database tests on a temporary local MongoDB |
| `npm run test:e2e` | Builds the site, then runs browser and accessibility tests |
| `npm run seed` | Add starter projects and ideas |

Component previews are at http://localhost:3000/design while `npm run dev` is running.

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Database](docs/DATABASE.md)
