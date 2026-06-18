# AI Resume Analyzer

A browser-based tool that compares your resume against a job description using Google Gemini and gives you an instant match score, skill gap analysis, and actionable improvement tips.

## Features

- **Match Score** — 0–100 score showing how well your resume fits the role
- **Matched Skills** — skills and qualifications present in both your resume and the job description
- **Missing Skills** — requirements from the job description absent from your resume
- **Improvement Tips** — 3–5 specific, actionable suggestions to strengthen your application

## Tech Stack

- [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- [Google Gemini API](https://aistudio.google.com/) (`gemini-2.0-flash-lite`)
- No backend — all API calls go directly from your browser to Google

## Getting Started

### 1. Get a Gemini API Key

Go to [Google AI Studio](https://aistudio.google.com/app/apikey) and create a free API key.

### 2. Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Use the App

1. Paste your Gemini API key into the key field
2. Paste your resume text
3. Paste the job description
4. Click **Analyze Match**

Your key is sent directly to Google and is never stored or logged anywhere.

## Project Structure

```
src/
├── App.jsx      # Main app component and Gemini API logic
├── App.css      # Component styles
├── index.css    # Global styles
└── main.jsx     # React entry point
```

## Privacy

This app runs entirely in your browser. Your resume, job description, and API key are never sent to any server other than Google's Gemini API directly.
