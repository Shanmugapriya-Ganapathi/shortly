# Step-by-Step: Verify and Activate Neon Database

## Step 1: Log in to Neon

1. Open your web browser
2. Go to **https://neon.tech**
3. Click **"Sign In"** (top right corner) if you're not already logged in
4. Enter your email and password, or sign in with GitHub/Google if you used that method

## Step 2: Navigate to Your Project

1. After logging in, you'll see your **Dashboard**
2. Look for your project in the list (it will show your project name)
3. **Click on your project name** to open it

## Step 3: Check Database Status

Once you're inside your project, look for:

### Option A: Database Status Indicator

- Look at the top of the page for a status indicator
- You might see:
  - **🟢 "Active"** or **"Running"** - Database is active ✅
  - **🟡 "Paused"** or **"Sleeping"** - Database needs to be resumed ⚠️
  - **🔴 "Stopped"** - Database is stopped

### Option B: Connection Details Section

1. Look for a section called **"Connection Details"** or **"Connection String"**
2. This section might show:
   - If the database is paused, you'll see a message like "Database is paused" or "Resume database"
   - If active, you'll see the connection string displayed

## Step 4: Resume the Database (If Paused)

If your database shows as **"Paused"** or **"Sleeping"**:

1. Look for a button that says:

   - **"Resume"**
   - **"Wake Up"**
   - **"Activate"**
   - Or a **play icon (▶️)**

2. **Click the Resume/Activate button**
3. Wait 10-30 seconds for the database to wake up
4. You should see the status change to **"Active"** or **"Running"**

## Step 5: Get Your Connection String

Once the database is active:

1. Find the **"Connection Details"** section
2. Look for **"Connection String"** or **"Postgres connection string"**
3. You'll see a connection string that looks like:
   ```
   postgresql://username:password@ep-xxx-xxx.region.aws.neon.tech/dbname?sslmode=require
   ```
4. **Click the "Copy" button** (usually a copy icon 📋) next to the connection string
5. This copies the full connection string to your clipboard

## Step 6: Update Your .env File

1. Open your project folder in a text editor (VS Code, Notepad++, etc.)
2. Open the `.env` file
3. Find the line that says:
   ```
   DATABASE_URL=postgresql://user:password@host:port/database?sslmode=require
   ```
4. **Replace the entire value** after `DATABASE_URL=` with your copied connection string
5. Make sure there are **no spaces** around the `=` sign
6. The line should look like:
   ```
   DATABASE_URL=postgresql://username:password@ep-xxx-xxx.region.aws.neon.tech/dbname?sslmode=require
   ```
7. **Save the file**

## Step 7: Restart Your Development Server

1. Go back to your terminal where `npm run dev` is running
2. Press **Ctrl + C** to stop the server
3. Start it again:
   ```bash
   npm run dev
   ```
4. Wait for the "Ready" message
5. Try creating a link again in your browser

## Visual Guide - What to Look For

### Active Database ✅

- Status shows: "Active", "Running", or green indicator
- Connection string is visible and can be copied
- No "Resume" or "Wake Up" button visible

### Paused Database ⚠️

- Status shows: "Paused", "Sleeping", or yellow/orange indicator
- Message like: "Your database is paused"
- Button visible: "Resume", "Wake Up", or play icon (▶️)
- Connection string might be grayed out or hidden

## Troubleshooting

### Can't Find Your Project?

- Check if you're logged into the correct Neon account
- Look in the sidebar for "Projects" menu
- Create a new project if you don't have one yet

### Can't Find Connection String?

- Look for tabs/sections: "Connection Details", "Settings", "Database"
- Some dashboards show it in a sidebar or dropdown menu
- Try clicking on your database name or branch name

### Database Won't Resume?

- Wait a bit longer (can take up to 1 minute)
- Refresh the page
- Try clicking Resume again
- Check your internet connection

### Still Having Issues?

- Make sure you're using the correct Neon account
- Verify the connection string includes `?sslmode=require` at the end
- Check that there are no extra spaces or characters in your `.env` file
- Try copying the connection string again from Neon dashboard

## Quick Checklist

- [ ] Logged into neon.tech
- [ ] Found my project
- [ ] Checked database status (Active/Paused)
- [ ] Resumed database if it was paused
- [ ] Copied the connection string
- [ ] Updated `.env` file with the connection string
- [ ] Restarted the development server (`npm run dev`)
- [ ] Tried creating a link again

---

**Note:** Neon's free tier automatically pauses databases after a period of inactivity to save resources. This is normal! Just resume it when you need to use it.
