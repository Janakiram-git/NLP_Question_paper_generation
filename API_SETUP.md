# 🔑 Quick Setup Guide

## Problem: "Processing..." stuck / Questions not generating

**Cause:** Google Gemini API key is not configured.

## ✅ Fix in 3 Steps:

### 1️⃣ Get Your Free API Key
Visit: **https://makersuite.google.com/app/apikey**
- Sign in with Google
- Click "Create API Key"
- Copy the key (starts with `AIza...`)

### 2️⃣ Add to .env File
Open `.env` in your project root and replace the placeholder:

**Before:**
```
REACT_APP_GEMINI_API_KEY=your_actual_api_key_here
```

**After:**
```
REACT_APP_GEMINI_API_KEY=AIzaSyB_your_real_key_here_xyz123
```

### 3️⃣ Restart Server
```bash
# Stop server: Ctrl+C
npm start
```

## ✅ Test
1. Upload PDF
2. Click "Generate Questions"
3. Should work now! 🎉

---

**Still having issues?** Check the browser console (F12) for errors.

