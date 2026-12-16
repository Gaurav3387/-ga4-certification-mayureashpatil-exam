# Google Analytics 4 Certification Practice Exam

A responsive, browser-based 75-question GA4 practice assessment built with HTML, CSS, vanilla JavaScript and Bootstrap 5.

## Included

- Candidate name prefilled as **Mayuresh Laxman Patil**
- Candidate location shown as **Kolhapur, Maharashtra, India**
- User-provided Google Analytics 4 logo
- All 75 multiple-choice questions and correct answers extracted from the supplied 2026 practice document
- Randomized question order on every attempt
- Intermediate-level practice content across the six source domains
- 75-minute countdown timer
- 80% pass benchmark (60 out of 75)
- Answer selection, clear response, mark for review, question navigator, progress tracking
- Result summary, domain performance and answer review
- Local camera preview using `getUserMedia`
- Print / Save as PDF for the result screen

## Run locally

Camera access is available only in a secure browser context. Use **localhost** or deploy the site over **HTTPS**.

### Option 1: Python

```bash
cd ga4_exam_website
python -m http.server 8000
```

Open `http://localhost:8000` in Chrome or Edge.

### Option 2: VS Code

Open the folder and run `index.html` with the Live Server extension. Live Server uses localhost, which is a secure context for camera access.

## Camera privacy

The candidate must explicitly enable the camera. The video is rendered in a local browser preview only. This project does not record, save, stream, or upload camera footage. Camera tracks are stopped after submission or when the page is closed.

## Important limitations

- This is a **client-side practice tool**, not a secure high-stakes examination platform. The answer key is included in JavaScript and can be inspected by a technically knowledgeable user.
- There is no server, database, login system, remote proctoring, identity verification, or certificate issuance.
- Answers are held in memory for the active page session and are not sent to a server.
- The pass benchmark is 80%, applied to this 75-question practice set as 60 correct answers. The source document lists its reference exam format as 50 questions, 75 minutes and an 80% passing benchmark; this website uses all 75 practice questions and retains the 75-minute time limit.
- Bootstrap and Google Fonts are loaded from CDNs, so an internet connection is needed for those external assets. The exam logic and custom styles are local.

## Files

- `index.html` – application structure
- `styles.css` – custom responsive styling
- `app.js` – camera handling, randomization, timer, navigation and scoring
- `questions.js` – 75-question bank and answer key
- `assets/google-analytics-logo.webp` – supplied logo image

## Deploy to Vercel

This is a static site; no build step or server runtime is required.

1. Push the contents of this directory to a GitHub repository (keep `index.html` at the repository root).
2. In Vercel, choose **Add New → Project**, import the repository, and keep the Framework Preset as **Other**.
3. Leave Build Command and Output Directory empty; deploy from the repository root.
4. Open the deployed HTTPS URL and allow camera access when prompted.

The `vercel.json` file enables clean URLs and sets basic browser security headers, including permission for the site itself to request camera access. Camera preview remains local to the browser.
