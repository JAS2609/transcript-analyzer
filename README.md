# Transcript Analyzer

A Next.js web app that analyzes meeting transcripts and detects sales signals — buying interest, objections, and confusion — with a one-line coaching tip for each.

Built for the NimitAI Intern Assignment.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router, TypeScript)
- **Styling:** Tailwind CSS + shadcn/ui
- **LLM:** [Groq API](https://console.groq.com) — `llama-3.3-70b-versatile`

---

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/JAS2609/transcript-analyzer.git
cd transcript-analyzer
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env.local` file in the root:

```env
GROQ_API_KEY=your_groq_api_key_here
```

Get your free API key from [console.groq.com](https://console.groq.com) → API Keys.

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## How It Works

1. Paste a meeting transcript into the text area
2. Click **Analyse Transcript**
3. The app sends the transcript to `POST /api/analyse`
4. The API calls Groq (`llama-3.3-70b-versatile`) with a structured prompt
5. The model returns a JSON array of detected signals
6. Each signal is displayed as a card with a badge, quote, and coaching tip

### Signal Types

| Type | Description |
|------|-------------|
| `buying_interest` | Prospect shows genuine interest or positive intent |
| `objection` | Prospect pushes back on price, value, or fit |
| `confusion` | Prospect seems unclear or asks for clarification |

### Example Output

Using the test transcript from the assignment:

```
Rep: Pricing is $499/seat/month.
Prospect: That seems steep. We pay under $200 currently.
Rep: If your team closes one extra deal per quarter, it pays for itself 10x.
Prospect: Send me a pricing deck and I'll get back to you.
```

**API response:**

```json
{
  "signals": [
    {
      "type": "objection",
      "quote": "That seems steep. We pay under $200 currently.",
      "tip": "Address the prospect's price concern by highlighting the value proposition and ROI."
    },
    {
      "type": "buying_interest",
      "quote": "Send me a pricing deck and I'll get back to you.",
      "tip": "Follow up promptly with the requested information and be prepared to discuss implementation details."
    }
  ]
}
```

**UI:**

![Transcript Analyzer screenshot](./public/screenshot.png)

---

## Project Structure

```
transcript-analyzer/
├── app/
│   ├── api/
│   │   └── analyse/
│   │       └── route.ts   # POST /api/analyse — calls Groq, returns signals
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx           # UI: textarea + submit + signal cards
├── components/ui/         # shadcn/ui components
├── .env.local             # GROQ_API_KEY (not committed)
└── README.md
```