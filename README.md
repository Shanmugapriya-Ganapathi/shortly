# TinyLink - URL Shortener

A modern URL shortener service built with Next.js, TypeScript, and Neon Postgres. Similar to bit.ly, it allows users to shorten URLs, view click statistics, and manage links.

## Features

- ✅ Create short links with optional custom codes (6-8 alphanumeric characters)
- ✅ Automatic code generation if no custom code is provided
- ✅ URL validation before saving
- ✅ Global uniqueness check for custom codes (409 error if exists)
- ✅ Click tracking with total clicks and last clicked timestamp
- ✅ 302 redirects to original URLs
- ✅ Delete links (returns 404 after deletion)
- ✅ Dashboard with search/filter functionality
- ✅ Individual stats page for each link
- ✅ Health check endpoint
- ✅ Responsive, modern UI with Tailwind CSS

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: Neon Postgres (serverless)
- **Styling**: Tailwind CSS
- **Validation**: Zod

## Getting Started

### Prerequisites

- **Node.js 18+** - Download from [nodejs.org](https://nodejs.org/) if not installed
- **npm** (comes with Node.js)
- **A Neon Postgres database** (free tier available at [neon.tech](https://neon.tech))
- **Git** (optional, for cloning)

### Step-by-Step Setup Guide

#### Step 1: Verify Node.js Installation

Open PowerShell (Windows) or Terminal (Mac/Linux) and check:

```bash
node --version
npm --version
```

If you see version numbers, you're good! If not, install Node.js from [nodejs.org](https://nodejs.org/).

#### Step 2: Navigate to Project Directory

```bash
cd E:\Python\shortly
```

(Or navigate to wherever you have the project)

#### Step 3: Install Dependencies

```bash
npm install
```

This installs all required packages (Next.js, React, Neon database driver, etc.). Wait for completion - it may take 1-2 minutes.

#### Step 4: Set Up Neon Postgres Database

1. Go to [neon.tech](https://neon.tech) and sign up for a free account
2. Click **"Create a project"** or **"New Project"**
3. Choose a project name and select a region (closest to you)
4. After creation, you'll see a connection string that looks like:
   ```
   postgresql://username:password@ep-xxx-xxx.region.aws.neon.tech/dbname?sslmode=require
   ```
5. **Copy this entire connection string** - you'll need it in the next step
6. You can find it later in your Neon dashboard under "Connection Details"

#### Step 5: Configure Environment Variables

**On Windows (PowerShell):**

```powershell
Copy-Item .env.example .env
```

**On Linux/Mac:**

```bash
cp .env.example .env
```

Now edit the `.env` file:

1. Open `.env` in a text editor (VS Code, Notepad++, or any text editor)
2. Replace the `DATABASE_URL` line with your actual Neon connection string:
   ```
   DATABASE_URL=postgresql://username:password@ep-xxx-xxx.region.aws.neon.tech/dbname?sslmode=require
   ```
   (Paste your actual connection string here)
3. Keep `BASE_URL` as `http://localhost:3000` for local development:
   ```
   BASE_URL=http://localhost:3000
   ```

**Important Notes:**

- Make sure there are **no spaces** around the `=` sign
- Don't add quotes around the values
- The connection string should be on a **single line**
- Make sure the connection string includes `?sslmode=require` at the end

#### Step 6: Start the Development Server

```bash
npm run dev
```

You should see output like:

```
  ▲ Next.js 14.0.4
  - Local:        http://localhost:3000
  - Ready in 2.3s
```

**⚠️ Keep this terminal window open** - the server needs to keep running. Don't close it!

#### Step 7: Open the Application

1. Open your web browser (Chrome, Firefox, Edge, etc.)
2. Navigate to: **http://localhost:3000**
3. You should see the TinyLink dashboard with a header and empty table

#### Step 8: Test the Application

1. Click the **"+ Add Link"** button
2. Enter a URL in the "Target URL" field (e.g., `https://example.com`)
3. Optionally enter a custom code (6-8 alphanumeric characters like `mylink1`)
4. Click **"Create Link"**
5. You should see your link appear in the table below
6. Try clicking on the short code or "Stats" to view details

**Note:** The database tables are automatically created on first use, so the first operation might take a moment.

### Troubleshooting

**❌ "Network error. Please try again."**

- Make sure `npm run dev` is running in a terminal
- Check that you see "Ready" message in the terminal
- Verify your `.env` file has the correct `DATABASE_URL`

**❌ Database connection errors**

- Verify your `DATABASE_URL` in `.env` is correct and complete
- Check that your Neon database is active (not paused) in the Neon dashboard
- Ensure the connection string includes `?sslmode=require` at the end
- Try copying the connection string again from Neon dashboard
- **📖 See [NEON_DATABASE_SETUP.md](NEON_DATABASE_SETUP.md) for detailed step-by-step instructions on verifying and activating your Neon database**

**❌ Port 3000 is already in use**

- Stop the other application using port 3000, or
- Change the port: `npm run dev -- -p 3001`
- Then access the app at `http://localhost:3001`

**❌ "Cannot find module" errors**

- Run `npm install` again
- Delete `node_modules` folder and `package-lock.json`, then run `npm install`

**❌ Dependencies installation fails**

- Make sure you have Node.js 18+ installed
- Try clearing npm cache: `npm cache clean --force`
- Then run `npm install` again

**To stop the server:**

- Press `Ctrl + C` in the terminal where `npm run dev` is running

## Deployment

### Vercel (Recommended for Next.js)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Add environment variables:
   - `DATABASE_URL`: Your Neon Postgres connection string
   - `BASE_URL`: Your Vercel deployment URL (e.g., `https://your-app.vercel.app`)
4. Deploy!

### Railway

1. Create a new project on [Railway](https://railway.app)
2. Connect your GitHub repository
3. Add environment variables:
   - `DATABASE_URL`: Your Neon Postgres connection string
   - `BASE_URL`: Your Railway deployment URL
4. Deploy!

### Render

1. Create a new Web Service on [Render](https://render.com)
2. Connect your GitHub repository
3. Set build command: `npm install && npm run build`
4. Set start command: `npm start`
5. Add environment variables:
   - `DATABASE_URL`: Your Neon Postgres connection string
   - `BASE_URL`: Your Render deployment URL
6. Deploy!

## Database Setup

The application uses Neon Postgres. Sign up for a free account at [neon.tech](https://neon.tech) and create a new project. Copy the connection string and add it to your `.env` file as `DATABASE_URL`.

The database schema is automatically created on first run:

```sql
CREATE TABLE links (
  code VARCHAR(8) PRIMARY KEY,
  target_url TEXT NOT NULL,
  clicks INTEGER DEFAULT 0,
  last_clicked TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## API Endpoints

### Create Link

```
POST /api/links
Body: { "url": "https://example.com", "code": "optional" }
Response: 201 with link object, or 409 if code exists
```

### List All Links

```
GET /api/links
Response: 200 with array of links
```

### Get Link Stats

```
GET /api/links/:code
Response: 200 with link object, or 404 if not found
```

### Delete Link

```
DELETE /api/links/:code
Response: 200 with success, or 404 if not found
```

### Health Check

```
GET /healthz
Response: 200 with { "ok": true, "version": "1.0", "uptime": seconds }
```

## Routes

- `/` - Dashboard (list, add, delete links)
- `/code/:code` - Stats page for a specific link
- `/:code` - Redirect to original URL (302)
- `/healthz` - Health check endpoint

## Code Validation Rules

- Custom codes must be 6-8 alphanumeric characters: `[A-Za-z0-9]{6,8}`
- Codes are globally unique across all users
- If a custom code already exists, returns 409 Conflict

## Testing

The application follows the specified URL conventions for automated testing:

- All routes are public (no authentication required)
- Redirects use HTTP 302 status
- Deleted links return 404
- Health endpoint returns 200 with JSON response

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── links/
│   │   │   ├── route.ts          # POST, GET /api/links
│   │   │   └── [code]/route.ts   # GET, DELETE /api/links/:code
│   │   └── healthz/route.ts      # GET /healthz
│   ├── code/[code]/page.tsx      # Stats page
│   ├── [code]/route.ts           # Redirect handler
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Dashboard
│   └── globals.css               # Global styles
├── lib/
│   ├── db.ts                     # Database functions
│   └── validation.ts             # Validation schemas
├── .env.example                  # Environment variables template
└── README.md                     # This file
```

## License

MIT
