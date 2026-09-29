# 🛡️ SafeClick

**Making Digital Safety Simple for Everyone**

*Be Aware · Click Smart · Stay Safe*

![Status](https://img.shields.io/badge/status-in%20development-orange)
![Stage](https://img.shields.io/badge/stage-dashboard%20prototype-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![SDG](https://img.shields.io/badge/UN%20SDG-4%20%7C%2010%20%7C%2016-1E88E5)

> **Project status:** SafeClick is under active development. The dashboard prototype runs on mock data. Features marked 🔜 in the [Roadmap](#-roadmap) are planned and not yet built.

---

## 📌 Table of Contents

1. [The Problem](#-the-problem)
2. [The Solution](#-the-solution)
3. [What Makes SafeClick Different](#-what-makes-safeclick-different)
4. [Who Benefits](#-who-benefits)
5. [Features](#-features)
6. [Tech Stack](#-tech-stack)
7. [Architecture](#-architecture)
8. [Getting Started](#-getting-started)
9. [Project Structure](#-project-structure)
10. [Privacy and Security Principles](#-privacy-and-security-principles)
11. [Roadmap](#-roadmap)
12. [How Success Is Measured](#-how-success-is-measured)
13. [UN Sustainable Development Goals](#-un-sustainable-development-goals)
14. [How You Can Help](#-how-you-can-help)
15. [Contributing](#-contributing)
16. [Disclaimer](#-disclaimer)
17. [License](#-license)
18. [Author](#-author)

---

## 🚨 The Problem

Senior citizens, small-scale merchants and other community members increasingly use **online banking, UPI and digital services**, but many lack basic cybersecurity awareness. This makes them vulnerable to:

- Phishing messages and fake links
- OTP scams
- Fake KYC and customer-care fraud
- Lottery and prize scams
- Online financial fraud

### Why this is happening

- Lack of basic cybersecurity awareness
- Security information is written in technical language
- Digital payments and online services are growing rapidly
- Fake messages and scams are hard to identify
- Simple, reliable, local-language safety guidance is hard to find

## 💡 The Solution

**SafeClick** is a digital safety platform that explains common cyber threats in **easy, non-technical language**. It provides:

- Common scam examples
- How to identify suspicious links and messages
- OTP and digital-payment safety
- Password and account-security tips
- Short quizzes to test understanding
- Simple **"What should I do?"** guidance when a user meets a suspicious situation

## ⭐ What Makes SafeClick Different

Instead of presenting cybersecurity as complicated technical information, SafeClick focuses on **real-life situations and simple actions** that ordinary users can understand and remember.

- **Situation-first:** "I got this SMS. What do I do?" instead of a lecture on phishing theory
- **Built for its audience:** large text, plain language, Hindi and English support
- **Privacy-first:** the platform is designed not to store what users paste into it
- **Grounded in official guidance:** advice is meant to come from sources such as RBI, CERT-In and the National Cyber Crime Reporting Portal, not from guesswork

## 👥 Who Benefits

| Group | Example risk |
|---|---|
| Senior citizens | Fake bank-officer calls, OTP requests |
| Small-scale merchants | Fake payment screenshots, QR-code fraud |
| Digital-service users | Phishing links, fake KYC messages |
| Local community | Lottery and prize scams, social-media fraud |

## ✨ Features

### Available now (prototype, mock data)

- Responsive analytics dashboard with light and dark mode
- Overview page: KPIs, user growth, top scam types, user groups, recent reports
- Scam Library with search, filters and "What should I do?" steps
- Link and Message Checker interface (mock results)
- Learn and Quizzes page with progress tracking
- Community Impact page with feedback feed
- Settings with language switcher and text-size selector
- Persistent emergency banner: **Call 1930 or report at cybercrime.gov.in**

### Planned 🔜

- Real scam knowledge base with cited sources
- ML-based link and message checker
- RAG-powered "What should I do?" assistant with citations
- Agentic triage flow
- Full Hindi and Hinglish content
- Admin review queue for user-reported scams

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, TypeScript, Tailwind CSS, React Router |
| Charts and icons | Recharts, lucide-react |
| Data (current) | Typed mock data in `src/lib/mockData.ts` |
| Backend (planned) | FastAPI (Python) |
| Database (planned) | MongoDB or PostgreSQL |
| AI / ML (planned) | scikit-learn baseline, then transformer-based classifier; RAG over a curated scam knowledge base; agent workflow for triage |

## 🏗️ Architecture

**Current:**

```
React dashboard  →  mockData.ts
```

**Target:**

```
React dashboard
      │
      ▼
FastAPI backend ──► Link / message checker (rules + ML)
      │
      ├──────────► RAG assistant (vector store + curated scam knowledge base)
      ├──────────► Agentic triage (asks questions, picks the right playbook)
      └──────────► Database (users, quiz results, reports)
```

The frontend reads all data through typed functions, so replacing mock data with real API calls does not require rewriting the UI.

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or newer
- npm, pnpm or yarn

### Run locally

```bash
# 1. Clone the repository
git clone https://github.com/ankitsingh0101/safeclick.git
cd safeclick

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open the local URL printed in your terminal (usually `http://localhost:5173`).

### Build for production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
safeclick/
├── src/
│   ├── components/      # KpiCard, RiskBadge, ScamCard, ChartCard
│   ├── pages/           # Overview, ScamLibrary, Checker, Learn, Impact, Settings
│   ├── lib/
│   │   └── mockData.ts  # Single source of mock data (to be replaced by API)
│   └── main.tsx
├── public/
├── README.md
└── package.json
```

*Adjust this section to match your actual folder layout.*

## 🔒 Privacy and Security Principles

SafeClick is meant to be used by people who may paste sensitive text. These principles guide the design:

1. **Never ask for OTPs, PINs or passwords.** The interface warns users never to share them.
2. **Do not store pasted content.** Messages and links checked by the user are not saved by design.
3. **Mask sensitive patterns.** Phone numbers, account numbers and OTP-like digits are masked before any processing (planned).
4. **No raw-message logging.** Server logs must never contain user-submitted text (planned).
5. **Data minimisation.** Collect only what is needed for analytics, and keep it anonymous where possible.
6. **Cited guidance.** Safety advice should point to an official source.

If you find a security or privacy issue, please report it privately to the author rather than opening a public issue.

## 🗺️ Roadmap

| Phase | Focus | Status |
|---|---|---|
| 0 | Threat model, scam pattern research (30-50 sourced entries) | 🔜 |
| 1 | Dashboard prototype with mock data | ✅ |
| 2 | Real scam library, plain-language "What should I do?" cards, quizzes | 🔜 |
| 3 | Link and message checker (rules + ML), then RAG assistant with citations | 🔜 |
| 4 | Agentic triage, Hindi support, pilot testing with real users | 🔜 |
| 5 | Production hardening: authentication, rate limiting, admin review queue, monitoring, abuse protection | 🔜 |

## 📊 How Success Is Measured

- Number of platform users
- Content engagement
- Improvement in quiz scores (before vs after training)
- User feedback
- Completion of the platform within the planned **6-8 weeks**

## 🌍 UN Sustainable Development Goals

**Primary:** **SDG 4, Quality Education.** SafeClick builds digital-safety literacy for adults and seniors.

**Supporting:**

- **SDG 10, Reduced Inequalities.** Plain language, Hindi support and accessible design for groups often left out of technical safety information.
- **SDG 16, Peace, Justice and Strong Institutions.** Helps people recognise fraud and connects them to official reporting channels.

## 🤝 How You Can Help

- **Share cybersecurity knowledge:** real scam patterns, tips and corrections
- **Give feedback** on the platform, especially from a senior or shopkeeper's point of view
- **Connect the project** with cybersecurity professionals or organisations
- **Help make digital-safety information more accessible:** translations, simpler wording, voice support

## 🧑‍💻 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push the branch: `git push origin feature/your-feature`
5. Open a Pull Request

**Guidelines**

- Keep language simple. Ask yourself whether a first-time smartphone user would understand it.
- Do not include real personal data (names, phone numbers, account numbers) in scam examples.
- Cite an official or reliable source for any scam-prevention advice you add.

## ⚠️ Disclaimer

SafeClick is an awareness and education project. It is **not** an official government or banking service and is not a substitute for professional or legal advice.

**If you have been scammed:** call **1930** (National Cyber Crime Helpline) immediately and report at **[cybercrime.gov.in](https://cybercrime.gov.in)**. Contact your bank right away to block the card or account.

Risk results from the checker are estimates and can be wrong. Always verify with your bank or the official website when unsure.

## 📄 License

This project is licensed under the MIT License. See the `LICENSE` file for details.

## 👤 Author

**Ankit Kumar Singh**
Computer Science undergraduate (B.Tech, RGPV, Bhopal), aspiring cybersecurity analyst

- GitHub: [github.com/ankitsingh0101](https://github.com/ankitsingh0101)
- LinkedIn: [linkedin.com/in/ankitsingh010](https://www.linkedin.com/in/ankitsingh010/)
- Email: [ankitali45161@gmail.com](mailto:ankitali45161@gmail.com)

---

<p align="center"><b>Safe People · Safe Transactions · A Stronger Tomorrow</b></p>
