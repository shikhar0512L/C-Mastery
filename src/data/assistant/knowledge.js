export const C_KNOWLEDGE = [
  // ==================== MODULE 1: BASICS & LINUX ====================
  {
    id: 'hello-world-anatomy',
    category: 'Basics & Linux',
    keywords: ['hello world', '#include', 'stdio.h', 'int main', 'return 0', 'first program', 'printf'],
    question: 'Explain the Hello World C program line by line.',
    answer:
      '#include <stdio.h> brings in printf/scanf declarations. int main() is the entry point where execution begins. { } defines its body. printf("Hello, World!\\n"); prints text and \\n adds a newline; semicolon ; ends the statement. return 0; tells the OS the program finished successfully.',
    code: '#include <stdio.h>\n\nint main() {\n    printf("Hello, World!\\n");\n    return 0;\n}',
    lessonLink: { moduleId: 'week-1', lessonId: 'hello-world' },
  },
  {
    id: 'compilation-gcc',
    category: 'Basics & Linux',
    keywords: ['compile', 'gcc', 'run', 'executable', 'build', 'compiler', './hello'],
    question: 'How do I compile and run a C file using GCC?',
    answer:
      'Save your code in hello.c. Run gcc hello.c -o hello to compile it into an executable named hello. Then run ./hello in the terminal. Compilation goes through Preprocessor → Compiler → Assembler → Linker.',
    code: 'gcc hello.c -o hello\n./hello',
    lessonLink: { moduleId: 'week-1', lessonId: 'linux-commands' },
  },
  {
    id: 'linux-basic-commands',
    category: 'Basics & Linux',
    keywords: ['linux', 'pwd', 'ls', 'cd', 'mkdir', 'cp', 'mv', 'rm', 'rmdir', 'man', 'whereis', 'terminal'],
    question: 'What are the essential Linux commands for C development?',
    answer:
      'pwd shows current folder; ls lists files; cd changes folder; mkdir creates folder; cp copies; mv moves/renames; rm deletes file; rmdir deletes empty folder; man <cmd> opens manual; whereis locates a binary. Linux is case-sensitive and has no Recycle Bin for rm.',
    code: 'pwd\nls\nmkdir lab\ncd lab\ncp hello.c backup.c\nmv backup.c main.c\nman ls\nwhereis gcc\nrm main.c\nrmdir lab',
    lessonLink: { moduleId: 'week-1', lessonId: 'linux-commands' },
  },
  {
    id: 'flowchart-symbols',
    category: 'Basics & Linux',
    keywords: ['flowchart', 'algorithm', 'oval', 'diamond', 'rectangle', 'parallelogram'],
    question: 'What do flowchart shapes represent?',
    answer:
      'Oval = Start/End. Parallelogram = Input/Output (scanf/printf). Rectangle = Process/Calculation. Diamond = Decision/Condition (Yes/No branches). Arrows show execution direction.',
    lessonLink: { moduleId: 'week-1', lessonId: 'linux-commands' },
  },

  // ==================== MODULE 2: I/O & OPERATORS ====================
  {
    id: 'scanf-address-of',
    category: 'I/O & Operators',
    keywords: ['scanf', '&', 'address of', 'input', 'crash scanf', 'missing ampersand'],
    question: 'Why does scanf need the & symbol?',
    answer:
      'scanf needs the memory address of the variable so it can store the typed value inside it. &x means "address of x". For primitive variables (int, float, char), always write scanf("%d", &x). Forgetting & causes a crash or undefined behavior.',
    code: 'int n;\nscanf("%d", &n);',
    lessonLink: { moduleId: 'week-2', lessonId: 'io-expressions' },
  },
  {
    id: 'integer-division-trap',
    category: 'I/O & Operators',
    keywords: ['division', 'integer division', '7/2', 'float division', 'decimal dropped', 'average'],
    question: 'Why does 7 / 2 give 3 in C instead of 3.5?',
    answer:
      'Dividing two integers performs integer division and truncates the decimal part. To get 3.5, at least one operand must be float/double: 7 / 2.0 or (float)a / b. In printf, use %.2f for 2 decimal places.',
    code: 'int a = 7, b = 2;\nprintf("%d\\n", a / b);         // 3\nprintf("%.2f\\n", 7 / 2.0);    // 3.50\nprintf("%.2f\\n", (float)a / b); // 3.50',
    lessonLink: { moduleId: 'week-2', lessonId: 'io-expressions' },
  },
  {
    id: 'format-specifiers',
    category: 'I/O & Operators',
    keywords: ['format specifier', '%d', '%f', '%lf', '%c', '%s', '%p', '%zu', 'printf', 'scanf'],
    question: 'List common printf and scanf format specifiers.',
    answer:
      '%d = int, %f = float (printf), %lf = double (scanf), %c = char, %s = string, %u = unsigned int, %p = pointer address, %zu = size_t. Never use %d with float or %f with int.',
    code: 'int n; float f; char c;\nscanf("%d %f %c", &n, &f, &c);\nprintf("%d %.2f %c\\n", n, f, c);',
    lessonLink: { moduleId: 'week-2', lessonId: 'io-expressions' },
  },
  {
    id: 'modulus-operator',
    category: 'I/O & Operators',
    keywords: ['modulus', '%', 'remainder', 'last digit', 'even odd', 'n % 10'],
    question: 'How does the % (modulus) operator work?',
    answer:
      'a % b returns the remainder of integer division. n % 10 extracts the last digit. n % 2 == 0 checks even. % works ONLY with integers—using it on float causes a compile error.',
    code: 'int n = 234;\nint last = n % 10; // 4',
    lessonLink: { moduleId: 'week-2', lessonId: 'io-expressions' },
  },
  {
    id: 'swap-two-numbers',
    category: 'I/O & Operators',
    keywords: ['swap', 'swap without third variable', 'temp', 'xor swap'],
    question: 'How do I swap two numbers in C?',
    answer:
      'With a third variable (safest): temp = a; a = b; b = temp;. Without third variable: a = a + b; b = a - b; a = a - b; (risk of overflow with huge numbers).',
    code: 'int a = 10, b = 20, temp;\ntemp = a;\na = b;\nb = temp;',
    lessonLink: { moduleId: 'week-2', lessonId: 'io-expressions' },
  },

  // ==================== MODULE 3: BRANCHING ====================
  {
    id: 'equals-vs-double-equals',
    category: 'Branching',
    keywords: ['assignment', 'comparison', '=', '==', 'if always true', 'if (a = 5)'],
    question: 'Difference between = and == in C?',
    answer:
      '= is assignment (stores right value into left variable). == is comparison (checks equality). Writing if (x = 5) assigns 5 to x and is always true because 5 is non-zero. Always use if (x == 5) for comparison.',
    code: 'int x = 5;\nif (x == 5) printf("Equal"); // correct\n// if (x = 5) is a bug!',
    lessonLink: { moduleId: 'week-3', lessonId: 'branching-if-switch' },
  },
  {
    id: 'switch-break',
    category: 'Branching',
    keywords: ['switch', 'case', 'break', 'fallthrough', 'default'],
    question: 'Why is break needed in switch-case?',
    answer:
      'Without break, C falls through into the next case and executes multiple cases. Put break; after every case. default runs when no case matches. switch works only with integer or char constants, not ranges or floats.',
    code: 'switch (day) {\n    case 3: printf("Wednesday"); break;\n    default: printf("Invalid");\n}',
    lessonLink: { moduleId: 'week-3', lessonId: 'branching-if-switch' },
  },
  {
    id: 'leap-year-logic',
    category: 'Branching',
    keywords: ['leap year', 'year', '400', 'divisible by 4'],
    question: 'What is the C condition for a leap year?',
    answer:
      'A year is a leap year if it is divisible by 400, OR divisible by 4 and NOT divisible by 100: (y % 400 == 0) || (y % 4 == 0 && y % 100 != 0).',
    code: 'if ((y % 400 == 0) || (y % 4 == 0 && y % 100 != 0))\n    printf("Leap year");\nelse\n    printf("Not a leap year");',
    lessonLink: { moduleId: 'week-3', lessonId: 'branching-if-switch' },
  },

  // ==================== MODULE 4-5: LOOPS ====================
  {
    id: 'loop-choice',
    category: 'Loops',
    keywords: ['for', 'while', 'do while', 'loop', 'when to use'],
    question: 'When should I use for vs while vs do-while?',
    answer:
      'for: when count is known (1 to n). while: when repeating based on a condition that may be false initially (unknown iterations). do-while: when body must run at least once (e.g., menu prompts) because condition is checked AFTER the body.',
    code: 'for (int i = 1; i <= 5; i++) { /* ... */ }\nwhile (n > 0) { /* ... */ }\ndo { /* runs once */ } while (cond);',
    lessonLink: { moduleId: 'week-4', lessonId: 'looping-basics' },
  },
  {
    id: 'infinite-loop-fix',
    category: 'Loops',
    keywords: ['infinite loop', 'hangs', 'while loop stuck', 'i++', 'counter'],
    question: 'Why is my while loop running forever?',
    answer:
      'Usually because the loop variable is never updated inside the loop body. Make sure i++ or the update step exists, and the condition moves toward false. Also check if you used = instead of ==.',
    code: 'int i = 1;\nwhile (i <= 5) {\n    printf("%d ", i);\n    i++; // MUST update!\n}',
    lessonLink: { moduleId: 'week-4', lessonId: 'looping-basics' },
  },
  {
    id: 'digit-extraction',
    category: 'Loops',
    keywords: ['digit', 'extract digit', 'sum of digits', 'reverse number', '% 10', '/ 10'],
    question: 'How do I extract digits and reverse a number?',
    answer:
      'n % 10 gives the last digit; n / 10 removes the last digit. In a while (n > 0) loop, add n % 10 to sum for digit sum, or rev = rev * 10 + (n % 10) for reverse.',
    code: 'int n = 234, sum = 0, rev = 0;\nwhile (n > 0) {\n    int d = n % 10;\n    sum += d;\n    rev = rev * 10 + d;\n    n /= 10;\n}',
    lessonLink: { moduleId: 'week-4', lessonId: 'looping-basics' },
  },
  {
    id: 'break-continue',
    category: 'Loops',
    keywords: ['break', 'continue', 'skip iteration', 'exit loop'],
    question: 'Difference between break and continue?',
    answer:
      'break immediately exits the innermost loop or switch. continue skips the remaining statements of the current iteration and jumps to the next condition/update check.',
    code: 'for (int i = 1; i <= 5; i++) {\n    if (i == 3) continue;\n    if (i == 5) break;\n    printf("%d ", i); // 1 2 4\n}',
    lessonLink: { moduleId: 'week-4', lessonId: 'looping-basics' },
  },
  {
    id: 'nested-loop-pattern',
    category: 'Loops',
    keywords: ['nested loop', 'pattern', 'star triangle', 'pyramid', 'rows columns'],
    question: 'How do nested loops print star patterns?',
    answer:
      'Outer loop controls rows, inner loop controls columns. For a right triangle of n rows, row goes 1..n and inner col runs 1..row printing *, followed by \\n after each row.',
    code: 'for (int row = 1; row <= 4; row++) {\n    for (int col = 1; col <= row; col++) printf("*");\n    printf("\\n");\n}',
    lessonLink: { moduleId: 'week-4', lessonId: 'looping-basics' },
  },

  // ==================== MODULE 6-7: ARRAYS ====================
  {
    id: 'array-zero-index',
    category: 'Arrays',
    keywords: ['array', 'index', '0 based', 'out of bounds', 'arr[0]', 'contiguous'],
    question: 'Why do C arrays start at index 0 and what is out of bounds?',
    answer:
      'The index is the offset from the first element: arr[0] is at base address, arr[1] is +4 bytes (for int). For an array of size 5, valid indices are 0 to 4. Accessing arr[5] is out of bounds—C does not check, causing garbage or crash.',
    code: 'int arr[5] = {10, 20, 30, 40, 50};\n// valid: arr[0] ... arr[4]',
    lessonLink: { moduleId: 'week-6', lessonId: 'arrays-1d-2d' },
    labLink: '/lab',
  },
  {
    id: 'array-pointer-decay',
    category: 'Arrays',
    keywords: ['array vs pointer', 'decay', 'sizeof arr', 'arr + i', '*(arr+i)'],
    question: 'What is array-to-pointer decay in C?',
    answer:
      'In most expressions, array name arr decays to &arr[0]. So arr[i] equals *(arr + i). However, sizeof(arr) gives total array bytes (size * element_size), while sizeof(pointer) gives 8 bytes on 64-bit.',
    code: 'int arr[4] = {10, 20, 30, 40};\nprintf("%d", *(arr + 2)); // 30\nprintf("%zu", sizeof(arr)); // 16',
    lessonLink: { moduleId: 'week-6', lessonId: 'arrays-1d-2d' },
  },
  {
    id: '2d-array-row-major',
    category: 'Arrays',
    keywords: ['2d array', 'matrix', 'row major', 'address formula', 'm[r][c]'],
    question: 'How is a 2D array stored in memory?',
    answer:
      'Row-major order: row 0 left-to-right, then row 1, etc. For m[R][C], element m[r][c] is at linear offset r * C + c, and byte address = base + (r * C + c) * sizeof(type).',
    code: 'int m[2][3];\n// m[1][2] offset = 1*3 + 2 = 5th element',
    lessonLink: { moduleId: 'week-6', lessonId: 'arrays-1d-2d' },
    labLink: '/lab',
  },
  {
    id: 'bubble-sort',
    category: 'Arrays',
    keywords: ['bubble sort', 'sorting', 'ascending', 'nested loop swap'],
    question: 'How does Bubble Sort work in C?',
    answer:
      'Compare adjacent elements arr[j] and arr[j+1]; if arr[j] > arr[j+1], swap them. Repeat for n-1 passes. Largest element bubbles to the end after each pass.',
    code: 'for (int i = 0; i < n - 1; i++)\n    for (int j = 0; j < n - i - 1; j++)\n        if (arr[j] > arr[j + 1]) {\n            int t = arr[j]; arr[j] = arr[j + 1]; arr[j + 1] = t;\n        }',
    lessonLink: { moduleId: 'week-6', lessonId: 'arrays-1d-2d' },
    labLink: '/lab',
  },

  // ==================== MODULE 8: FUNCTIONS & STORAGE ====================
  {
    id: 'call-by-value-reference',
    category: 'Functions',
    keywords: ['call by value', 'call by reference', 'pass pointer', 'function copy'],
    question: 'Does C support pass by reference?',
    answer:
      'C is strictly pass-by-value: functions receive copies of arguments. To modify a caller variable, pass its address (&x) into a pointer parameter (int *p) and dereference *p inside the function.',
    code: 'void inc(int *p) { (*p)++; }\nint main() {\n    int x = 5;\n    inc(&x); // x becomes 6\n}',
    lessonLink: { moduleId: 'week-9', lessonId: 'functions-basics' },
  },
  {
    id: 'recursion-base-case',
    category: 'Functions',
    keywords: ['recursion', 'base case', 'factorial', 'stack overflow recursion'],
    question: 'How does recursion work and why does it crash?',
    answer:
      'A recursive function calls itself with a smaller input until a base case returns directly. Each call adds a stack frame. Without a base case, frames pile up forever -> Stack Overflow / Segmentation Fault.',
    code: 'int fact(int n) {\n    if (n <= 1) return 1; // base case\n    return n * fact(n - 1);\n}',
    lessonLink: { moduleId: 'week-9', lessonId: 'functions-basics' },
    labLink: '/lab',
  },
  {
    id: 'storage-classes',
    category: 'Functions',
    keywords: ['static', 'extern', 'auto', 'register', 'storage class', 'lifetime', 'scope'],
    question: 'Explain static, extern, auto, and register storage classes.',
    answer:
      'auto: default local variable on stack (dies on block exit). static: initialized once, retains value across calls for program lifetime. extern: declares global variable defined in another file. register: hint to store in CPU register (largely obsolete).',
    code: 'void counter() {\n    static int c = 0;\n    c++;\n    printf("%d ", c);\n}',
    lessonLink: { moduleId: 'week-9', lessonId: 'functions-basics' },
  },

  // ==================== MODULE 9: STRINGS ====================
  {
    id: 'string-null-terminator',
    category: 'Strings',
    keywords: ['string', 'char array', 'null terminator', '\\0', 'strlen', 'sizeof string'],
    question: 'Why do C strings end with \\0?',
    answer:
      'C strings are char arrays terminated by \\0 (ASCII 0). Functions like printf("%s"), strlen, and strcpy scan until \\0. strlen("CODE") = 4, while sizeof("CODE") or char s[] = "CODE" = 5 (includes \\0).',
    code: 'char s[] = "CODE";\n// memory: C O D E \\0\nprintf("%zu %zu", strlen(s), sizeof(s)); // 4 5',
    lessonLink: { moduleId: 'week-11', lessonId: 'strings-basics' },
    labLink: '/lab',
  },
  {
    id: 'strcmp-vs-equals',
    category: 'Strings',
    keywords: ['compare string', 'strcmp', 'a == b', 'string equality'],
    question: 'Why does s1 == s2 fail to compare C strings?',
    answer:
      '== compares memory addresses of the two char arrays, not their text. Use strcmp(s1, s2) == 0 to check equality. strcmp returns 0 when identical, negative if s1 < s2, positive if s1 > s2.',
    code: '#include <string.h>\nif (strcmp(a, b) == 0) printf("Equal");',
    lessonLink: { moduleId: 'week-11', lessonId: 'strings-basics' },
  },
  {
    id: 'string-io-scanf-fgets',
    category: 'Strings',
    keywords: ['scanf %s', 'fgets', 'spaces in string', 'gets unsafe'],
    question: 'How do I read a string with spaces in C?',
    answer:
      'scanf("%s", s) stops at the first whitespace. To read a full line with spaces, use fgets(s, sizeof(s), stdin). Avoid gets()—it is unsafe and removed from modern C.',
    code: 'char line[100];\nfgets(line, sizeof(line), stdin);',
    lessonLink: { moduleId: 'week-11', lessonId: 'strings-basics' },
  },

  // ==================== MODULE 10: POINTERS & MEMORY ====================
  {
    id: 'pointer-basics',
    category: 'Pointers & Memory',
    keywords: ['pointer', 'address', 'dereference', '*p', '&x', 'pointer basics'],
    question: 'What is a pointer in C?',
    answer:
      'A pointer stores the memory address of another variable. int *p = &x; makes p point to x. *p dereferences p to read or write x’s value. Pointers enable pass-by-reference, dynamic memory, and array traversal.',
    code: 'int x = 10;\nint *p = &x;\nprintf("%d", *p); // 10\n*p = 25;         // x is now 25',
    lessonLink: { moduleId: 'week-12', lessonId: 'pointers-basics' },
    labLink: '/lab',
  },
  {
    id: 'malloc-calloc-free',
    category: 'Pointers & Memory',
    keywords: ['malloc', 'calloc', 'realloc', 'free', 'heap', 'dynamic memory', 'memory leak'],
    question: 'Difference between malloc(), calloc(), and free()?',
    answer:
      'malloc(n * sizeof(int)) allocates uninitialized heap memory (garbage). calloc(n, sizeof(int)) allocates and zero-initializes. realloc resizes. Always check NULL and call free(p) to avoid memory leaks; set p = NULL after free.',
    code: 'int *arr = (int*)malloc(5 * sizeof(int));\nif (!arr) return 1;\narr[0] = 10;\nfree(arr);\narr = NULL;',
    lessonLink: { moduleId: 'week-12', lessonId: 'pointers-basics' },
    labLink: '/lab',
  },
  {
    id: 'dangling-null-pointer',
    category: 'Pointers & Memory',
    keywords: ['null pointer', 'dangling pointer', 'use after free', 'double free'],
    question: 'What are NULL, dangling pointers, and double free?',
    answer:
      'NULL pointer points to address 0—dereferencing it causes SIGSEGV. Dangling pointer points to memory already freed with free()—using it is undefined behavior. Double free calls free() twice on the same address. Set pointer to NULL after free.',
    code: 'int *p = NULL;\n// *p = 10; // CRASH!\nfree(p);\np = NULL;',
    lessonLink: { moduleId: 'week-12', lessonId: 'pointers-basics' },
  },
  {
    id: 'const-pointer',
    category: 'Pointers & Memory',
    keywords: ['const pointer', 'const int *', 'int *const', 'read-only'],
    question: 'Difference between const int *p and int *const p?',
    answer:
      'const int *p: pointer can be reassigned, but *p value cannot be changed (pointer to const). int *const p: pointer address is fixed, but *p value can change (const pointer).',
    code: 'int x = 10, y = 20;\nconst int *p1 = &x; p1 = &y; // OK\nint *const p2 = &x; *p2 = 30;  // OK',
    lessonLink: { moduleId: 'week-12', lessonId: 'pointers-basics' },
  },

  // ==================== MODULE 11: STRUCTS & UNIONS ====================
  {
    id: 'struct-vs-union',
    category: 'Structs & Unions',
    keywords: ['struct', 'union', 'difference', 'shared memory'],
    question: 'Difference between struct and union?',
    answer:
      'struct gives each member its own memory (total size = sum + padding). union overlaps all members at offset 0 (size = largest member); only one member should be used at a time.',
    code: 'struct S { int i; char c; }; // sizeof >= 8\nunion U { int i; char c; };  // sizeof = 4',
    lessonLink: { moduleId: 'week-14', lessonId: 'structs-basics' },
    labLink: '/lab',
  },
  {
    id: 'struct-padding',
    category: 'Structs & Unions',
    keywords: ['struct padding', 'alignment', 'sizeof struct', 'memory alignment'],
    question: 'Why is sizeof(struct) larger than the sum of its members?',
    answer:
      'CPUs read memory efficiently on aligned boundaries (e.g., int on 4-byte boundary). Compiler inserts invisible padding bytes between members and at the end. Reordering members largest-to-smallest reduces sizeof.',
    code: 'struct A { char a; int b; char c; }; // sizeof = 12\nstruct B { int b; char a; char c; }; // sizeof = 8',
    lessonLink: { moduleId: 'week-14', lessonId: 'structs-basics' },
    labLink: '/lab',
  },
  {
    id: 'dot-vs-arrow',
    category: 'Structs & Unions',
    keywords: ['dot operator', 'arrow operator', '->', 'struct pointer'],
    question: 'When to use . vs -> with structs?',
    answer:
      'Use dot (s.member) when accessing through a struct variable. Use arrow (p->member) when accessing through a pointer to struct. p->x is shorthand for (*p).x.',
    code: 'struct Point pt = {1, 2};\nstruct Point *p = &pt;\nprintf("%d %d", pt.x, p->y);',
    lessonLink: { moduleId: 'week-14', lessonId: 'structs-basics' },
  },

  // ==================== MODULE 12: FILES ====================
  {
    id: 'file-modes',
    category: 'Files',
    keywords: ['file', 'fopen', 'fclose', 'mode', 'r', 'w', 'a', 'r+', 'w+', 'rb', 'wb'],
    question: 'What are the file opening modes in C?',
    answer:
      '"r" read (must exist), "w" write (creates or erases/truncates), "a" append at end, "r+" read/write existing, "w+" read/write truncate, "a+" read/append, and add "b" (rb/wb) for binary mode. Always check if (fp == NULL) and call fclose(fp).',
    code: 'FILE *fp = fopen("data.txt", "w");\nif (!fp) { printf("File error"); return 1; }\nfprintf(fp, "Hello\\n");\nfclose(fp);',
    lessonLink: { moduleId: 'week-16', lessonId: 'files-basics' },
  },
  {
    id: 'file-read-eof-loop',
    category: 'Files',
    keywords: ['fgets', 'fscanf', 'fgetc', 'feof', 'read file', 'eof loop'],
    question: 'How do I read a file line by line or character by character?',
    answer:
      'For lines: while (fgets(line, sizeof(line), fp) != NULL) { ... }. For characters: int ch; while ((ch = fgetc(fp)) != EOF) { ... }. Avoid while (!feof(fp)) as it may process the last line twice.',
    code: 'char line[100];\nwhile (fgets(line, sizeof(line), fp) != NULL) {\n    printf("%s", line);\n}',
    lessonLink: { moduleId: 'week-16', lessonId: 'files-basics' },
  },

  // ==================== MODERN C / MISCELLANEOUS ====================
  {
    id: 'bitwise-ops',
    category: 'Operators & Bits',
    keywords: ['bitwise', 'and', 'or', 'xor', '<<', '>>', '~', 'bit manipulation', 'mask'],
    question: 'How do bitwise operators work in C?',
    answer:
      '& AND, | OR, ^ XOR, ~ NOT (1’s complement), << left shift (× 2^n), >> right shift (÷ 2^n). Useful for bit masks, flags, and fast arithmetic.',
    code: 'int a = 5; // 0101\nint b = 3; // 0011\na & b  // 1 (0001)\na | b  // 7 (0111)\na ^ b  // 6 (0110)\na << 1 // 10 (1010)',
    labLink: '/lab',
  },
  {
    id: 'sizeof-vs-strlen',
    category: 'Strings',
    keywords: ['sizeof', 'strlen', 'difference'],
    question: 'Difference between sizeof and strlen?',
    answer:
      'sizeof is a compile-time operator returning total bytes (includes \\0 for char arrays, and returns 8 for pointer on 64-bit). strlen is a runtime string.h function counting characters before \\0.',
    code: 'char s[] = "Hello";\nprintf("%zu %zu", sizeof(s), strlen(s)); // 6 5',
  },
  {
    id: 'operator-precedence',
    category: 'Operators & Bits',
    keywords: ['precedence', 'associativity', 'order of evaluation', '2 + 3 * 4'],
    question: 'What is operator precedence in C?',
    answer:
      'Postfix (() [] -> .) > Unary (! ~ ++ -- * &) > * / % > + - > Shift > Relational > Equality > Bitwise &, ^, | > && > || > ?: > =. Use parentheses to make intent clear.',
    code: 'int r = 2 + 3 * 4; // 14\nint r2 = (2 + 3) * 4; // 20',
  },
  {
    id: 'segfault-causes',
    category: 'Debugging & Errors',
    keywords: ['segmentation fault', 'segfault', 'sigsegv', 'crash', 'null pointer crash', 'out of bounds'],
    question: 'What causes Segmentation Fault in C?',
    answer:
      'Common causes: dereferencing NULL or uninitialized pointer, accessing out-of-bounds array index, using memory after free (dangling pointer), modifying string literal, missing & in scanf, or infinite recursion causing stack overflow.',
    code: 'int *p = NULL;\n// *p = 10; // SIGSEGV\n\nint arr[3];\n// arr[5] = 1; // UB',
    lessonLink: { moduleId: 'week-12', lessonId: 'pointers-basics' },
  },
  {
    id: 'header-guard',
    category: 'Basics & Linux',
    keywords: ['header guard', 'ifndef', '#pragma once', 'header file', 'include twice'],
    question: 'Why use include guards in header files?',
    answer:
      'They prevent a header file from being included multiple times in the same compilation unit, avoiding redefinition errors. Use #ifndef NAME_H / #define NAME_H ... #endif or #pragma once.',
    code: '#ifndef POINT_H\n#define POINT_H\n// declarations\n#endif',
  },
  {
    id: 'enum-c',
    category: 'Structs & Unions',
    keywords: ['enum', 'enumeration', 'named constants'],
    question: 'What is enum in C?',
    answer:
      'enum creates named integer constants for readability: enum Status { OK = 0, WARN = 1, ERR = 2 };. Values default to 0, 1, 2 if not specified.',
    code: 'enum Status { OK = 0, WARN = 1, ERR = 2 };\nenum Status s = OK;',
  },
  {
    id: 'volatile-keyword',
    category: 'Pointers & Memory',
    keywords: ['volatile', 'hardware register', 'isr', 'compiler optimize'],
    question: 'What does the volatile keyword do?',
    answer:
      'It tells the compiler the variable may change unexpectedly (e.g., memory-mapped hardware register or interrupt). Every read/write must hit memory and must not be optimized away.',
    code: 'volatile int *status = (volatile int*)0x4000;',
  },
  {
    id: 'ternary-operator',
    category: 'I/O & Operators',
    keywords: ['ternary', '?:', 'conditional operator'],
    question: 'How does the ternary operator work?',
    answer:
      'condition ? value_if_true : value_if_false evaluates one of two expressions compactly. Example: int max = (a > b) ? a : b;.',
    code: 'int max = (a > b) ? a : b;',
  },
]

export const QUICK_QUESTIONS = [
  'What is a pointer in C?',
  'Integer division trap',
  'malloc vs calloc',
  'Why segmentation fault?',
  'Why is sizeof(struct) larger?',
  'fopen modes in C',
  'strlen vs sizeof',
  'How nested loops print patterns?',
]