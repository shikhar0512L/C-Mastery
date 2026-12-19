export const ioExpressions = {
  id: 'io-expressions',
  title: 'I/O, Operators & Expressions',
  duration: '25 min',
  xp: 100,

  theory: [
    {
      type: 'text',
      content:
        'C uses printf() to show output on screen and scanf() to read input from the keyboard. Both use format specifiers: %d for whole numbers (int), %f for decimals (float), and %c for single characters (char).',
    },
    {
      type: 'breakdown',
      title: 'scanf & printf Basics (Zero-Knowledge Breakdown)',
      items: [
        {
          code: 'int a, b;',
          explain:
            'Declares two integer variables (boxes in memory that can hold whole numbers without decimals).',
        },
        {
          code: 'scanf("%d %d", &a, &b);',
          explain:
            'Reads two integers from user input separated by space/enter. %d tells C to expect an int. & (address-of) gives C the memory location of a and b so it can store values there.',
        },
        {
          code: 'printf("Sum is %d.", a + b);',
          explain:
            'Prints text with %d replaced by the result of a + b. Everything outside %d prints literally.',
        },
      ],
    },
    {
      type: 'note',
      content:
        'Integer division vs Float division: 7 / 2 gives 3 (decimals dropped). To get 3.5, at least one side must be float/double: 7 / 2.0 gives 3.500000. Use %.2f in printf to print 2 decimal places.',
    },
    {
      type: 'note',
      content:
        'Key Formulas: F = (C * 9.0 / 5.0) + 32 | Circle Area = 3.14159 * r * r | Triangle Area = 0.5 * base * height | Seconds → h = s / 3600, m = (s % 3600) / 60, sec = s % 60.',
    },
    {
      type: 'tip',
      content:
        'Swap two numbers without a third variable: a = a + b; b = a - b; a = a - b;',
    },
  ],

  challenges: [
    {
      type: 'code-challenge',
      prompt:
        'Input two integers (space-separated) and print their sum in this exact format: Sum is <result> (with a period).',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int a, b;\n    scanf("%d %d", &a, &b);\n    // print sum\n    return 0;\n}',
      testCases: [{ input: '12 13', expectedOutput: 'Sum is 25.' }],
      hint: 'printf("Sum is %d.", a + b);',
    },
    {
      type: 'code-challenge',
      prompt:
        'Convert Centigrade temperature to Fahrenheit. Input: 30 -> Output: The Fahrenheit temperature is: 86.00',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    float c, f;\n    scanf("%f", &c);\n    f = (c * 9.0 / 5.0) + 32.0;\n    // print result\n    return 0;\n}',
      testCases: [
        {
          input: '30',
          expectedOutput: 'The Fahrenheit temperature is: 86.00',
        },
      ],
      hint: 'printf("The Fahrenheit temperature is: %.2f", f);',
    },
    {
      type: 'predict-output',
      code: '#include <stdio.h>\nint main() {\n    float r = 11, area = 3.14159 * r * r;\n    printf("%.2f", area);\n    return 0;\n}',
      answer: '380.13',
      explanation: '3.14159 × 11 × 11 = 380.13239 → rounded to 380.13.',
    },
    {
      type: 'code-challenge',
      prompt:
        'Swap two integers using a third variable. Input: 10 20 -> Output:\nBefore Swapping num1=10, num2=20\nAfter Swapping num1=20, num2=10',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int a, b, temp;\n    scanf("%d %d", &a, &b);\n    printf("Before Swapping num1=%d, num2=%d\\n", a, b);\n    // swap using temp and print After Swapping\n    return 0;\n}',
      testCases: [
        {
          input: '10 20',
          expectedOutput:
            'Before Swapping num1=10, num2=20\nAfter Swapping num1=20, num2=10',
        },
      ],
      hint: 'temp = a; a = b; b = temp; printf("After Swapping num1=%d, num2=%d", a, b);',
    },
    {
      type: 'code-challenge',
      prompt:
        'Convert seconds into Hour, Minute and Second. Input: 7560 -> Output: 7560 second = 2 Hour, 27 Minute and 40 Second',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int sec, h, m, s;\n    scanf("%d", &sec);\n    // calculate h, m, s\n    return 0;\n}',
      testCases: [
        {
          input: '7560',
          expectedOutput:
            '7560 second = 2 Hour, 27 Minute and 40 Second',
        },
      ],
      hint: 'h = sec / 3600; m = (sec % 3600) / 60; s = sec % 60;',
    },
    {
      type: 'code-fill',
      code: '#include <stdio.h>\nint main() {\n    int n = 354;\n    int hundreds = n / ____;\n    int tens = (n / 10) % ____;\n    int ones = n % ____;\n    int sum = hundreds + tens + ones;\n    printf("%d", sum);\n    return 0;\n}',
      blanks: ['100', '10', '10'],
      expectedOutput: '12',
      explanation:
        'For 3-digit number 354: hundreds = 354 / 100 = 3, tens = (354 / 10) % 10 = 5, ones = 354 % 10 = 4. Sum = 3 + 5 + 4 = 12 (no loops needed).',
    },
    {
      type: 'debug-code',
      prompt:
        'Print sum of 1st and last digit of 234459 -> Sum of digits is: 11. Fix the bug.',
      buggyCode:
        '#include <stdio.h>\nint main() {\n    int n = 234459;\n    int last = n % 10;\n    int first = n / 10000;\n    printf("Sum of digits is: %d.", last + first);\n    return 0;\n}',
      solution:
        '#include <stdio.h>\nint main() {\n    int n = 234459;\n    int last = n % 10;\n    int first = n / 100000;\n    printf("Sum of digits is: %d.", last + first);\n    return 0;\n}',
      expectedOutput: 'Sum of digits is: 11.',
      explanation:
        'For a 6-digit number, divide by 100000 (not 10000) to get the first digit. last = 9, first = 2 -> 11.',
    },
  ],
};