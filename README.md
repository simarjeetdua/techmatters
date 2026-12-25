# DevLaunch

A platform for discovering, previewing and launching full-stack projects without needing to know GitHub.

Built with Next.js, TypeScript, Tailwind CSS and MongoDB. Development is phased; see the
[roadmap](docs/ROADMAP.md) and [checklist](docs/CHECKLIST.md).

## Local development (Windows)

You need Node.js 22.14 or newer (24 LTS recommended, and required from Phase 8) and a MongoDB database.

1. Install packages:

   ```powershell
   npm install
   ```

2. Create your environment file, then fill in `MONGODB_URI`:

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
4. Add a database name before the `?`, for example `...mongodb.net/devlaunch_dev?...`.

Special characters in the password must be URL-encoded. Use a separate database for production.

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
