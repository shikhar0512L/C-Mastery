<div align="center">

# ⚡ CMastery

### Learn C by Coding — Interactive, Gamified & Zero-to-Hero

Master C from your very first `printf` to pointers, dynamic memory, structs, and file handling — right inside your browser.

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Firebase](https://img.shields.io/badge/Firebase-Firestore_%26_Analytics-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Clerk](https://img.shields.io/badge/Clerk-Auth-6C47FF?style=for-the-badge&logo=clerk&logoColor=white)](https://clerk.com/)

**10 Modules · 12 In-Depth Lessons · 11 Interactive Visual Labs · 70+ Challenges · 100% Free Forever**

</div>

---

## 🎯 Why CMastery?

CMastery assumes **zero prior coding knowledge** and teaches C from absolute ground up:

- 🧠 **Zero-Knowledge Standard** — Every keyword, symbol (`#include`, `&`, `*`, `;`), and brace is explained in plain English.
- 🔬 **Line-by-Line Breakdowns** — Token-by-token code anatomy cards for every core concept.
- 🏃 **Step-by-Step Dry Runs** — Visual execution steps showing what the CPU does inside loops, recursion, and pointers.
- 💻 **Live Cloud C Compiler** — Write, compile, and run real C code in-browser without installing GCC.
- 🧪 **11 Interactive Visual Labs** — Stack vs Heap, Pointers, 2D Arrays, Recursion Call Stack, Sorting, Bitwise, Struct Padding, and more.
- 🤖 **Built-in C Assistant** — Instant Q&A for common C concepts, syntax, and beginner bugs.
- 🏆 **Gamification** — XP, daily streaks with freezes, achievements, confetti, progress cards, and certificates.
- 🌍 **Global Curriculum** — Clean, university-agnostic, systems-programming roadmap.

---

## 🧪 C Visual Lab (11 Live Simulators)

No signup required. Everything runs client-side:

| Lab | What It Visualizes |
| :--- | :--- |
| **Stack vs Heap Memory** | Local variables vs `malloc`/`calloc` heap allocation |
| **Pointer Playground** | Address-of (`&`), dereference (`*`), live pointer arrow |
| **1D Array Index & Bounds** | Index, offset formula `base + i*4`, out-of-bounds warning |
| **2D Array Row-Major Layout** | Logical `m[r][c]` grid mapped to contiguous RAM |
| **Struct Padding & Unions** | Byte alignment, invisible padding, reordering, union overlay |
| **Loop Trace** | Step-through execution of `for` loop iterations & variable watch |
| **Recursion Call Stack** | Push/pop call frames for recursive `factorial(n)` |
| **Sorting Visualizer** | Bubble, Selection, and Insertion sort comparisons & swaps |
| **Bitwise Playground** | 8-bit interactive `&`, `\|`, `^`, `<<`, `>>`, `~` |
| **Data Types & Limits** | `sizeof`, LP64 bits, signed vs unsigned ranges, overflow |
| **String & Null Terminator** | `char[]`, ASCII codes, `\0`, `strlen` vs `sizeof` |

---

## 📚 Curriculum Roadmap

| # | Module | Highlights |
| :-: | :--- | :--- |
| **1** | **C Fundamentals & Linux** | Algorithms, flowcharts, Linux commands, `gcc` pipeline, Hello World anatomy |
| **2** | **I/O, Operators & Expressions** | `printf`/`scanf`, `%d`/`%f`, modulus, swapping, temp & time conversions |
| **3** | **Branching & Control Flow** | `if-else`, `else-if` ladder, `switch-case`, leap year, grading, vowels |
| **4–5** | **Looping & Pattern Printing** | `for`, `while`, `do-while`, `break`/`continue`, prime, Armstrong, Fibonacci, patterns |
| **6–7** | **Arrays (1D & 2D)** | Contiguous memory, address math, linear search, duplicates, bubble sort, transpose |
| **8** | **Functions & Storage Classes** | Prototypes, call by value vs pointers, recursion, `static`/`extern`/`auto`/`register` |
| **9** | **Character Arrays & Strings** | Null terminator, `string.h`, manual reverse, palindrome, ASCII case conversion |
| **10** | **Pointers & Dynamic Memory** | `&` and `*`, pointer arithmetic, Stack vs Heap, `malloc`/`calloc`/`realloc`/`free` |
| **11** | **Structures & Unions** | `struct`, dot vs arrow (`->`), `typedef`, padding, union shared memory |
| **12** | **File Handling in C** | `FILE*`, `fopen` modes, `fprintf`, `fgets`, `fgetc` EOF loops, `fclose` safety |

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 19, Vite 8, Tailwind CSS v4, React Router v7, Zustand (`persist`) |
| **Auth** | Clerk (`@clerk/react` Core 3) |
| **Database & Sync** | Firebase Firestore |
| **Analytics** | Firebase Analytics |
| **C Execution** | OnlineCompiler.io API (proxied via Vite `/api` dev proxy) |
| **Graphics & Icons** | Lucide React, HTML5 Canvas API (certificates & share cards) |
| **Hosting** | Firebase Hosting |

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/YOUR_USERNAME/cmastery.git
cd cmastery
npm install
```

### 2. Environment Variables

Create `.env.local` in the project root:

```env
# Clerk Authentication
VITE_CLERK_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxxxxxxxxxxxxxx

# Firebase Configuration
VITE_FIREBASE_API_KEY=AIza...
VITE_FIREBASE_AUTH_DOMAIN=cmastery-xxxxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=cmastery-xxxxx
VITE_FIREBASE_STORAGE_BUCKET=cmastery-xxxxx.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef

# C Compiler API (OnlineCompiler.io)
VITE_ONLINECOMPILER_API_KEY=your_api_key_here
```

> 🔐 `.env.local` is git-ignored and must never be committed.

### 3. Run Locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### 4. Build & Deploy

```bash
npm run build
firebase deploy --only hosting
```

---

## 📁 Project Structure

```text
cmastery/
├── public/
│   ├── c-sw.js                 # PWA Service Worker
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── assistant/          # C Assistant bubble & panel
│   │   ├── challenges/         # MCQ, Predict, CodeFill, Code, Debug
│   │   ├── lesson/
│   │   │   ├── SectionRenderer.jsx
│   │   │   └── widgets/        # 11 interactive C visualizers
│   │   ├── ChallengeCard.jsx
│   │   ├── LessonRenderer.jsx
│   │   ├── LessonCompleteModal.jsx
│   │   ├── CertificateModal.jsx
│   │   ├── CompilerBadge.jsx
│   │   └── Navbar.jsx
│   ├── data/
│   │   ├── modules.js          # Module registry + unlock helpers
│   │   ├── c/                  # Zero-to-hero C lessons by topic
│   │   └── assistant/          # Local C knowledge base
│   ├── hooks/                  # Progress sync, SEO, shortcuts, analytics
│   ├── lib/                    # cRunner, firebase, analytics, certificates
│   ├── pages/                  # Home, Module, Lesson, Practice, Lab, etc.
│   └── store/                  # Zustand persisted progress store
├── firebase.json
├── .firebaserc
└── vite.config.js
```

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `Ctrl + K` / `Cmd + K` | Open global search |
| `?` | Show keyboard shortcuts modal |
| `Esc` | Close modals / assistant panel |

---

## 👨‍💻 Author

Built with ❤️ by **Shikhar Singh**

**Free forever · No paywalls · Built for future C coders 🚀**
