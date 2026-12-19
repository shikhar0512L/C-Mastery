export const C_KNOWLEDGE = [
  {
    id: 'pointer-basics',
    keywords: ['pointer', 'address', 'dereference', '*p', '&x', 'pointer basics'],
    question: 'What is a pointer in C?',
    answer:
      'A pointer stores the memory address of another variable. `int *p = &x;` makes p point to x. `*p` dereferences it to read/write x’s value. Pointers enable dynamic memory, arrays, and pass-by-reference.',
    code: 'int x = 10;\nint *p = &x;\nprintf("%d", *p); // 10\n*p = 20;          // x becomes 20',
    lessonLink: { moduleId: 'week-12', lessonId: 'pointers' },
  },
  {
    id: 'malloc-calloc',
    keywords: ['malloc', 'calloc', 'realloc', 'free', 'heap', 'dynamic memory', 'memory leak'],
    question: 'Difference between malloc() and calloc()?',
    answer:
      '`malloc(size)` allocates uninitialized memory. `calloc(n, size)` allocates zero-initialized memory. Always check for NULL and `free()` after use to avoid memory leaks.',
    code: 'int *a = (int*)malloc(5 * sizeof(int));\nint *b = (int*)calloc(5, sizeof(int)); // all zeros\nfree(a);\nfree(b);',
    lessonLink: { moduleId: 'week-12', lessonId: 'dynamic-memory' },
  },
  {
    id: 'array-pointer-decay',
    keywords: ['array', 'pointer decay', 'arr', '&arr', 'array vs pointer', 'contiguous'],
    question: 'How are arrays and pointers related in C?',
    answer:
      'An array name decays to a pointer to its first element in most expressions: `arr` ≡ `&arr[0]`. Elements are contiguous: `arr[i]` is `*(arr + i)`. However, `sizeof(arr)` gives total array bytes while `sizeof(ptr)` gives pointer size (8 bytes on 64-bit).',
    code: 'int arr[4] = {10, 20, 30, 40};\nprintf("%d", *(arr + 2)); // 30\nprintf("%zu", sizeof(arr)); // 16 (4*4)',
    lessonLink: { moduleId: 'week-6', lessonId: 'arrays-1d' },
  },
  {
    id: 'string-null',
    keywords: ['string', 'char array', 'null terminator', '\\0', 'strlen', 'sizeof string'],
    question: 'Why do C strings end with \\0?',
    answer:
      'C strings are null-terminated character arrays. The `\\0` (ASCII 0) marks the end so functions like `printf("%s")`, `strlen`, `strcpy` know where the string stops. `strlen` counts chars excluding `\\0`, while `sizeof` includes it.',
    code: 'char s[] = "CODE";\n// memory: C O D E \\0\nprintf("%zu", strlen(s)); // 4\nprintf("%zu", sizeof(s)); // 5',
    lessonLink: { moduleId: 'week-11', lessonId: 'strings' },
  },
  {
    id: 'struct-padding',
    keywords: ['struct', 'padding', 'alignment', 'sizeof struct', 'union', 'memory alignment'],
    question: 'Why is sizeof(struct) larger than the sum of its members?',
    answer:
      'Compilers insert invisible padding bytes between members so each member sits at a naturally aligned address (e.g., `int` on 4-byte boundary). Reordering members from largest to smallest often shrinks the struct size.',
    code: 'struct A { char a; int b; char c; }; // sizeof = 12\nstruct B { int b; char a; char c; }; // sizeof = 8',
    lessonLink: { moduleId: 'week-14', lessonId: 'structs' },
  },
  {
    id: 'format-specifiers',
    keywords: ['printf', 'scanf', 'format specifier', '%d', '%f', '%lf', '%c', '%s', 'input output'],
    question: 'Common printf/scanf format specifiers?',
    answer:
      '`%d` int, `%f` float (scanf uses `%f` for float and `%lf` for double), `%c` char, `%s` string, `%u` unsigned int, `%ld` long, `%p` pointer address, `%zu` size_t. Always pass address (`&var`) to scanf.',
    code: 'int n;\nfloat f;\nscanf("%d %f", &n, &f);\nprintf("n=%d f=%.2f\\n", n, f);',
  },
  {
    id: 'segfault-ub',
    keywords: ['segmentation fault', 'segfault', 'undefined behavior', 'crash', 'dangling pointer', 'buffer overflow'],
    question: 'What causes segmentation fault in C?',
    answer:
      'Common causes: dereferencing NULL/uninitialized pointer, accessing out-of-bounds array index, using freed memory (dangling pointer), modifying string literal (`char *s = "hi"; s[0] = \'H\'`), and stack overflow from infinite recursion.',
    code: 'int *p = NULL;\n*p = 10; // ❌ SIGSEGV\n\nint arr[3];\narr[5] = 1; // ❌ undefined behavior (out of bounds)',
  },
  {
    id: 'swap-logic',
    keywords: ['swap', 'swap without third variable', 'xor swap', 'temp'],
    question: 'How to swap two numbers without a third variable?',
    answer:
      'Using addition/subtraction: `a = a + b; b = a - b; a = a - b;` or XOR: `a ^= b; b ^= a; a ^= b;`. In modern C, using a temp variable is clearest and safest (no overflow risk).',
    code: 'int a = 10, b = 20;\na = a + b; b = a - b; a = a - b;\n// a=20, b=10',
  },
  {
    id: 'modulus-digit',
    keywords: ['digit', 'extract digit', 'modulus', 'reverse number', 'sum of digits', '% 10', '/ 10'],
    question: 'How to extract digits of a number in C?',
    answer:
      '`n % 10` gives the last digit; `n / 10` removes the last digit. Loop `while (n > 0)` to process all digits (sum, reverse, count, palindrome).',
    code: 'int n = 354, sum = 0;\nwhile (n > 0) {\n    sum += n % 10;\n    n /= 10;\n}\n// sum = 12',
  },
  {
    id: 'loop-choice',
    keywords: ['for', 'while', 'do while', 'loop', 'infinite loop'],
    question: 'When to use for vs while vs do-while?',
    answer:
      'Use `for` when iteration count is known. Use `while` when repeating based on a condition that may be false initially. Use `do-while` when the body must execute at least once (e.g., menu-driven programs).',
    code: 'for (int i = 0; i < 5; i++) { /* ... */ }\nwhile (cond) { /* ... */ }\ndo { /* runs at least once */ } while (cond);',
  },
  {
    id: 'break-continue',
    keywords: ['break', 'continue', 'switch fallthrough'],
    question: 'Difference between break and continue?',
    answer:
      '`break` immediately exits the innermost loop or switch. `continue` skips the rest of the current iteration and jumps to the next iteration. In `switch`, missing `break` causes fall-through to the next case.',
    code: 'for (int i = 1; i <= 5; i++) {\n    if (i == 3) continue; // skip 3\n    if (i == 5) break;    // stop at 5\n    printf("%d ", i);     // 1 2 4\n}',
  },
  {
    id: 'recursion-base',
    keywords: ['recursion', 'base case', 'factorial', 'fibonacci recursion', 'stack overflow'],
    question: 'How does recursion work in C?',
    answer:
      'A recursive function calls itself with a smaller input until it reaches a base case that stops recursion. Each call creates a stack frame; forgetting the base case leads to stack overflow.',
    code: 'int fact(int n) {\n    if (n <= 1) return 1; // base case\n    return n * fact(n - 1);\n}',
    lessonLink: { moduleId: 'week-9', lessonId: 'functions' },
  },
  {
    id: 'call-by-value',
    keywords: ['call by value', 'call by reference', 'pass pointer', 'function parameters'],
    question: 'Does C support pass-by-reference?',
    answer:
      'C is strictly pass-by-value. To let a function modify the caller’s variable, pass its address (`int *`) and dereference inside the function.',
    code: 'void inc(int *p) { (*p)++; }\nint main() {\n    int x = 5;\n    inc(&x); // x becomes 6\n}',
  },
  {
    id: 'storage-classes',
    keywords: ['static', 'extern', 'auto', 'register', 'storage class', 'lifetime', 'scope'],
    question: 'Explain static, extern, auto, register storage classes.',
    answer:
      '`auto`: default local variable (stack). `static`: retains value across function calls (initialized once, persists for program lifetime). `extern`: declares a global variable defined in another file. `register`: hints compiler to keep in CPU register (deprecated/ignored in modern compilers).',
    code: 'void counter() {\n    static int c = 0;\n    c++;\n    printf("%d ", c);\n}',
  },
  {
    id: 'bitwise-ops',
    keywords: ['bitwise', 'and', 'or', 'xor', 'shift', '<<', '>>', '~', 'bit manipulation'],
    question: 'How do bitwise operators work?',
    answer:
      '`&` AND, `|` OR, `^` XOR, `~` NOT (1’s complement), `<<` left shift (multiply by 2^n), `>>` right shift (divide by 2^n). Useful for flags, masks, and fast arithmetic.',
    code: 'int a = 5;      // 0101\nint b = 3;      // 0011\na & b  // 1    (0001)\na | b  // 7    (0111)\na ^ b  // 6    (0110)\na << 1 // 10',
  },
  {
    id: 'file-modes',
    keywords: ['file', 'fopen', 'fclose', 'fprintf', 'fscanf', 'mode', 'r', 'w', 'a', 'rb', 'wb'],
    question: 'Common file opening modes in C?',
    answer:
      '`r` read (file must exist), `w` write (creates/truncates), `a` append, `r+` read+write from start, `w+` read+write truncate, `a+` read+append, and adding `b` (`rb`, `wb`) opens in binary mode. Always check if `fopen` returned NULL and `fclose(fp)` when done.',
    code: 'FILE *fp = fopen("data.txt", "w");\nif (!fp) { perror("fopen"); return 1; }\nfprintf(fp, "Hello File\\n");\nfclose(fp);',
    lessonLink: { moduleId: 'week-16', lessonId: 'files' },
  },
  {
    id: 'precedence',
    keywords: ['operator precedence', 'associativity', 'order of evaluation'],
    question: 'What is operator precedence in C?',
    answer:
      'Postfix (`() [] -> .`) > Unary (`! ~ ++ -- * &`) > Multiplicative (`* / %`) > Additive (`+ -`) > Shift > Relational > Equality > Bitwise AND/OR > Logical AND/OR > Ternary `?:` > Assignment `=`. Use parentheses when in doubt.',
    code: 'int r = 2 + 3 * 4; // 14, not 20\nint r2 = (2 + 3) * 4; // 20',
  },
  {
    id: 'sizeof-vs-strlen',
    keywords: ['sizeof', 'strlen', 'difference sizeof strlen'],
    question: 'Difference between sizeof and strlen?',
    answer:
      '`sizeof` is a compile-time operator returning total bytes (includes `\\0` for char arrays). `strlen` is a runtime library function counting characters up to `\\0`. For pointers, `sizeof` gives 8 (on 64-bit), not the array size.',
    code: 'char s[] = "Hello";\nprintf("%zu %zu", sizeof(s), strlen(s)); // 6 5',
  },
  {
    id: 'ternary',
    keywords: ['ternary', 'conditional operator', '?:'],
    question: 'How does the ternary operator work?',
    answer:
      '`condition ? expr_if_true : expr_if_false` is a compact single-expression alternative to simple if-else assignments.',
    code: 'int max = (a > b) ? a : b;',
  },
  {
    id: 'struct-vs-union',
    keywords: ['struct vs union', 'union', 'overlapping memory'],
    question: 'Difference between struct and union?',
    answer:
      'In a `struct`, every member has its own memory (total size = sum + padding). In a `union`, all members share the same memory starting at offset 0; size = largest member, and only one member is valid at a time.',
    code: 'union U { int i; char c[4]; }; // sizeof = 4',
  },
  {
    id: 'typedef-struct',
    keywords: ['typedef', 'typedef struct', 'alias'],
    question: 'How to simplify struct declarations with typedef?',
    answer:
      '`typedef struct { ... } Point;` lets you write `Point p;` instead of `struct Point p;`.',
    code: 'typedef struct {\n    int x;\n    int y;\n} Point;\nPoint p = {1, 2};',
  },
  {
    id: '2d-array-address',
    keywords: ['2d array', 'matrix', 'row major', 'address formula', 'multidimensional array'],
    question: 'How is a 2D array stored in memory?',
    answer:
      'C stores 2D arrays in row-major order: `m[r][c]` is at `base + (r * cols + c) * sizeof(type)`. All rows are contiguous in memory.',
    code: 'int m[2][3];\n// m[1][2] offset = (1*3 + 2)*4 = 20 bytes from base',
  },
  {
    id: 'infinite-loop-c',
    keywords: ['infinite loop', 'while 1', 'for ;;'],
    question: 'How do you write an infinite loop in C?',
    answer:
      '`while (1) { ... }` or `for (;;) { ... }`. Always provide a break or return exit condition to avoid hanging.',
    code: 'while (1) {\n    if (shouldStop) break;\n}',
  },
  {
    id: 'null-pointer',
    keywords: ['null', 'null pointer', 'free null'],
    question: 'What happens if you free(NULL)?',
    answer:
      '`free(NULL)` is a safe no-op defined by the C standard. Still, setting pointer to NULL after `free(p)` prevents accidental double-free / use-after-free bugs.',
    code: 'free(p);\np = NULL;',
  },
  {
    id: 'const-pointer',
    keywords: ['const', 'const pointer', 'pointer to const'],
    question: 'Difference between const int *p and int *const p?',
    answer:
      '`const int *p`: pointer can change, but pointee value cannot. `int *const p`: pointer is fixed, but value can change. `const int *const p`: both fixed.',
    code: 'int x = 10, y = 20;\nconst int *p1 = &x; p1 = &y; // ok\nint *const p2 = &x; *p2 = 30;  // ok',
  },
  {
    id: 'enum',
    keywords: ['enum', 'enumeration', 'named constants'],
    question: 'What is enum in C?',
    answer:
      '`enum` defines named integer constants, making code readable: `enum Status { OK, WARN, ERR };` (values default 0, 1, 2).',
    code: 'enum Status { OK = 0, WARN = 1, ERR = 2 };\nenum Status s = OK;',
  },
  {
    id: 'volatile',
    keywords: ['volatile', 'hardware register', 'isr'],
    question: 'What does volatile keyword do?',
    answer:
      'It tells the compiler the variable can change unexpectedly (e.g., memory-mapped hardware register or ISR), so every read/write must actually hit memory and not be optimized away.',
    code: 'volatile int *status = (volatile int*)0x4000;',
  },
  {
    id: 'include-guard',
    keywords: ['header guard', 'ifndef', '#pragma once', 'header file'],
    question: 'Why use include guards in header files?',
    answer:
      'They prevent a header from being included multiple times in the same translation unit. Either `#ifndef NAME_H / #define NAME_H ... #endif` or `#pragma once`.',
    code: '#ifndef POINT_H\n#define POINT_H\n// declarations\n#endif',
  },
]

export const QUICK_QUESTIONS = [
  'What is a pointer in C?',
  'malloc vs calloc?',
  'Why do C strings end with \\0?',
  'Why is sizeof(struct) larger?',
  'What causes segmentation fault?',
  'File modes in C?',
]