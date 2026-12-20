export const loopingBasics = {
  id: 'looping-basics',
  title: 'Loops in C: for, while, do-while, Series & Patterns',
  duration: '35 min',
  xp: 150,

  theory: [
    // ==================== 1. WHAT IS A LOOP ====================
    {
      type: 'text',
      content:
        'Imagine you have to print "Hello" 100 times. Writing printf("Hello\\n"); 100 times is painful. A loop lets you repeat a block of code automatically as long as a condition stays true. Every loop has 4 essential parts: (1) Initialization, (2) Condition check, (3) Loop body, (4) Update/Step.',
    },
    {
      type: 'note',
      content:
        'C has 3 loop types: for (best when you know how many times to repeat), while (repeat while condition is true, checked BEFORE each step), and do-while (like while, but runs at least ONCE before checking the condition).',
    },

    // ==================== 2. ZERO-KNOWLEDGE C ANATOMY ====================
    {
      type: 'text',
      content:
        'Before writing loops, let us decode EVERY line of a basic C program so nothing feels like magic:',
    },
    {
      type: 'breakdown',
      title: 'Anatomy of a C Program (Every Line Explained)',
      items: [
        {
          code: '#include <stdio.h>',
          explain:
            'Preprocessor directive. It includes the Standard Input/Output header file so you are allowed to use printf() and scanf(). Without this line, the compiler does not know what printf means.',
        },
        {
          code: 'int main() { ... }',
          explain:
            'Every C program starts execution from main(). int means this function returns an integer back to the operating system. Curly braces { } define the body (block) of the function.',
        },
        {
          code: 'int n;',
          explain:
            'Declares a variable named n of type int (integer/whole number). At this point n is an empty box in memory reserved for a whole number.',
        },
        {
          code: 'scanf("%d", &n);',
          explain:
            'Reads a whole number from the keyboard. "%d" means integer format. The & (address-of operator) tells scanf WHERE in memory n lives so it can store the typed value inside n. Forgetting & causes a crash!',
        },
        {
          code: 'printf("%d\\n", n);',
          explain:
            'Prints the value of n. "%d" is replaced by n’s value. \\n means newline (moves cursor to the next line).',
        },
        {
          code: 'return 0;',
          explain:
            'Ends main() and tells the OS "program finished successfully". Every simple statement in C ends with a semicolon ;.',
        },
      ],
    },

    // ==================== 3. FOR LOOP ====================
    {
      type: 'text',
      content:
        'The for loop packs Initialization, Condition, and Update in ONE line. Syntax: for (initialization; condition; update) { body }',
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
        {
          code: 'for',
          explain:
            'Keyword that tells the compiler a counted loop starts here.',
        },
        {
          code: 'int i = 1;',
          explain:
            'Initialization step. Runs ONCE at the very beginning. Creates an integer counter i and sets it to 1.',
        },
        {
          code: 'i <= 5;',
          explain:
            'Condition step. Checked BEFORE every iteration. As long as i is less than or equal to 5, the loop body runs. As soon as i becomes 6, the loop stops.',
        },
        {
          code: 'i++',
          explain:
            'Update step. Runs AFTER each iteration of the body. i++ is shorthand for i = i + 1 (increases i by 1). Note: there is NO semicolon after i++ inside the parentheses.',
        },
        {
          code: 'printf("%d ", i);',
          explain:
            'Loop body. Prints current i followed by a space. Runs for i = 1, 2, 3, 4, 5.',
        },
      ],
    },
    {
      type: 'steps',
      title: 'Dry Run of for (int i = 1; i <= 5; i++)',
      items: [
        'Initialization: i becomes 1.',
        'Check condition (1 <= 5): TRUE -> run body -> prints "1 " -> update i++ -> i becomes 2.',
        'Check condition (2 <= 5): TRUE -> prints "2 " -> i becomes 3.',
        'Check condition (3 <= 5): TRUE -> prints "3 " -> i becomes 4.',
        'Check condition (4 <= 5): TRUE -> prints "4 " -> i becomes 5.',
        'Check condition (5 <= 5): TRUE -> prints "5 " -> i becomes 6.',
        'Check condition (6 <= 5): FALSE -> loop exits. Final output: 1 2 3 4 5',
      ],
    },

    // ==================== 4. WHILE LOOP & DIGIT EXTRACTION ====================
    {
      type: 'text',
      content:
        'A while loop only needs a condition: initialization happens before the loop, and the update must happen INSIDE the body. This is why while is perfect when you do not know in advance how many digits or steps a number has (e.g., 234 has 3 digits, 1000 has 4).',
    },
    {
      type: 'code',
      title: 'digit_sum.c — Sum of digits of n',
      language: 'c',
      content:
        '#include <stdio.h>\n\nint main() {\n    int n = 234, sum = 0;\n    while (n > 0) {\n        int digit = n % 10;   // grab last digit\n        sum = sum + digit;    // add to sum\n        n = n / 10;           // chop off last digit\n    }\n    printf("Sum = %d", sum);\n    return 0;\n}',
    },
    {
      type: 'breakdown',
      title: 'Digit Extraction Trick (% 10 and / 10)',
      items: [
        {
          code: 'n % 10',
          explain:
            'The % (modulus) operator returns the REMAINDER of division. 234 % 10 = 4. That gives us the last digit of any positive integer.',
        },
        {
          code: 'n / 10',
          explain:
            'Integer division discards decimals. 234 / 10 = 23. That removes the last digit so the next iteration sees 23, then 2, then 0.',
        },
        {
          code: 'while (n > 0)',
          explain:
            'Keeps repeating until n becomes 0. When n is 0, there are no digits left, so the loop stops.',
        },
        {
          code: 'sum = sum + digit;',
          explain:
            'Accumulates the extracted digits: 0+4=4 -> 4+3=7 -> 7+2=9.',
        },
      ],
    },
    {
      type: 'steps',
      title: 'Dry Run for n = 234',
      items: [
        'Start: n = 234, sum = 0.',
        'Iteration 1: digit = 234 % 10 = 4; sum = 0 + 4 = 4; n = 234 / 10 = 23.',
        'Iteration 2: digit = 23 % 10 = 3; sum = 4 + 3 = 7; n = 23 / 10 = 2.',
        'Iteration 3: digit = 2 % 10 = 2; sum = 7 + 2 = 9; n = 2 / 10 = 0.',
        'Check n > 0: 0 > 0 is FALSE -> loop ends. Output: Sum = 9.',
      ],
    },

    // ==================== 5. DO-WHILE LOOP ====================
    {
      type: 'text',
      content:
        'do-while executes the body FIRST and checks the condition AFTER. That means it always runs at least once—even if the condition is false from the start. Syntax requires a semicolon after while(condition);.',
    },
    {
      type: 'code',
      title: 'do_while.c',
      language: 'c',
      content:
        '#include <stdio.h>\n\nint main() {\n    int i = 1;\n    do {\n        printf("%d ", i);\n        i++;\n    } while (i <= 3);\n    return 0;\n}',
    },
    {
      type: 'breakdown',
      title: 'while vs do-while Difference',
      items: [
        {
          code: 'while (i <= 3) { ... }',
          explain:
            'If i starts at 10, while checks 10 <= 3 (false) immediately and runs 0 times.',
        },
        {
          code: 'do { ... } while (i <= 3);',
          explain:
            'Even if i starts at 10, body runs ONCE first, then checks 10 <= 3 (false) and exits. Used for menus ("press 0 to exit") where at least one prompt must appear.',
        },
      ],
    },

    // ==================== 6. BREAK & CONTINUE ====================
    {
      type: 'text',
      content:
        'break immediately exits the innermost loop (or switch). continue skips the remaining body of the current iteration and jumps straight to the update/next condition check.',
    },
    {
      type: 'code',
      title: 'break_continue.c',
      language: 'c',
      content:
        'for (int i = 1; i <= 5; i++) {\n    if (i == 3) continue; // skip printing 3\n    if (i == 5) break;    // stop before printing 5\n    printf("%d ", i);\n}\n// Output: 1 2 4',
    },

    // ==================== 7. NESTED LOOPS & PATTERNS ====================
    {
      type: 'text',
      content:
        'A nested loop is a loop inside another loop. For patterns: the OUTER loop controls rows (how many lines), and the INNER loop controls columns (how many characters per line). Total executions of inner body = rows × columns.',
    },
    {
      type: 'code',
      title: 'pattern_star.c — Right Triangle of 4 rows',
      language: 'c',
      content:
        '#include <stdio.h>\n\nint main() {\n    int n = 4;\n    for (int row = 1; row <= n; row++) {\n        for (int col = 1; col <= row; col++) {\n            printf("*");\n        }\n        printf("\\n"); // new line after each row\n    }\n    return 0;\n}',
    },
    {
      type: 'breakdown',
      title: 'How Nested Loop Prints Stars',
      items: [
        {
          code: 'for (int row = 1; row <= n; row++)',
          explain:
            'Outer loop runs n times (4 rows). For row = 1, then 2, then 3, then 4.',
        },
        {
          code: 'for (int col = 1; col <= row; col++)',
          explain:
            'Inner loop runs `row` times on the current row. Row 1 prints 1 star, row 2 prints 2 stars, row 3 prints 3 stars, row 4 prints 4 stars.',
        },
        {
          code: 'printf("\\n");',
          explain:
            'Placed AFTER the inner loop (inside outer loop) so each row ends with a line break.',
        },
      ],
    },
    {
      type: 'widget',
      widgetType: 'loop-trace',
    },

    // ==================== 8. BEGINNER BUGS ====================
    {
      type: 'warning',
      content:
        'Top 4 beginner loop bugs: (1) Forgetting i++ inside while -> infinite loop. (2) Using = instead of == in condition (if (i = 5) assigns 5 and is always true). (3) Wrong boundary (< vs <=) -> off-by-one count. (4) Forgetting & in scanf("%d", n) -> crash.',
    },
    {
      type: 'tip',
      content:
        'Prime check optimization: you do not need to test divisors all the way to n-1. Testing i from 2 while i * i <= n is enough because factors come in pairs.',
    },
  ],

  // ==================== CHALLENGES ====================
  challenges: [
    // 1. Even numbers 1 to 50
    {
      type: 'code-challenge',
      prompt:
        'Print all even numbers from 2 to 50 separated by single spaces.',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    // print even numbers 2 4 6 ... 50\n    return 0;\n}',
      testCases: [
        {
          input: '',
          expectedOutput:
            '2 4 6 8 10 12 14 16 18 20 22 24 26 28 30 32 34 36 38 40 42 44 46 48 50',
        },
      ],
      hint: 'Even numbers are spaced two apart, so you can advance by that interval instead of testing every number.',
    },

    // 2. Print 1 to n
    {
      type: 'code-challenge',
      prompt:
        'Input n and print natural numbers from 1 to n separated by spaces. Input: 5 -> Output: 1 2 3 4 5',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int n;\n    scanf("%d", &n);\n    // print 1 to n\n    return 0;\n}',
      testCases: [
        { input: '5', expectedOutput: '1 2 3 4 5' },
        { input: '7', expectedOutput: '1 2 3 4 5 6 7' },
      ],
      hint: 'Begin at the first natural number and continue increasing until you have included the input limit.',
    },

    // 3. Print n to 1
    {
      type: 'code-challenge',
      prompt:
        'Input n and print numbers from n down to 1 separated by spaces. Input: 5 -> Output: 5 4 3 2 1',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int n;\n    scanf("%d", &n);\n    // print n down to 1\n    return 0;\n}',
      testCases: [
        { input: '5', expectedOutput: '5 4 3 2 1' },
        { input: '7', expectedOutput: '7 6 5 4 3 2 1' },
      ],
      hint: 'Start at the input value and move toward one, decreasing the counter on each pass.',
    },

    // 4. Sum & Average of 10 numbers
    {
      type: 'code-challenge',
      prompt:
        'Read 10 integers from input and print their sum and average (2 decimal places). Format: Sum=<sum> Avg=<avg>',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int x, sum = 0;\n    for (int i = 0; i < 10; i++) {\n        scanf("%d", &x);\n        // add to sum\n    }\n    // print Sum=<sum> Avg=<avg>\n    return 0;\n}',
      testCases: [
        {
          input: '1 2 3 4 5 6 7 8 9 10',
          expectedOutput: 'Sum=55 Avg=5.50',
        },
      ],
      hint: 'Keep a running total as each value is read. For the average, ensure the division is floating-point and format it to two decimal places.',
    },

    // 5. Sum of digits & Reverse number
    {
      type: 'code-challenge',
      prompt:
        'Input a number and print its digit sum and reverse. Input: 234 -> Output: Sum=9 Reverse=432',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int n, sum = 0, rev = 0;\n    scanf("%d", &n);\n    while (n > 0) {\n        // extract digit, add to sum, build reverse\n    }\n    printf("Sum=%d Reverse=%d", sum, rev);\n    return 0;\n}',
      testCases: [
        { input: '234', expectedOutput: 'Sum=9 Reverse=432' },
        { input: '1235', expectedOutput: 'Sum=11 Reverse=5321' },
      ],
      hint: 'Process one digit at a time from the end of the number. Use each digit for the sum, and shift the current reverse before adding its next digit.',
    },

    // 6. Factors of a number
    {
      type: 'code-challenge',
      prompt:
        'Input n and print all its factors in ascending order separated by spaces. Input: 6 -> Output: 1 2 3 6',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int n;\n    scanf("%d", &n);\n    // loop i = 1 to n, print if n % i == 0\n    return 0;\n}',
      testCases: [
        { input: '6', expectedOutput: '1 2 3 6' },
        { input: '21', expectedOutput: '1 3 7 21' },
      ],
      hint: 'A factor divides the number evenly, leaving no remainder. Check possible divisors in increasing order.',
    },

    // 7. Prime check
    {
      type: 'code-challenge',
      prompt:
        'Check whether n is prime. Input: 17 -> Output: 17 is a prime number | Input: 25 -> Output: 25 is NOT a prime number',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int n, isPrime = 1;\n    scanf("%d", &n);\n    // prime check\n    return 0;\n}',
      testCases: [
        { input: '17', expectedOutput: '17 is a prime number' },
        { input: '25', expectedOutput: '25 is NOT a prime number' },
      ],
      hint: 'Values below two are not prime. For larger values, look for a divisor; you only need to search up to the square root.',
    },

    // 8. Armstrong number (3-digit / cubes)
    {
      type: 'code-challenge',
      prompt:
        'Check if a 3-digit number is an Armstrong number (sum of cubes of digits == number, e.g. 153 = 1^3 + 5^3 + 3^3). Input: 153 -> Output: 153 is an Armstrong number',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int n, temp, sum = 0;\n    scanf("%d", &n);\n    temp = n;\n    while (temp > 0) {\n        int d = temp % 10;\n        // add cube of d\n        temp /= 10;\n    }\n    // compare sum == n and print\n    return 0;\n}',
      testCases: [
        { input: '153', expectedOutput: '153 is an Armstrong number' },
        { input: '121', expectedOutput: '121 is not an Armstrong number' },
      ],
      hint: 'For each digit, calculate its cube and add it to a running total, then compare that total with the original number.',
    },

    // 9. Palindrome number
    {
      type: 'code-challenge',
      prompt:
        'Check whether a number is a Palindrome (same forwards and backwards, e.g. 121). Input: 121 -> Output: 121 is a Palindrome',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int n, temp, rev = 0;\n    scanf("%d", &n);\n    temp = n;\n    // reverse temp into rev, compare rev == n\n    return 0;\n}',
      testCases: [
        { input: '121', expectedOutput: '121 is a Palindrome' },
        { input: '234', expectedOutput: '234 is not a Palindrome' },
      ],
      hint: 'Keep a copy of the original value, build its reverse, and compare the two before choosing the message.',
    },

    // 10. Fibonacci series
    {
      type: 'code-challenge',
      prompt:
        'Print the first n terms of the Fibonacci series starting from 0 and 1. Input: 5 -> Output: 0 1 1 2 3',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int n, a = 0, b = 1, next;\n    scanf("%d", &n);\n    // print n terms\n    return 0;\n}',
      testCases: [
        { input: '5', expectedOutput: '0 1 1 2 3' },
        { input: '10', expectedOutput: '0 1 1 2 3 5 8 13 21 34' },
      ],
      hint: 'Each new term comes from the previous two. Keep those two values updated as you move through the requested number of terms.',
    },

    // 11. Factorial & Strong number
    {
      type: 'code-challenge',
      prompt:
        'Check whether n is a Strong Number (sum of factorials of its digits == n, e.g. 145 = 1! + 4! + 5!). Input: 145 -> Output: 145 is a Strong number',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int n, temp, sum = 0;\n    scanf("%d", &n);\n    temp = n;\n    // for each digit, compute its factorial and add to sum\n    return 0;\n}',
      testCases: [
        { input: '145', expectedOutput: '145 is a Strong number' },
        { input: '121', expectedOutput: '121 is not a Strong number' },
      ],
      hint: 'For each digit, calculate that digit’s factorial and add it to a total; after processing every digit, compare the total with the original number.',
    },

    // 12. GCD and LCM
    {
      type: 'code-challenge',
      prompt:
        'Input two positive integers and print their GCD and LCM. Input: 12 18 -> Output: GCD=6 LCM=36',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int a, b, x, y, temp;\n    scanf("%d %d", &a, &b);\n    x = a; y = b;\n    // Euclidean algorithm for GCD\n    // LCM = (a * b) / GCD\n    return 0;\n}',
      testCases: [
        { input: '12 18', expectedOutput: 'GCD=6 LCM=36' },
        { input: '8 12', expectedOutput: 'GCD=4 LCM=24' },
      ],
      hint: 'Use the Euclidean idea: repeatedly replace the pair with the smaller value and the remainder until the remainder becomes zero. Use the resulting divisor to find the LCM.',
    },

    // 13. Star pattern
    {
      type: 'code-challenge',
      prompt:
        'Print a right-angled star triangle of n rows. Input: 4 -> Output:\n*\n**\n***\n****',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int n;\n    scanf("%d", &n);\n    // nested loops: row 1..n, col 1..row\n    return 0;\n}',
      testCases: [{ input: '4', expectedOutput: '*\n**\n***\n****' }],
      hint: 'Treat each row as its own repetition: the row number determines how many stars appear before moving to a new line.',
    },

    // 14. Predict output (do-while)
    {
      type: 'predict-output',
      code: '#include <stdio.h>\nint main() {\n    int i = 0, sum = 0;\n    do {\n        sum += i;\n        i++;\n    } while (i < 4);\n    printf("%d", sum);\n    return 0;\n}',
      answer: '6',
      explanation:
        'do-while adds i for i = 0, 1, 2, 3: 0 + 1 + 2 + 3 = 6.',
    },

    // 15. Debug infinite loop
    {
      type: 'debug-code',
      prompt:
        'This while loop should print "1 2 3 4 5" but it runs forever. Fix the bug.',
      buggyCode:
        '#include <stdio.h>\nint main() {\n    int i = 1;\n    while (i <= 5) {\n        printf("%d ", i);\n    }\n    return 0;\n}',
      solution:
        '#include <stdio.h>\nint main() {\n    int i = 1;\n    while (i <= 5) {\n        printf("%d ", i);\n        i++;\n    }\n    return 0;\n}',
      expectedOutput: '1 2 3 4 5',
      explanation:
        'Missing i++ keeps i at 1 forever. Adding i++ advances the counter until i becomes 6 and condition fails.',
    },
  ],
};