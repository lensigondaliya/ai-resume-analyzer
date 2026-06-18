import { useState } from 'react'
import './App.css'

const GEMINI_ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-lite:generateContent'

function App() {
  const [apiKey, setApiKey] = useState('')
  const [resume, setResume] = useState('')
  const [jobDescription, setJobDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const analyzeResume = async () => {
    if (!apiKey.trim()) { setError('Please enter your Google Gemini API key.'); return }
    if (!resume.trim()) { setError('Please paste your resume.'); return }
    if (!jobDescription.trim()) { setError('Please paste the job description.'); return }

    setLoading(true)
    setError('')
    setResult(null)

    const prompt = `You are a professional resume analyst. Carefully compare the resume against the job description and return a JSON object with no extra text, no markdown, no code fences — raw JSON only.

RESUME:
${resume}

JOB DESCRIPTION:
${jobDescription}

Return exactly this JSON structure:
{
  "matchScore": <integer 0-100 reflecting overall fit>,
  "matchedSkills": [<skills/qualifications present in BOTH resume and job description>],
  "missingSkills": [<skills/qualifications required by the job but absent from resume>],
  "improvementTips": [<3-5 specific, actionable tips to improve the resume for this role>]
}`

    try {
      const response = await fetch(`${GEMINI_ENDPOINT}?key=${encodeURIComponent(apiKey)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { maxOutputTokens: 2048 }
        })
      })

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}))
        throw new Error(errData?.error?.message || `API error ${response.status}`)
      }

      const data = await response.json()
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim()
      if (!text) throw new Error('Empty response from Gemini.')

      const parsed = JSON.parse(text)
      setResult(parsed)
    } catch (err) {
      if (err instanceof SyntaxError) {
        setError('Could not parse the analysis. Please try again.')
      } else {
        setError(err.message || 'Something went wrong. Check your API key and try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  const scoreColor = (score) => {
    if (score >= 70) return '#16a34a'
    if (score >= 40) return '#d97706'
    return '#dc2626'
  }

  const scoreLabel = (score) => {
    if (score >= 70) return 'Strong Match'
    if (score >= 40) return 'Partial Match'
    return 'Weak Match'
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="brand">
            <svg className="brand-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
            </svg>
            <h1>Resume Analyzer</h1>
          </div>
          <p className="tagline">AI-powered resume matching — powered by Gemini</p>
        </div>
      </header>

      <main className="main">
        <section className="card api-section">
          <label className="field-label" htmlFor="apiKey">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"/>
            </svg>
            Google Gemini API Key
          </label>
          <input
            id="apiKey"
            type="password"
            className="input"
            placeholder="AIza..."
            value={apiKey}
            onChange={e => setApiKey(e.target.value)}
          />
          <p className="hint">Your key is sent directly to Google and never stored or logged.</p>
        </section>

        <div className="input-grid">
          <section className="card">
            <label className="field-label" htmlFor="resume">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
              </svg>
              Your Resume
            </label>
            <textarea
              id="resume"
              className="textarea"
              placeholder="Paste your full resume text here..."
              value={resume}
              onChange={e => setResume(e.target.value)}
            />
            <p className="char-count">{resume.length} characters</p>
          </section>

          <section className="card">
            <label className="field-label" htmlFor="jobDescription">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
              Job Description
            </label>
            <textarea
              id="jobDescription"
              className="textarea"
              placeholder="Paste the job posting or description here..."
              value={jobDescription}
              onChange={e => setJobDescription(e.target.value)}
            />
            <p className="char-count">{jobDescription.length} characters</p>
          </section>
        </div>

        {error && (
          <div className="error-banner" role="alert">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            {error}
          </div>
        )}

        <button
          className="analyze-btn"
          onClick={analyzeResume}
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="spinner" />
              Analyzing with Claude…
            </>
          ) : (
            <>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
              </svg>
              Analyze Match
            </>
          )}
        </button>

        {result && (
          <div className="results">
            <div className="card score-card">
              <div className="score-visual">
                <svg className="score-ring" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="54" fill="none" stroke="#e5e7eb" strokeWidth="10"/>
                  <circle
                    cx="60" cy="60" r="54"
                    fill="none"
                    stroke={scoreColor(result.matchScore)}
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 54}`}
                    strokeDashoffset={`${2 * Math.PI * 54 * (1 - result.matchScore / 100)}`}
                    transform="rotate(-90 60 60)"
                    style={{ transition: 'stroke-dashoffset 1s ease' }}
                  />
                  <text x="60" y="55" textAnchor="middle" className="score-text-num" fill={scoreColor(result.matchScore)}>{result.matchScore}</text>
                  <text x="60" y="72" textAnchor="middle" className="score-text-label" fill="#6b7280">/100</text>
                </svg>
              </div>
              <div className="score-info">
                <h2 className="score-title" style={{ color: scoreColor(result.matchScore) }}>
                  {scoreLabel(result.matchScore)}
                </h2>
                <p className="score-desc">Overall compatibility with the role</p>
                <div className="score-bar-track">
                  <div
                    className="score-bar-fill"
                    style={{ width: `${result.matchScore}%`, backgroundColor: scoreColor(result.matchScore) }}
                  />
                </div>
              </div>
            </div>

            <div className="skills-grid">
              <div className="card skills-card">
                <h3 className="skills-title matched-title">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 13l4 4L19 7"/>
                  </svg>
                  Matched Skills
                  <span className="badge badge-green">{result.matchedSkills.length}</span>
                </h3>
                <div className="tags">
                  {result.matchedSkills.length > 0
                    ? result.matchedSkills.map((skill, i) => (
                        <span key={i} className="tag tag-matched">{skill}</span>
                      ))
                    : <p className="empty-state">No matched skills detected.</p>
                  }
                </div>
              </div>

              <div className="card skills-card">
                <h3 className="skills-title missing-title">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                  Missing Skills
                  <span className="badge badge-red">{result.missingSkills.length}</span>
                </h3>
                <div className="tags">
                  {result.missingSkills.length > 0
                    ? result.missingSkills.map((skill, i) => (
                        <span key={i} className="tag tag-missing">{skill}</span>
                      ))
                    : <p className="empty-state">No critical gaps found.</p>
                  }
                </div>
              </div>
            </div>

            <div className="card tips-card">
              <h3 className="tips-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
                </svg>
                Improvement Tips
              </h3>
              <ol className="tips-list">
                {result.improvementTips.map((tip, i) => (
                  <li key={i} className="tip-item">
                    <span className="tip-num">{i + 1}</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}
      </main>

      <footer className="footer">
        <p>Built with React + Vite · Analyzed by Google Gemini <code>gemini-2.0-flash-lite</code></p>
      </footer>
    </div>
  )
}

export default App
