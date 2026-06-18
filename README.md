# AI Resume Analyzer

> Instantly match your resume to any job description using Google Gemini AI.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20App-6366f1?style=for-the-badge)](https://ai-resume-analyzer-wheat-xi.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-View%20Source-24292e?style=for-the-badge&logo=github)](https://github.com/lensigondaliya/ai-resume-analyzer)

---

## What It Does

Paste your resume and a job description, and the app uses Google Gemini to give you:

- **Match Score** — 0–100 rating of how well your resume fits the role
- **Matched Skills** — qualifications you already have that the job requires
- **Missing Skills** — gaps between your resume and the job description
- **Improvement Tips** — 3–5 specific, actionable suggestions to strengthen your application

## Live Demo

**[https://ai-resume-analyzer-wheat-xi.vercel.app](https://ai-resume-analyzer-wheat-xi.vercel.app)**

You'll need a free [Google Gemini API key](https://aistudio.google.com/app/apikey) to use the app.

## Tech Stack

| | |
|---|---|
| Framework | React 19 + Vite |
| AI Model | Google Gemini (`gemini-2.0-flash-lite`) |
| Styling | Plain CSS |
| Deployment | Vercel |
| Backend | None — API calls go directly from browser to Google |

## Getting Started Locally

### 1. Get a Gemini API Key

Create a free key at [Google AI Studio](https://aistudio.google.com/app/apikey).

### 2. Clone & Run

```bash
git clone https://github.com/lensigondaliya/ai-resume-analyzer.git
cd ai-resume-analyzer
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Use the App

1. Enter your Gemini API key
2. Paste your resume text
3. Paste the job description
4. Click **Analyze Match**

## Project Structure

```
src/
├── App.jsx      # Main component — UI and Gemini API logic
├── App.css      # Component styles
├── index.css    # Global styles
└── main.jsx     # React entry point
```

## Privacy

Your resume, job description, and API key are sent **only** to Google's Gemini API directly from your browser. Nothing is stored or logged anywhere.
