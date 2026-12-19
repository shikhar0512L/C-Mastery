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

Most C tutorials assume you already know how to code. CMastery starts from **absolute zero**:

- 🧠 **Zero-Knowledge Standard** — Every keyword, symbol (`#include`, `&`, `*`, `;`), and curly brace explained in plain English.
- 🔬 **Line-by-Line Breakdowns** — Token-by-token code anatomy cards for every major concept.
- 🏃 **Step-by-Step Dry Runs** — Watch how the CPU executes loops, recursion, and pointer arithmetic step by step.
- 💻 **Live Cloud C Compiler** — Write, compile, and run real C programs right in your browser without installing GCC.
- 🧪 **11 Interactive Visual Labs** — Stack vs Heap, Pointers, 2D Arrays, Recursion Call Stack, Sorting, Bitwise, Struct Padding, and more.
- 🤖 **Built-in C Assistant** — Instant Q&A for common C concepts and beginner bugs.
- 🏆 **Gamification** — XP, daily streaks with freezes, achievements, confetti, and downloadable certificates.
- 🌍 **Global Curriculum** — Clean, university-agnostic, systems-programming-focused roadmap.

---

## 🧪 The C Visual Lab (11 Live Simulators)

No signup required. Everything runs client-side:

| Lab | What It Visualizes |
| :--- | :--- |
| **Stack vs Heap Memory** | Local variables vs `malloc`/`calloc` heap allocation |
| **Pointer Playground** | Address-of (`&`), dereference (`*`), live pointer arrow |
| **1D Array Index & Bounds** | Index, offset formula `base + i*4`, out-of-bounds warning |
| **2D Array Row-Major Layout** | Logical `m[r][c]` grid mapped to contiguous RAM |
| **Struct Padding & Unions** | Byte alignment, invisible padding, member reordering, union overlay |
| **Loop Trace** | Step-through execution of `for` loop iterations & variable watch |
| **Recursion Call Stack** | Push/pop call frames for recursive `factorial(n)` |
| **Sorting Visualizer** | Bubble, Selection, and Insertion sort comparisons & swaps |
| **Bitwise Playground** | 8-bit interactive `&`, `|`, `^`, `<<`, `>>`, `~` |
| **Data Types & Limits** | `sizeof`, LP64 bits, signed vs unsigned ranges, overflow |
| **String & Null Terminator** | `char[]`, ASCII codes, `\0`, `strlen` vs `sizeof` |

---

## 📚 Curriculum Roadmap

| # | Module | Highlights |
| :-: | :--- | :--- |
| **1** | **C Fundamentals & Linux** | Algorithms, flowcharts, Linux commands, `gcc` pipeline, Hello World anatomy |
| **2** | **I/O, Operators & Expressions** | `printf`/`scanf`, `%d`/`%f`, modulus, swapping, temperature & time conversions |
| **3** | **Branching & Control Flow** | `if-else`, `else-if` ladder, `switch-case`, leap year, grading, vowel/consonant |
| **4–5** | **Looping & Pattern Printing** | `for`, `while`, `do-while`, `break`/`continue`, prime, Armstrong, Fibonacci, GCD/LCM, patterns |
| **6–7** | **Arrays (1D & 2D)** | Contiguous memory, address math, linear search, duplicates, bubble sort, matrix transpose |
| **8** | **Functions & Storage Classes** | Prototypes, call by value vs pointers, recursion, `static`/`extern`/`auto`/`register` |
| **9** | **Character Arrays & Strings** | Null terminator, `string.h`, manual reverse, palindrome, ASCII case conversion |
| **10** | **Pointers & Dynamic Memory** | `&` and `*`, pointer arithmetic, Stack vs Heap, `malloc`/`calloc`/`realloc`/`free` |
| **11** | **Structures & Unions** | `struct`, dot vs arrow (`->`), `typedef`, padding, union shared memory |
| **12** | **File Handling in C** | `FILE*`, `fopen` modes, `fprintf`, `fgets`, `fgetc` EOF loops, `fclose` safety |

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 19, Vite 8, Tailwind CSS v4, React Router v7, Zustand (with `persist`) |
| **Auth** | Clerk (`@clerk/react` Core 3) |
| **Database & Sync** | Firebase Firestore |
| **Analytics** | Firebase Analytics |
| **C Execution** | OnlineCompiler.io API (proxied via Vite `/api` dev proxy) |
| **Icons & Graphics** | Lucide React, HTML5 Canvas API (certificates & share cards) |
| **Deployment** | Firebase Hosting + GitHub |

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/cmastery.git
cd cmastery
