# Quick Start Guide - TinyLink

## 🚀 Quick Setup (5 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Get Database URL
- Go to [neon.tech](https://neon.tech)
- Sign up / Login
- Create a new project
- Copy the connection string

### 3. Setup Environment
```powershell
# Windows
Copy-Item .env.example .env

# Mac/Linux
cp .env.example .env
```

Edit `.env` and paste your Neon connection string:
```
DATABASE_URL=your_neon_connection_string_here
BASE_URL=http://localhost:3000
```

### 4. Start Server
```bash
npm run dev
```

### 5. Open Browser
Go to: **http://localhost:3000**

## ✅ Verify It Works

1. Click **"+ Add Link"**
2. Enter: `https://example.com`
3. Click **"Create Link"**
4. See your link in the table!

## 🆘 Common Issues

**Server not running?** → Run `npm run dev`

**Database error?** → Check your `DATABASE_URL` in `.env`

**Port in use?** → Use `npm run dev -- -p 3001`

---

For detailed instructions, see [README.md](README.md)

