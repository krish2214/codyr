# ⚡ CODYR — Complete Project Architecture & Working Guide (Hinglish)
> **Author:** Krish ([@krish2214](https://github.com/krish2214))  
> **Live Production:** [https://codyrai.vercel.app](https://codyrai.vercel.app) | [https://getcodyr.vercel.app](https://getcodyr.vercel.app)  
> **Stack:** Vanilla JS (ES6+), Tailwind CSS, Python/Node.js AST Engine, Google Gemini API, Vercel Serverless  
> **UI Style:** Neobrutalism (Bold borders `#334155`, retro shadows `box-shadow: 2px 2px 0px #334155`, warm olive & amber palette)

---

## 📌 Table of Contents (Index)
1. [Overview — Codyr Kya Hai Aur Kyun Banaya?](#1-overview--codyr-kya-hai)
2. [Folder Structure (Har File Ka Kaam)](#2-folder-structure)
3. [System Architecture Diagram](#3-system-architecture-diagram)
4. [Deep Dive: Har Ek Feature Kaise Kaam Karta Hai](#4-deep-dive-har-ek-feature-kaise-kaam-karta-hai)
   - 4.1 [Multi-Language Compiler & Dry-Run Engine](#41-multi-language-compiler--dry-run-engine)
   - 4.2 [AST Parsing & Variable State Diffing](#42-ast-parsing--variable-state-diffing)
   - 4.3 [Virtual Arena Animation Controller (Play, Pause, Step)](#43-virtual-arena-animation-controller)
   - 4.4 [AI Trace Fallback Bridge (Google Gemini)](#44-ai-trace-fallback-bridge)
   - 4.5 [22 Master DSA Cheatsheet Portal](#45-22-master-dsa-cheatsheet-portal)
   - 4.6 [Bilingual i18n System (English & Hinglish)](#46-bilingual-i18n-system)
   - 4.7 [Security, Sandboxing & Injection Protection](#47-security-sandboxing--injection-protection)
5. [Complete End-to-End Workflows (With Diagrams)](#5-complete-end-to-end-workflows)
   - [Workflow 1: Code Animation & Dry-Run Trace](#workflow-1-code-execution--dry-run-trace)
   - [Workflow 2: Cheatsheet Se One-Click Studio Launch](#workflow-2-cheatsheet-se-one-click-studio-launch)
   - [Workflow 3: Server Security & Safe Execution Flow](#workflow-3-server-security--safe-execution-flow)
6. [GitHub Par Push Karne Ka Step-by-Step Guide](#6-github-par-push-karne-ka-step-by-step-guide)

---

## 1. Overview — Codyr Kya Hai?

**Codyr** ek **Universal Code Animator, Compiler & Dry-Run Visualizer** hai.

### 🎯 Problem Statement (Yeh Kyun Banaya?):
Jab beginners ya interview aspirants code seekhte hain (jaise Python, C, C++, Java, JS), to sabse badi mushkil hoti hai:
- *"Loop ke andar variable kaise change ho raha hai?"*
- *"Pointers kaise chal rahe hain memory mein?"*
- *"Dry-run table copy-pen par manually banana kitna tedious hai!"*

### 💡 Codyr Ka Solution:
1. **Live Code Visualizer**: User kisi bhi language ka code daalta hai, Codyr use step-by-step animate karta hai.
2. **Auto Dry-Run Matrix**: Har step par variable ki purani value vs nayi value ka live diff table banata hai.
3. **AST-Driven Precision**: Real AST (Abstract Syntax Tree) parsing use karta hai, taaki exact line number aur active statement highlight ho sake.
4. **DSA Master Portal**: 22 top interview algorithmic patterns (Two Pointers, Sliding Window, DP, etc.) multi-language code templates ke sath available hain, jise ek click se studio mein launch kiya ja sakta hai.
5. **Interview Ready in Hinglish & English**: Poora portal dono bhashaon mein switch ho sakta hai.

---

## 2. Folder Structure

```text
code-visualizer-prototype/
├── api/
│   ├── compile.js              # Vercel Serverless Function: Multi-lang compiler & dry-run runner
│   └── gemini-trace.js         # Vercel Serverless Function: AI tracer bridge (Google Gemini 1.5 Flash)
├── lib/
│   └── icons/
│       └── codyr-logo.svg      # Official Codyr SVG Brand Logo
├── index.html                  # Main Studio Frontend (Editor, Visualizer Arena, Dry-Run Matrix)
├── cheatsheets.html            # 22 Master DSA Patterns Portal (English/Hinglish, Code Tabs, Launch btn)
├── server.py                   # Local development backend server (Python HTTPServer + AST Engine)
├── vercel.json                 # Vercel deployment config, security headers, routing rules
├── .gitignore                  # Git exclusions (.env, temp compiler files, cache)
└── package.json                # Node dependencies & project metadata
```

### Files Ka Role:
| File | Kaam (Responsibility) |
| :--- | :--- |
| `index.html` | Poora main web application. Isme Monaco/Custom code editor, canvas arena, timeline controls, variable state inspector aur dry-run matrix display hoti hai. |
| `cheatsheets.html` | 22 Master DSA algorithm patterns ka recognition handbook. Har pattern ka time/space complexity, pitfalls, code snippet (5 languages) aur Studio link yahi se render hota hai. |
| `api/compile.js` | Cloud production par code receive karke sanitize karta hai, AST extract karta hai aur JSON execution steps return karta hai. |
| `api/gemini-trace.js` | Complex logic ya unsupported edge-cases ke liye Google Gemini LLM ko structured prompt bhej kar valid AST execution steps fetch karta hai. |
| `server.py` | Local machine par bina internet ke code run karne ke liye local Python HTTP server aur execution sandbox. |
| `vercel.json` | Vercel par `/api/compile` aur `/api/gemini-trace` routes bind karta hai aur HTTP Security Headers inject karta hai. |

---

## 3. System Architecture Diagram

```mermaid
graph TD
    User["👤 User Browser"]
    
    subgraph Frontend["🖥️ Frontend (Vanilla JS + Tailwind)"]
        UI["index.html (Studio)"]
        CS["cheatsheets.html (DSA Patterns)"]
        State["Client State Manager & i18n"]
        Anim["Animation & Timeline Engine"]
    end

    subgraph Backend["☁️ Vercel Cloud Serverless API"]
        CompileAPI["/api/compile.js"]
        GeminiAPI["/api/gemini-trace.js"]
        Sanitizer["Security & Injection Sanitizer"]
    end

    subgraph Engines["⚙️ Execution Engines"]
        AST["Python / Node AST Parser"]
        GeminiCloud["Google Gemini AI API"]
    end

    User -->|Interacts with| UI
    User -->|Explores DSA Cards| CS
    CS -->|1-Click Launch with URL Params| UI

    UI -->|POST: Code + Language| CompileAPI
    CompileAPI -->|1. Validate & Block dangerous calls| Sanitizer
    Sanitizer -->|2. Parse syntax tree & steps| AST
    
    UI -.->|Fallback if AST fails| GeminiAPI
    GeminiAPI -->|Generate Execution Trace| GeminiCloud

    AST -->|JSON Trace Steps| UI
    GeminiCloud -->|JSON Trace Steps| UI
    
    UI --> State
    State --> Anim
    Anim -->|Highlight Lines & Render Diff| User
```

---

## 4. Deep Dive: Har Ek Feature Kaise Kaam Karta Hai

### 4.1 Multi-Language Compiler & Dry-Run Engine
- **Supported Languages:** Python, JavaScript, C (GCC), C++ (G++), Java.
- **Workflow:**
  1. Frontend se user ka code aur language payload ban kar `/api/compile` par jata hai.
  2. Server code ko temp execution environment mein simulate karta hai.
  3. Har line of code ke execution par variable values snapshot capture hoti hain:
     ```json
     {
       "step": 1,
       "line": 4,
       "code": "int left = 0, right = nums.length - 1;",
       "variables": { "left": 0, "right": 5 },
       "explanation": "Initialized left pointer at 0 and right pointer at index 5."
     }
     ```
  4. Output array client ko return hota hai aur Timeline Controller mein load ho jata hai.

### 4.2 AST Parsing & Variable State Diffing
- Codyr blind text parsing nahi karta. Yeh **AST (Abstract Syntax Tree)** recognize karta hai.
- AST se Codyr ko pata chalta hai:
  - Kaunsi line `ForStatement` hai, kaunsi `IfStatement` hai.
  - Variable purani value kya thi aur nayi value kya bani (**State Diffing**).
- Agar `left` ki value `0` se `1` hui, to Dry-Run table mein `0 ➔ 1` yellow highlight ke sath show hota hai.

### 4.3 Virtual Arena Animation Controller
- **Timeline Engine:**
  - `currentStep` pointer track karta hai (jaise Step 0 se Step 15 tak).
  - **Play/Pause**: `setInterval` ke zariye steps ko automated play karta hai.
  - **Speed Controls**: `0.5x`, `1x`, `2x` animation speed toggle.
  - **Step Forward / Backward**: User ek-ek step manual dry-run kar sakta hai.
- Har step par:
  1. Active line editor mein highlight hoti hai (`code-line-active`).
  2. Variables panel refresh hota hai.
  3. Canvas / Virtual Arena blocks move hote hain (e.g., Array pointers `left` & `right`).
  4. Console output live type hota hai.

### 4.4 AI Trace Fallback Bridge (Google Gemini)
- Agar koi user ultra-custom recursive algorithm ya koi rare syntax likhta hai jiska offline AST parser step generate na kar sake, to **Gemini AI Trace Bridge** activate ho jata hai.
- Yeh server-side `/api/gemini-trace.js` ke through secure call karta hai:
  - System prompt code ko trace karta hai.
  - Valid structured JSON schema enforce karta hai.
  - Result wapas client ke timeline controller ko feed kar deta hai.
  - User ka workflow kabhi nahi rukta!

### 4.5 22 Master DSA Cheatsheet Portal
- `cheatsheets.html` ek dedicated portal hai jisme interview ke 22 sabse common algorithmic patterns mapped hain:
  1. Two Pointers (Opposite Collision)
  2. Sliding Window (Dynamic Expansion/Shrinking)
  3. Fast & Slow Pointers (Floyd's Tortoise & Hare)
  4. Monotonic Stack (Next Greater Element)
  5. Top 'K' Elements (Min/Max Heap)
  6. Binary Search on Answer Space
  7. Backtracking & Subsets
  8. 0/1 Knapsack & Dynamic Programming ...aur 14 anya!
- **Features in Cheatsheet:**
  - **Multi-Language Tab Selector**: Python, C++, Java, C, JS tabs dynamically switch hote hain.
  - **Single-Line Action Bar**: **"⚡ Launch in Studio"** aur **"📋 Copy"** mobile aur desktop dono par ek hi line mein locked rehte hain (`flex-nowrap`).
  - **Direct Studio Bridge**: Click karte hi URL parameters pass hote hain:
    `index.html?template=two_pointers_opposite&lang=python`
    Studio automatically template code editor mein inject kar deta hai aur dry-run start karta hai!

### 4.6 Bilingual i18n System (English & Hinglish)
- Codyr Indian developers ke liye khas banaya gaya hai.
- Navbar mein **English / Hinglish** toggle button hai.
- Click karte hi bina page reload kiye:
  - Sabhi buttons, headers aur tooltips switch ho jate hain.
  - Cheatsheet ke "When to use", "Trigger keywords", "Interview pitfalls" Hinglish bhasha mein convert ho jate hain.
  - User ki preference `localStorage` mein persist rehti hai.

### 4.7 Security, Sandboxing & Injection Protection
- **No Client Secrets:** Google Gemini API keys client-side HTML ya JS mein bilkul nahi hain. Wo strictly server environment variable (`process.env.GEMINI_API_KEY`) mein stored hain.
- **Process Injection Guards:** `/api/compile.js` aur `server.py` dangerous system commands block karte hain:
  - `child_process`, `execSync`, `spawn`, `fork`
  - `os.system`, `subprocess`, `shutil`, `open()`
- **Request Payload Limits:**
  - `/api/compile`: Max 60 KB limit.
  - `/api/gemini-trace`: Max 25 KB limit.
- **Hardened HTTP Headers:**
  - `X-Content-Type-Options: nosniff` (MIME sniffing prevention)
  - `X-Frame-Options: SAMEORIGIN` (Clickjacking prevention)
  - `X-XSS-Protection: 1; mode=block`
  - `Referrer-Policy: strict-origin-when-cross-origin`

---

## 5. Complete End-to-End Workflows

### Workflow 1: Code Execution & Dry-Run Trace
```mermaid
sequenceDiagram
    autonumber
    actor Dev as User / Interview Candidate
    participant UI as Codyr Studio (Frontend)
    participant API as /api/compile (Serverless)
    participant Engine as AST Tracer
    participant Vis as Timeline & Visualizer

    Dev->>UI: Code editor mein code enter karta hai (e.g. Python Two Pointers)
    Dev->>UI: Click "⚡ Run & Animate"
    UI->>UI: Set loading state (Animated Button)
    UI->>API: POST /api/compile { code, language: "python" }
    API->>API: Security Sanity Check (No shell/fork commands)
    API->>Engine: Generate AST & Variable Snapshots per line
    Engine-->>API: Array of Steps [ { step: 1, line: 2, vars: {...} }, ... ]
    API-->>UI: Return JSON { success: true, steps: [...] }
    UI->>Vis: TimelineController.loadSteps(steps)
    Vis->>UI: Populate Dry-Run Matrix Table & Draw Initial Memory Blocks
    Dev->>Vis: Click "Play" ya Step Forward [➔]
    Vis->>UI: Highlight active line + update changed variables + show diff
```

---

### Workflow 2: Cheatsheet Se One-Click Studio Launch
```mermaid
flowchart TD
    A["👤 User visits /cheatsheets"] --> B["Search Bar ya Category Filter (e.g. 'Pointers')"]
    B --> C["Matching Card Rendered (e.g. Two Pointers Collision)"]
    C --> D{"Language Toggle"}
    D -->|Click 'Hinglish'| E["Explanation in Hinglish: 'Jab array sorted ho...'"]
    D -->|Click 'English'| F["Explanation in English: 'When array is sorted...'"]
    C --> G["Code Snippet Tab (Select C++ / Java / Python)"]
    G --> H["Click '⚡ Launch in Studio'"]
    H --> I["Redirects to index.html?template=two_pointers&lang=cpp"]
    I --> J["Studio reads URL Search Params"]
    J --> K["Loads C++ Code into Editor"]
    K --> L["Auto-triggers Dry-Run Engine"]
    L --> M["Ready to Animate! 🚀"]
```

---

### Workflow 3: Server Security & Safe Execution Flow
```mermaid
flowchart TD
    Req["Incoming POST Request"] --> CheckSize{"Payload Size <= 60KB?"}
    CheckSize -- No --> Block413["❌ HTTP 413: Payload Too Large"]
    CheckSize -- Yes --> CheckMalicious{"Contains child_process, exec, subprocess, os.system?"}
    CheckMalicious -- Yes --> Block403["🚫 HTTP 403: Forbidden Command Blocked"]
    CheckMalicious -- No --> RunAST["⚙️ Safe AST Execution in Isolation"]
    RunAST --> Resp["✅ HTTP 200: Valid Structured JSON Trace"]
```

---

## 6. GitHub Par Push Karne Ka Step-by-Step Guide

Aapke project ka local git repository ready aur up-to-date hai. Apne GitHub account ([github.com/krish2214](https://github.com/krish2214)) par is project ko push karne ke liye bas yeh simple steps follow karein:

### Step 1: GitHub par New Repository banayein
1. Apne browser mein [https://github.com/new](https://github.com/new) kholein.
2. **Repository name** daalein: e.g. `codyr` ya `code-visualizer-prototype`.
3. Description daalein: `Universal Code Animator, Multi-Language Dry-Runner & AST Compiler`.
4. Choose karein: **Public**.
5. **"Initialize this repository with a README" ko UNCHECK rakhein** (kyunki humara code already initialized hai).
6. Click **Create repository**.

### Step 2: Apne Terminal mein yeh 3 Commands chalayein

```powershell
# 1. Project directory mein jayein:
cd "c:\Users\lenovo\OneDrive\Documents\Desktop\code-visualizer-prototype"

# 2. Apne GitHub repo ko remote origin ke roop mein add karein:
git remote add origin https://github.com/krish2214/codyr.git

# 3. Main branch par rename karke push karein:
git branch -M main
git push -u origin main
```

*(Note: Agar aapne repo ka naam `codyr` ke bajay kuch aur rakha hai to URL mein `codyr.git` ki jagah apna repo name likhein).*

### Step 3: Login Prompt (Agar aaye)
- Agar GitHub login prompt mange to:
  - **Browser Sign-in** select karein, ya
  - Apna **GitHub Personal Access Token (PAT)** password ki jagah paste karein.

Push hote hi aapka poora project with neat commit history, documentation, aur live Vercel deployments aapki GitHub profile par live dikhne lagega! 🎉
