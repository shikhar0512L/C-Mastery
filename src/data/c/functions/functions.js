export const functionsBasics = {
  id: 'functions-basics',
  title: 'Functions, Call by Value/Reference, Recursion & Storage Classes',
  duration: '32 min',
  xp: 140,

  theory: [
    {
      type: 'text',
      content:
        'A function is a reusable named block of code that performs a specific task. Instead of writing the same logic 10 times inside main(), you write it once as a function and call it wherever needed. In fact, main() itself is a function—the entry point of your program.',
    },
    {
      type: 'code',
      title: 'function_basics.c — Declare, Define & Call',
      language: 'c',
      content:
        '#include <stdio.h>\n\nint add(int a, int b); // function prototype (declaration)\n\nint add(int a, int b) { // definition\n    return a + b;\n}\n\nint main() {\n    int result = add(5, 7); // function call\n    printf("%d", result);   // 12\n    return 0;\n}',
    },
    {
      type: 'breakdown',
      title: 'Function Anatomy — Word-by-Word Breakdown',
      items: [
        {
          code: 'int add(int a, int b);',
          explain:
            'Prototype: tells the compiler the function name, return type (int), and parameter types (two ints). Must appear before main() if the function is defined below main().',
        },
        {
          code: 'int add(int a, int b) { ... }',
          explain:
            'Definition: a and b are parameters (local copies of the arguments passed in). return sends a value back to the caller and exits the function immediately.',
        },
        {
          code: 'void printHello()',
          explain:
            'void means the function returns nothing. You call it as a statement: printHello();',
        },
        {
          code: 'return a + b;',
          explain:
            'Evaluates the expression and passes the result back to the place where add() was called.',
        },
      ],
    },
    {
      type: 'text',
      content:
        'In C, arguments are passed by value by default: the function gets a COPY of the variable, so modifying the parameter does not change the caller’s original variable. To let a function modify the original, pass its memory address (&x) into a pointer parameter (int *p). This is called call by reference.',
    },
    {
      type: 'breakdown',
      title: 'Call by Value vs Call by Reference',
      items: [
        {
          code: 'void change(int x) { x = 99; }',
          explain:
            'Call by value: only the local copy x becomes 99; the caller’s variable remains unchanged.',
        },
        {
          code: 'void change(int *p) { *p = 99; }',
          explain:
            'Call by reference: caller passes &x. Inside the function, *p dereferences the address and writes 99 directly into the caller’s memory.',
        },
      ],
    },
    {
      type: 'text',
      content:
        'Recursion is when a function calls itself to solve a smaller version of the same problem. Every recursive function MUST have: (1) a base case that stops recursion, and (2) a recursive step that moves closer to the base case. Each call creates a stack frame in memory.',
    },
    {
      type: 'code',
      title: 'recursion_factorial.c',
      language: 'c',
      content:
        'int fact(int n) {\n    if (n <= 1) return 1; // base case\n    return n * fact(n - 1); // recursive step\n}',
    },
    {
      type: 'widget',
      widgetType: 'recursion',
    },
    {
      type: 'text',
      content:
        'Storage classes control a variable’s lifetime and scope: auto (default local, destroyed when block exits), static (created once, retains value between calls), extern (global variable declared in another file), register (hint to store in CPU register).',
    },
    {
      type: 'code',
      title: 'static_counter.c',
      language: 'c',
      content:
        'void counter() {\n    static int c = 0; // initialized ONLY once\n    c++;\n    printf("%d ", c);\n}\n// Calling counter() 3 times prints: 1 2 3',
    },
    {
      type: 'steps',
      title: 'Dry Run: fact(4) Call Stack',
      items: [
        'fact(4) calls fact(3) — waits for result.',
        'fact(3) calls fact(2) — waits.',
        'fact(2) calls fact(1) — waits.',
        'fact(1) hits base case n <= 1 -> returns 1.',
        'fact(2) receives 1 -> returns 2 * 1 = 2.',
        'fact(3) receives 2 -> returns 3 * 2 = 6.',
        'fact(4) receives 6 -> returns 4 * 6 = 24.',
      ],
    },
    {
      type: 'warning',
      content:
        'Missing base case in recursion causes infinite recursive calls until stack memory overflows (Stack Overflow / Segmentation Fault). Also, arrays are NOT passed by value—passing an array name passes a pointer to its first element.',
    },
    {
      type: 'tip',
      content:
        'Keep functions small and single-purpose. If a function needs to modify a caller variable, return the new value or pass a pointer.',
    },
  ],

  challenges: [
    // 1. square() — user must implement return + call
    {
      type: 'code-challenge',
      prompt:
        'Complete the function square(int n) to return n*n, then call it in main to print: Square = <result>. Input: 6 -> Output: Square = 36',
      starterCode:
        '#include <stdio.h>\n\nint square(int n) {\n    // TODO: return n * n\n    return 0;\n}\n\nint main() {\n    int n;\n    scanf("%d", &n);\n    // TODO: call square(n) and print "Square = %d"\n    return 0;\n}',
      testCases: [{ input: '6', expectedOutput: 'Square = 36' }],
      hint: 'Inside square: return n * n; Inside main: printf("Square = %d", square(n));',
    },

    // 2. recursive factorial — user must write recursion
    {
      type: 'code-challenge',
      prompt:
        'Complete the recursive function fact(int n) to return n!. Input: 5 -> Output: Factorial is 120',
      starterCode:
        '#include <stdio.h>\n\nint fact(int n) {\n    // TODO: base case (n <= 1) and recursive step (n * fact(n - 1))\n    return 0;\n}\n\nint main() {\n    int n;\n    scanf("%d", &n);\n    // TODO: call fact(n) and print "Factorial is %d"\n    return 0;\n}',
      testCases: [
        { input: '5', expectedOutput: 'Factorial is 120' },
        { input: '4', expectedOutput: 'Factorial is 24' },
      ],
      hint: 'if (n <= 1) return 1; else return n * fact(n - 1);',
    },

    // 3. isPrime() — user must write prime logic
    {
      type: 'code-challenge',
      prompt:
        'Complete isPrime(int n) to return 1 if prime else 0. Input: 17 -> Output: 17 is a prime number | Input: 25 -> Output: 25 is NOT a prime number',
      starterCode:
        '#include <stdio.h>\n\nint isPrime(int n) {\n    // TODO: return 1 if n is prime, else 0\n    return 0;\n}\n\nint main() {\n    int n;\n    scanf("%d", &n);\n    // TODO: use isPrime(n) and print the exact required message\n    return 0;\n}',
      testCases: [
        { input: '17', expectedOutput: '17 is a prime number' },
        { input: '25', expectedOutput: '25 is NOT a prime number' },
      ],
      hint: 'Check n <= 1; loop i = 2 while i * i <= n; if n % i == 0 return 0; otherwise return 1.',
    },

    // 4. swap() using pointers — user must write pointer swap
    {
      type: 'code-challenge',
      prompt:
        'Complete swap(int *a, int *b) using pointers so it swaps two integers. Input: 10 20 -> Output: a=20 b=10',
      starterCode:
        '#include <stdio.h>\n\nvoid swap(int *a, int *b) {\n    // TODO: swap values using temporary variable and dereference (*a, *b)\n}\n\nint main() {\n    int a, b;\n    scanf("%d %d", &a, &b);\n    swap(&a, &b);\n    printf("a=%d b=%d", a, b);\n    return 0;\n}',
      testCases: [{ input: '10 20', expectedOutput: 'a=20 b=10' }],
      hint: 'int t = *a; *a = *b; *b = t;',
    },

    // 5. static counter — user must add static and increment
    {
      type: 'code-challenge',
      prompt:
        'Complete counter() using static storage class so calling it 3 times prints: 1 2 3',
      starterCode:
        '#include <stdio.h>\n\nvoid counter() {\n    // TODO: declare static int c = 0; increment and print "%d "\n}\n\nint main() {\n    counter();\n    counter();\n    counter();\n    return 0;\n}',
      testCases: [{ input: '', expectedOutput: '1 2 3' }],
      hint: 'static int c = 0; c++; printf("%d ", c);',
    },

    // 6. Predict output (call by value)
    {
      type: 'predict-output',
      code: '#include <stdio.h>\nvoid change(int x) { x = 100; }\nint main() {\n    int a = 5;\n    change(a);\n    printf("%d", a);\n    return 0;\n}',
      answer: '5',
      explanation:
        'C uses call by value: change() receives a copy of a, so modifying x does not affect a in main.',
    },

    // 7. Debug missing base case
    {
      type: 'debug-code',
      prompt:
        'This recursive factorial is missing its stopping condition and crashes. Fix the bug.',
      buggyCode:
        '#include <stdio.h>\nint fact(int n) {\n    return n * fact(n - 1);\n}\nint main() {\n    printf("%d", fact(4));\n    return 0;\n}',
      solution:
        '#include <stdio.h>\nint fact(int n) {\n    if (n <= 1) return 1;\n    return n * fact(n - 1);\n}\nint main() {\n    printf("%d", fact(4));\n    return 0;\n}',
      expectedOutput: '24',
      explanation:
        'Without a base case (if n <= 1 return 1), fact() calls itself forever and overflows the call stack.',
    },
  ],
};