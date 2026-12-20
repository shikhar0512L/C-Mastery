export function detectAndDebugError(query = '') {
  const q = query.toLowerCase()

  const rules = [
    {
      test: /expected\s+';'|expected\s+semicolon|missing\s+semicolon|expected ';' before/i,
      item: {
        id: 'err-missing-semicolon',
        category: 'Debugging & Errors',
        question: "Compiler error: expected ';' — How to fix?",
        answer:
          'A statement is missing a semicolon ; at the end. In C, every statement (printf, scanf, return, variable assignment, struct definition) must end with ;. Check the line mentioned in the error, including the line just above it.',
        code: '// Wrong\nprintf("Hello")\n\n// Correct\nprintf("Hello\\n");',
        lessonLink: { moduleId: 'week-1', lessonId: 'hello-world' },
      },
    },
    {
      test: /implicit declaration of function|undefined reference to `?printf|undefined reference to `?scanf|stdio\.h/i,
      item: {
        id: 'err-stdio',
        category: 'Debugging & Errors',
        question: 'implicit declaration / undefined reference to printf or scanf',
        answer:
          'You forgot #include <stdio.h> at the top of the file, or misspelled printf/scanf (C is case-sensitive: Printf != printf). Add #include <stdio.h>.',
        code: '#include <stdio.h>\n\nint main() {\n    printf("Fixed!\\n");\n    return 0;\n}',
        lessonLink: { moduleId: 'week-1', lessonId: 'hello-world' },
      },
    },
    {
      test: /segmentation fault|segfault|sigsegv|core dumped/i,
      item: {
        id: 'err-segfault',
        category: 'Debugging & Errors',
        question: 'Segmentation Fault (SIGSEGV) — Causes & Fix',
        answer:
          'Common causes: (1) Dereferencing NULL/uninitialized pointer, (2) Out-of-bounds array access (arr[n] on size n), (3) Missing & in scanf("%d", n), (4) Modifying a string literal, (5) Infinite recursion (stack overflow), (6) Using memory after free().',
        code: 'int n;\nscanf("%d", &n); // never forget &\n\nint *p = NULL;\n// *p = 10; // causes SIGSEGV',
        lessonLink: { moduleId: 'week-12', lessonId: 'pointers-basics' },
        labLink: '/lab',
      },
    },
    {
      test: /invalid operands to binary %|% on float|modulus float/i,
      item: {
        id: 'err-modulus-float',
        category: 'Debugging & Errors',
        question: 'Compile error: invalid operands to binary %',
        answer:
          'The % (modulus) operator works ONLY on integers (int, long, char). You passed a float or double. Either cast to int or use <math.h> fmod() for floating-point remainder.',
        code: '// Wrong: 5.5 % 2\nint r = 5 % 2; // Correct\n// For float: double rem = fmod(5.5, 2.0);',
        lessonLink: { moduleId: 'week-2', lessonId: 'io-expressions' },
      },
    },
    {
      test: /lvalue required|left operand of assignment/i,
      item: {
        id: 'err-lvalue',
        category: 'Debugging & Errors',
        question: 'Error: lvalue required as left operand of assignment',
        answer:
          'The left side of = must be a modifiable memory location (variable like x), not a literal, constant, or expression like 5 = x or arr + 1 = 10. Also check if you meant == instead of =.',
        code: '// Wrong\n5 = x;\n\n// Correct\nx = 5;',
      },
    },
    {
      test: /format .* expects argument of type|printf .*%d.*float|%f.*int/i,
      item: {
        id: 'err-format-mismatch',
        category: 'Debugging & Errors',
        question: 'Warning/Error: format specifies type but argument has different type',
        answer:
          'You used the wrong format specifier in printf/scanf. Use %d for int, %f (or %.2f) for float, %lf in scanf for double, %c for char, %s for string, %zu for sizeof.',
        code: 'int n = 5;\nfloat f = 2.5;\nprintf("%d %.2f", n, f);',
        lessonLink: { moduleId: 'week-2', lessonId: 'io-expressions' },
      },
    },
    {
      test: /stray ['`‘’“”]|curly quotes|smart quotes/i,
      item: {
        id: 'err-smart-quotes',
        category: 'Debugging & Errors',
        question: 'Error: stray quote / invalid characters',
        answer:
          'You pasted smart/curly quotes (“ ” ‘ ’) from Word, WhatsApp, or notes app. C requires straight ASCII quotes (" ") and apostrophes (\' \'). Retype the quotes.',
        code: '// Wrong: printf(“Hello”);\n// Correct: printf("Hello\\n");',
        lessonLink: { moduleId: 'week-1', lessonId: 'hello-world' },
      },
    },
    {
      test: /undefined reference to `?sqrt|undefined reference to `?pow|math\.h/i,
      item: {
        id: 'err-math-link',
        category: 'Debugging & Errors',
        question: 'undefined reference to sqrt / pow — How to fix?',
        answer:
          'Add #include <math.h> at the top and link the math library with -lm when compiling: gcc file.c -o file -lm.',
        code: '#include <stdio.h>\n#include <math.h>\n// gcc file.c -o file -lm',
      },
    },
    {
      test: /control reaches end of non-void|missing return/i,
      item: {
        id: 'err-missing-return',
        category: 'Debugging & Errors',
        question: 'Warning: control reaches end of non-void function',
        answer:
          'A function declared to return a type (e.g., int) has a path that exits without a return statement. Ensure every branch returns a value, or add return 0; at the end of main().',
        code: 'int max(int a, int b) {\n    if (a > b) return a;\n    return b; // covers all paths\n}',
        lessonLink: { moduleId: 'week-9', lessonId: 'functions-basics' },
      },
    },
    {
      test: /double free|free\(\): invalid pointer|heap corruption/i,
      item: {
        id: 'err-double-free',
        category: 'Debugging & Errors',
        question: 'Runtime error: double free or heap corruption',
        answer:
          'free() was called twice on the same pointer, or on a pointer that was not returned by malloc/calloc. After free(p), immediately set p = NULL so it cannot be freed again accidentally.',
        code: 'free(p);\np = NULL;',
        lessonLink: { moduleId: 'week-12', lessonId: 'pointers-basics' },
      },
    },
  ]

  for (const rule of rules) {
    if (rule.test.test(q)) {
      return rule.item
    }
  }
  return null
}