# ⚡ Codyr — Universal Code Animator, Dry-Runner & AST Compiler

<p align="center">
  <img src="lib/icons/codyr-logo.svg" alt="Codyr Logo" width="96" height="96" />
</p>

<p align="center">
  <strong>Understand any code step-by-step with real-time AST execution, dynamic dry-run matrices, and algorithmic pattern recognition.</strong>
</p>

<p align="center">
  <a href="https://codyrai.vercel.app"><img src="https://img.shields.io/badge/Live%20Demo-codyrai.vercel.app-amber?style=for-the-badge&logo=vercel" alt="Live Demo" /></a>
  <a href="https://github.com/krish2214/codyr"><img src="https://img.shields.io/badge/GitHub-krish2214%2Fcodyr-slate?style=for-the-badge&logo=github" alt="GitHub Repo" /></a>
  <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" alt="License" />
  <img src="https://img.shields.io/badge/Status-Production%20Ready-emerald?style=for-the-badge" alt="Status" />
</p>

---

## 🚀 Live Production Links

Experience Codyr instantly in your browser:

- 🌐 **Primary Web App:** [https://codyrai.vercel.app](https://codyrai.vercel.app)
- 🌐 **Mirror Domain:** [https://getcodyr.vercel.app](https://getcodyr.vercel.app)
- 📚 **22 Master DSA Cheatsheets:** [https://codyrai.vercel.app/cheatsheets](https://codyrai.vercel.app/cheatsheets)

---

## 💡 What is Codyr?

**Codyr** solves the biggest friction point for computer science students and technical interview candidates: **understanding code execution flow**. Instead of manually tracing code line-by-line with pen and paper, Codyr parses code into an **Abstract Syntax Tree (AST)**, simulates execution, and provides:

1. **Visual Execution Timeline**: Step forward, step backward, or auto-play with adjustable speed (`0.5x`, `1x`, `2x`).
2. **Automated Dry-Run Matrix**: Live table tracking variable states, diffs (`old ➔ new`), and loop iterations.
3. **Master DSA Cheatsheet Portal**: 22 algorithmic patterns (Two Pointers, Sliding Window, Monotonic Stack, Dynamic Programming) with one-click Studio launch.
4. **Bilingual Support**: Native English and Hinglish language switch for intuitive conceptual clarity.

---

## ✨ Key Features

### 1. ⚙️ Multi-Language Compilation & AST Engine
- Supports **Python, JavaScript, C (GCC), C++ (G++), and Java**.
- Real syntax tree parsing captures exact statement highlights, active line markers, and variable scope.

### 2. 📊 Real-Time Dry-Run Matrix
- Variable state diffing displays changes dynamically (e.g. `left: 0 ➔ 1`, `sum: 12 ➔ 15`).
- Captures memory frame snapshots per step.

### 3. 📚 22 Master DSA Recognition Patterns
- Located at `/cheatsheets`.
- Includes time/space complexity, interview triggers, mental models, and pitfalls.
- Features multi-language code snippets (Python, C++, Java, C, JS) and a **"⚡ Launch in Studio"** button that pre-loads the code directly into the visualizer.

### 4. 🤖 AI Trace Fallback Bridge (Google Gemini)
- Complex recursion or custom edge cases automatically leverage an isolated server-side Google Gemini tracer to guarantee valid JSON execution steps without client-side lag.

### 5. 🛡️ Enterprise-Grade Sandboxing & Security
- Strict payload limits (60KB compilation, 25KB AI trace).
- Server-side process protection blocking `subprocess`, `execSync`, `child_process`, and command injection.
- Security headers configured via `vercel.json` (`nosniff`, `SAMEORIGIN`, `strict-origin-when-cross-origin`).
- Zero secret exposure on client-side code.

### 6. 🎨 Responsive Neobrutalist UI
- Bold borders (`#334155`), hard drop shadows (`box-shadow: 2px 2px 0px #334155`), warm olive and amber retro styling.
- 100% mobile, tablet, and desktop responsive.

---

## 📂 Project Architecture

```text
code-visualizer-prototype/
├── api/
│   ├── compile.js              # Vercel Serverless Function: Multi-lang compiler & AST dry-runner
│   └── gemini-trace.js         # Vercel Serverless Function: AI tracer fallback bridge
├── lib/
│   └── icons/
│       ├── codyr-logo.svg      # Official SVG Brand Logo
│       └── [python, cpp, c, java, javascript].svg
├── index.html                  # Main Code Studio (Editor, Virtual Arena, Dry-Run Matrix)
├── cheatsheets.html            # 22 Master DSA Cheatsheet Handbook
├── server.py                   # Local development Python backend server
├── vercel.json                 # Vercel routing rules & HTTP security headers
└── package.json                # Dependencies & scripts
```

---

## 🛠️ Getting Started Locally

### Prerequisites
- Python 3.8+ (for local sandbox server)
- Node.js 18+ (optional, for Vercel CLI)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/krish2214/codyr.git
   cd codyr
   ```

2. **Start the local server:**
   ```bash
   python server.py
   ```

3. **Open in browser:**
   ```text
   http://localhost:8080
   ```

---

## 🚀 Deploying to Vercel

The project is pre-configured with serverless API routes in `vercel.json`:

```bash
# Deploy to production
npx vercel --prod
```

---

## 👤 Author

Designed & Built with 💛 by **Krish**
- GitHub: [@krish2214](https://github.com/krish2214)
- Live Production: [codyrai.vercel.app](https://codyrai.vercel.app)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
