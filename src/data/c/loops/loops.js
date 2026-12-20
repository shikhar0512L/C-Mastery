export const loopingBasics = {
  id: 'looping-basics',
  title: 'Loops in C: for, while, do-while, Series & Patterns',
  duration: '35 min',
  xp: 150,

  theory: [
    {
      type: 'text',
      content:
        'Imagine you have to print "Hello" 100 times. Writing printf("Hello\\n"); 100 times is painful. A loop lets you repeat a block of code automatically as long as a condition stays true. Every loop has 4 essential parts: (1) Initialization, (2) Condition check, (3) Loop body, (4) Update/Step.',
    },
    {
      type: 'note',
      content:
        'C has 3 loop types: for (best when count is known), while (condition checked BEFORE each step), and do-while (runs at least ONCE before checking condition).',
    },
    {
      type: 'breakdown',
      title: 'Anatomy of a C Program (Every Line Explained)',
      items: [
        {
          code: '#include <stdio.h>',
          explain: 'Includes Standard Input/Output header for printf() and scanf().',
        },
        {
          code: 'int main() { ... }',
          explain: 'Execution starts from main(). int returns status to OS. { } is the body.',
        },
        {
          code: 'int n;',
          explain: 'Declares integer variable n.',
        },
        {
          code: 'scanf("%d", &n);',
          explain: 'Reads an integer into memory address of n.',
        },
        {
          code: 'printf("%d\\n", n);',
          explain: 'Prints n and moves to next line.',
        },
        {
          code: 'return 0;',
          explain: 'Tells OS program finished successfully.',
        },
      ],
    },
    {
      type: 'text',
      content:
        'The for loop packs Initialization, Condition, and Update in ONE line: for (initialization; condition; update) { body }',
    },
    {
      type: 'code',
      title: 'for_loop.c — Print 1 to 5',
      language: 'c',
      content:
        '#include <stdio.h>\n\nint main() {\n    for (int i = 1; i <= 5; i++) {\n        printf("%d ", i);\n    }\n    return 0;\n}',
    },
    {
      type: 'breakdown',
      title: 'for Loop — Word-by-Word Breakdown',
      items: [
        { code: 'for', explain: 'Starts a counted loop.' },
        { code: 'int i = 1;', explain: 'Initialization: runs ONCE before loop.' },
        { code: 'i <= 5;', explain: 'Condition: checked before each iteration.' },
        { code: 'i++', explain: 'Update: runs after each iteration (i = i + 1).' },
        { code: 'printf("%d ", i);', explain: 'Body: prints current i.' },
      ],
    },
    {
      type: 'steps',
      title: 'Dry Run of for (int i = 1; i <= 5; i++)',
      items: [
        'i = 1; check 1 <= 5 TRUE -> print "1 " -> i = 2.',
        'Check 2 <= 5 TRUE -> print "2 " -> i = 3.',
        'Check 3 <= 5 TRUE -> print "3 " -> i = 4.',
        'Check 4 <= 5 TRUE -> print "4 " -> i = 5.',
        'Check 5 <= 5 TRUE -> print "5 " -> i = 6.',
        'Check 6 <= 5 FALSE -> loop ends.',
      ],
    },
    {
      type: 'text',
      content:
        'A while loop checks condition first; initialization is before the loop and update is inside the body. Best when iterations count is unknown.',
    },
    {
      type: 'code',
      title: 'digit_sum.c — Sum of digits',
      language: 'c',
      content:
        '#include <stdio.h>\n\nint main() {\n    int n = 234, sum = 0;\n    while (n > 0) {\n        int digit = n % 10;\n        sum = sum + digit;\n        n = n / 10;\n    }\n    printf("Sum = %d", sum);\n    return 0;\n}',
    },
    {
      type: 'breakdown',
      title: 'Digit Extraction Trick (% 10 and / 10)',
      items: [
        { code: 'n % 10', explain: 'Extracts last digit (234 % 10 = 4).' },
        { code: 'n / 10', explain: 'Removes last digit (234 / 10 = 23).' },
        { code: 'while (n > 0)', explain: 'Repeats until n becomes 0.' },
      ],
    },
    {
      type: 'steps',
      title: 'Dry Run for n = 234',
      items: [
        'Iter 1: d=4, sum=4, n=23.',
        'Iter 2: d=3, sum=7, n=2.',
        'Iter 3: d=2, sum=9, n=0.',
        'Loop ends. Output: Sum = 9.',
      ],
    },
    {
      type: 'text',
      content:
        'do-while executes body FIRST, checks condition AFTER. Always runs at least once. Needs semicolon after while(condition);',
    },
    {
      type: 'code',
      title: 'do_while.c',
      language: 'c',
      content:
        '#include <stdio.h>\n\nint main() {\n    int i = 1;\n    do {\n        printf("%d ", i);\n        i++;\n    } while (i <= 3);\n    return 0;\n}',
    },
    {
      type: 'text',
      content:
        'break exits the innermost loop. continue skips remaining statements of current iteration.',
    },
    {
      type: 'code',
      title: 'break_continue.c',
      language: 'c',
      content:
        'for (int i = 1; i <= 5; i++) {\n    if (i == 3) continue;\n    if (i == 5) break;\n    printf("%d ", i);\n}\n// Output: 1 2 4',
    },
    {
      type: 'text',
      content:
        'Nested loops: Outer loop = rows, Inner loop = columns.',
    },
    {
      type: 'code',
      title: 'pattern_star.c',
      language: 'c',
      content:
        '#include <stdio.h>\n\nint main() {\n    int n = 4;\n    for (int row = 1; row <= n; row++) {\n        for (int col = 1; col <= row; col++) {\n            printf("*");\n        }\n        printf("\\n");\n    }\n    return 0;\n}',
    },
    {
      type: 'widget',
      widgetType: 'loop-trace',
    },
    {
      type: 'warning',
      content:
        'Top loop bugs: Forgetting i++ -> infinite loop. Using = instead of ==. Wrong boundary (< vs <=). Forgetting & in scanf.',
    },
    {
      type: 'tip',
      content:
        'For prime check, loop i from 2 while i * i <= n.',
    },
  ],

  challenges: [
    {
      type: 'code-challenge',
      prompt: 'Print all even numbers from 2 to 50 separated by single spaces.',
      starterCode: '#include <stdio.h>\n\nint main() {\n    // TODO: print even numbers 2 4 6 ... 50\n    return 0;\n}',
      testCases: [{ input: '', expectedOutput: '2 4 6 8 10 12 14 16 18 20 22 24 26 28 30 32 34 36 38 40 42 44 46 48 50' }],
      hint: 'for (int i = 2; i <= 50; i += 2) printf("%d ", i);',
    },
    {
      type: 'code-challenge',
      prompt: 'Print numbers from 1 to n. Input: 5 -> Output: 1 2 3 4 5',
      starterCode: '#include <stdio.h>\n\nint main() {\n    int n;\n    scanf("%d", &n);\n    // TODO: loop 1 to n and print each number with space\n    return 0;\n}',
      testCases: [
        { input: '5', expectedOutput: '1 2 3 4 5' },
        { input: '7', expectedOutput: '1 2 3 4 5 6 7' },
      ],
      hint: 'for (int i = 1; i <= n; i++) printf("%d ", i);',
    },
    {
      type: 'code-challenge',
      prompt: 'Print numbers from n down to 1. Input: 5 -> Output: 5 4 3 2 1',
      starterCode: '#include <stdio.h>\n\nint main() {\n    int n;\n    scanf("%d", &n);\n    // TODO: loop from n down to 1\n    return 0;\n}',
      testCases: [
        { input: '5', expectedOutput: '5 4 3 2 1' },
        { input: '7', expectedOutput: '7 6 5 4 3 2 1' },
      ],
      hint: 'for (int i = n; i >= 1; i--)',
    },
    {
      type: 'code-challenge',
      prompt: 'Read 10 integers and print Sum and Avg (2 decimal places). Format: Sum=<sum> Avg=<avg>',
      starterCode: '#include <stdio.h>\n\nint main() {\n    int x, sum = 0;\n    // TODO: loop 10 times, read x, add to sum\n    // TODO: print Sum=%d Avg=%.2f\n    return 0;\n}',
      testCases: [{ input: '1 2 3 4 5 6 7 8 9 10', expectedOutput: 'Sum=55 Avg=5.50' }],
      hint: 'float avg = sum / 10.0f; printf("Sum=%d Avg=%.2f", sum, avg);',
    },
    {
      type: 'code-challenge',
      prompt: 'Print digit sum and reverse. Input: 234 -> Output: Sum=9 Reverse=432',
      starterCode: '#include <stdio.h>\n\nint main() {\n    int n, sum = 0, rev = 0;\n    scanf("%d", &n);\n    // TODO: while (n > 0) extract digit, accumulate sum, reverse, divide n by 10\n    printf("Sum=%d Reverse=%d", sum, rev);\n    return 0;\n}',
      testCases: [
        { input: '234', expectedOutput: 'Sum=9 Reverse=432' },
        { input: '1235', expectedOutput: 'Sum=11 Reverse=5321' },
      ],
      hint: 'int d = n % 10; sum += d; rev = rev * 10 + d; n /= 10;',
    },
    {
      type: 'code-challenge',
      prompt: 'Print all factors of n. Input: 6 -> Output: 1 2 3 6',
      starterCode: '#include <stdio.h>\n\nint main() {\n    int n;\n    scanf("%d", &n);\n    // TODO: loop i from 1 to n, if n % i == 0 print i\n    return 0;\n}',
      testCases: [
        { input: '6', expectedOutput: '1 2 3 6' },
        { input: '21', expectedOutput: '1 3 7 21' },
      ],
      hint: 'if (n % i == 0) printf("%d ", i);',
    },
    {
      type: 'code-challenge',
      prompt: 'Check prime. Input: 17 -> Output: 17 is a prime number | Input: 25 -> Output: 25 is NOT a prime number',
      starterCode: '#include <stdio.h>\n\nint main() {\n    int n, isPrime = 1;\n    scanf("%d", &n);\n    // TODO: check divisibility and set isPrime, then print required message\n    return 0;\n}',
      testCases: [
        { input: '17', expectedOutput: '17 is a prime number' },
        { input: '25', expectedOutput: '25 is NOT a prime number' },
      ],
      hint: 'if (n <= 1) isPrime = 0; for (int i = 2; i * i <= n; i++) if (n % i == 0) { isPrime = 0; break; }',
    },
    {
      type: 'code-challenge',
      prompt: 'Check Armstrong number (sum of cubes of digits == n). Input: 153 -> Output: 153 is an Armstrong number',
      starterCode: '#include <stdio.h>\n\nint main() {\n    int n, temp, sum = 0;\n    scanf("%d", &n);\n    // TODO: extract digits, add cube of each digit to sum, compare with n\n    return 0;\n}',
      testCases: [
        { input: '153', expectedOutput: '153 is an Armstrong number' },
        { input: '121', expectedOutput: '121 is not an Armstrong number' },
      ],
      hint: 'temp = n; while (temp > 0) { int d = temp % 10; sum += d*d*d; temp /= 10; }',
    },
    {
      type: 'code-challenge',
      prompt: 'Check Palindrome number. Input: 121 -> Output: 121 is a Palindrome',
      starterCode: '#include <stdio.h>\n\nint main() {\n    int n, temp, rev = 0;\n    scanf("%d", &n);\n    // TODO: reverse the number and compare with original\n    return 0;\n}',
      testCases: [
        { input: '121', expectedOutput: '121 is a Palindrome' },
        { input: '234', expectedOutput: '234 is not a Palindrome' },
      ],
      hint: 'temp = n; while (temp > 0) { rev = rev * 10 + temp % 10; temp /= 10; }',
    },
    {
      type: 'code-challenge',
      prompt: 'Print first n Fibonacci terms (0, 1, ...). Input: 5 -> Output: 0 1 1 2 3',
      starterCode: '#include <stdio.h>\n\nint main() {\n    int n, a = 0, b = 1, next;\n    scanf("%d", &n);\n    // TODO: loop n times printing a and updating a, b\n    return 0;\n}',
      testCases: [
        { input: '5', expectedOutput: '0 1 1 2 3' },
        { input: '10', expectedOutput: '0 1 1 2 3 5 8 13 21 34' },
      ],
      hint: 'for (int i = 0; i < n; i++) { printf("%d ", a); next = a + b; a = b; b = next; }',
    },
    {
      type: 'code-challenge',
      prompt: 'Check Strong number (sum of digit factorials == n). Input: 145 -> Output: 145 is a Strong number',
      starterCode: '#include <stdio.h>\n\nint main() {\n    int n, temp, sum = 0;\n    scanf("%d", &n);\n    // TODO: for each digit compute factorial and add to sum\n    return 0;\n}',
      testCases: [
        { input: '145', expectedOutput: '145 is a Strong number' },
        { input: '121', expectedOutput: '121 is not a Strong number' },
      ],
      hint: 'Extract digit d, inner loop i=1..d to compute fact, add to sum.',
    },
    {
      type: 'code-challenge',
      prompt: 'Input two numbers and print GCD and LCM. Input: 12 18 -> Output: GCD=6 LCM=36',
      starterCode: '#include <stdio.h>\n\nint main() {\n    int a, b, x, y, temp;\n    scanf("%d %d", &a, &b);\n    x = a; y = b;\n    // TODO: Euclidean algorithm for GCD, then LCM = (a*b)/GCD\n    return 0;\n}',
      testCases: [
        { input: '12 18', expectedOutput: 'GCD=6 LCM=36' },
        { input: '8 12', expectedOutput: 'GCD=4 LCM=24' },
      ],
      hint: 'while (y != 0) { temp = y; y = x % y; x = temp; } int gcd = x;',
    },
    {
      type: 'code-challenge',
      prompt: 'Print right-angled star triangle of n rows. Input: 4 -> Output:\n*\n**\n***\n****',
      starterCode: '#include <stdio.h>\n\nint main() {\n    int n;\n    scanf("%d", &n);\n    // TODO: nested loops to print stars per row\n    return 0;\n}',
      testCases: [{ input: '4', expectedOutput: '*\n**\n***\n****' }],
      hint: 'Outer loop row=1..n, inner loop col=1..row printing *, then printf("\\n").',
    },
    {
      type: 'predict-output',
      code: '#include <stdio.h>\nint main() {\n    int i = 0, sum = 0;\n    do {\n        sum += i;\n        i++;\n    } while (i < 4);\n    printf("%d", sum);\n    return 0;\n}',
      answer: '6',
      explanation: 'do-while sums 0+1+2+3 = 6.',
    },
    {
      type: 'debug-code',
      prompt: 'This loop should print "1 2 3 4 5" but runs forever. Fix the bug.',
      buggyCode: '#include <stdio.h>\nint main() {\n    int i = 1;\n    while (i <= 5) {\n        printf("%d ", i);\n    }\n    return 0;\n}',
      solution: '#include <stdio.h>\nint main() {\n    int i = 1;\n    while (i <= 5) {\n        printf("%d ", i);\n        i++;\n    }\n    return 0;\n}',
      expectedOutput: '1 2 3 4 5',
      explanation: 'Missing i++ inside loop.',
    },
  ],
};