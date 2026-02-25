# ✍️ AI Humanizer

A personal tool that transforms AI-generated text into natural, human-sounding writing using Claude API.

## Features

- Removes AI buzzwords ("delve," "robust," "innovative," etc.)
- Varies sentence rhythm and structure
- Adds academic hedging and nuance
- Injects subtle author voice
- Breaks the "rule of three" pattern
- Supports up to 8,000 characters per request

---

## 🚀 Deploy to Vercel via GitHub

### Step 1 — Push to GitHub

1. Create a new repository on GitHub (e.g., `ai-humanizer`)
2. Upload or push all these files to that repository

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/ai-humanizer.git
git push -u origin main
```

### Step 2 — Connect to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with your GitHub account
2. Click **"Add New Project"**
3. Import your `ai-humanizer` repository
4. Vercel will auto-detect it as a Next.js project — no build settings needed

### Step 3 — Add your API Key

In the Vercel project settings, go to **Settings → Environment Variables** and add:

| Name | Value |
|------|-------|
| `ANTHROPIC_API_KEY` | `sk-ant-...` (your Claude API key) |

Get your API key from: [console.anthropic.com](https://console.anthropic.com)

### Step 4 — Deploy

Click **Deploy**. Vercel will build and host it automatically.

Every time you push to `main`, Vercel will auto-redeploy.

---

## 🔧 Local Development

```bash
npm install
```

Create a `.env.local` file:
```
ANTHROPIC_API_KEY=sk-ant-your-key-here
```

Run:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## ⚠️ Note

Keep your `.env.local` file out of GitHub — it's already in `.gitignore`. Your API key is only used server-side, never exposed to the browser.
