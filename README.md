# 📚 Learning Workbook — Haydar & Zahra

An interactive NSW Curriculum workbook for Year 1 (Haydar) and Year 4 (Zahra).

## Subjects
- 🔢 Maths
- 📖 English
- 🔬 Science
- 🏛️ History
- 🌏 Geography
- 🕌 Religion (Shia Islamic Theology)
- 🔤 Spelling
- ✍️ Writing (with AI feedback)
- 🧠 Rational Thinking

## Features
- 250+ questions per subject, 5 random per session
- AI-powered writing feedback (Claude API)
- Animated characters, confetti, star rewards
- Works on phone, tablet and desktop

## Deploy to Vercel (recommended)
1. Push this folder to a GitHub repo
2. Go to vercel.com → New Project → Import your repo
3. Click Deploy — done!

## Deploy to GitHub Pages
1. In `vite.config.js`, change `base: '/'` to `base: '/your-repo-name/'`
2. Push to GitHub
3. Run: `npm run build`
4. Push the `dist/` folder to your `gh-pages` branch
   OR use the `gh-pages` npm package:
   ```
   npm install --save-dev gh-pages
   npm run build && npx gh-pages -d dist
   ```

## Run locally
```
npm install
npm run dev
```
