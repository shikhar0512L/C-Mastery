export const ioExpressions = {
  id: 'io-expressions',
  title: 'I/O, Operators & Expressions',
  duration: '28 min',
  xp: 120,

  theory: [
    {
      type: 'text',
      content:
        'A program is useless if it cannot take input from the user and show results on screen. In C, printf() sends output to the screen, and scanf() reads input from the keyboard. Both use format specifiers—special placeholders like %d and %f—to know what type of value is being printed or read.',
    },
    {
      type: 'code',
      title: 'addition.c — Read Two Numbers & Print Sum',
      language: 'c',
      content:
        '#include <stdio.h>\n\nint main() {\n    int a, b, sum;\n    scanf("%d %d", &a, &b);\n    sum = a + b;\n    printf("Sum is %d.", sum);\n    return 0;\n}',
    },
    {
      type: 'breakdown',
      title: 'I/O & Arithmetic — Word-by-Word Breakdown',
      items: [
        {
          code: 'int a, b, sum;',
          explain:
            'Declares three integer variables. In memory, each is a box that can hold a whole number (positive, negative, or zero) with no decimal part.',
        },
        {
          code: 'scanf("%d %d", &a, &b);',
          explain:
            'Reads two integers typed by the user separated by whitespace. %d means "integer". The & (address-of operator) tells scanf the exact memory address of a and b so it can store the typed values inside them. Forgetting & is a classic crash bug!',
        },
        {
          code: 'sum = a + b;',
          explain:
            'The + operator adds the values stored in a and b, then the = assignment operator stores the result in sum. This is a statement, so it ends with a semicolon ;.',
        },
        {
          code: 'printf("Sum is %d.", sum);',
          explain:
            'Prints the literal text "Sum is ", replaces %d with the value of sum, and prints a period ".".',
        },
      ],
    },
    {
      type: 'breakdown',
      title: 'Common Format Specifiers (printf & scanf)',
      items: [
        {
          code: '%d',
          explain: 'Whole numbers (int). Example: 25, -10, 0.',
        },
        {
          code: '%f',
          explain:
            'Decimal numbers (float). In scanf, %f reads into float. In printf, %.2f prints 2 digits after decimal.',
        },
        {
          code: '%lf',
          explain: 'Double-precision decimal (double) for scanf.',
        },
        {
          code: '%c',
          explain: "Single character (char), like 'A' or '7'.",
        },
        {
          code: '& inside scanf',
          explain:
            'For int/float/char variables, scanf needs & before the variable name (&a). For char arrays (strings), & is not used.',
        },
      ],
    },
    {
      type: 'text',
      content:
        'C provides arithmetic operators: + (add), - (subtract), * (multiply), / (divide), and % (modulus, remainder). % works ONLY on integers. Be careful: dividing two integers in C drops all decimals!',
    },
    {
      type: 'code',
      title: 'division_trap.c — Integer vs Float Division',
      language: 'c',
      content:
        '#include <stdio.h>\n\nint main() {\n    int a = 7, b = 2;\n    float c = 7.0 / 2.0;\n    printf("%d\\n", a / b); // 3 (decimals dropped!)\n    printf("%.2f\\n", c);   // 3.50\n    return 0;\n}',
    },
    {
      type: 'breakdown',
      title: 'Division & Modulus Rules',
      items: [
        {
          code: '7 / 2',
          explain: 'Both are integers, so C truncates toward zero: 7 / 2 = 3.',
        },
        {
          code: '7 / 2.0',
          explain:
            'One operand is float, so 7 converts to float: result is 3.5. Always use 9.0 / 5.0 in formulas!',
        },
        {
          code: 'a % b',
          explain:
            'Remainder of integer division. 7 % 2 = 1. Useful for last digit (n % 10) and unit conversion.',
        },
      ],
    },
    {
      type: 'note',
      content:
        'Key Formulas: Fahrenheit F = (C * 9.0 / 5.0) + 32.0 | Circle Area = 3.14159 * r * r | Triangle Area = 0.5 * base * height | Seconds → h = s / 3600, m = (s % 3600) / 60, sec = s % 60 | Paisa → Rupee = p / 100, Paisa = p % 100 | Meter → Km = m / 1000, Meter = m % 1000.',
    },
    {
      type: 'steps',
      title: 'Dry Run: Convert 8860 Seconds to H : M : S',
      items: [
        'Input: total_seconds = 8860.',
        'Hours = 8860 / 3600 = 2.',
        'Remaining seconds = 8860 % 3600 = 1660.',
        'Minutes = 1660 / 60 = 27.',
        'Seconds = 1660 % 60 = 40.',
        'Output: 8860 second = 2 Hour, 27 Minute and 40 Second.',
      ],
    },
    {
      type: 'tip',
      content:
        'Swap without third variable: a = a + b; b = a - b; a = a - b;',
    },
    {
      type: 'warning',
      content:
        'Top 4 Module 2 mistakes: (1) 9 / 5 gives 1 instead of 1.8—use 9.0 / 5.0. (2) Forgetting & in scanf. (3) %d with float. (4) % with float causes compile error.',
    },
  ],

  challenges: [
    {
      type: 'code-challenge',
      prompt:
        'Input two integers and print their sum in exact format: Sum is <result>. (Include the period.)',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int a, b;\n    scanf("%d %d", &a, &b);\n    // TODO: print sum as "Sum is %d."\n    return 0;\n}',
      testCases: [{ input: '12 13', expectedOutput: 'Sum is 25.' }],
      hint: 'printf("Sum is %d.", a + b);',
    },
    {
      type: 'code-challenge',
      prompt:
        'Convert Centigrade temperature to Fahrenheit. Input: 30 -> Output: The Fahrenheit temperature is: 86.00',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    float c, f;\n    scanf("%f", &c);\n    // TODO: calculate f using F = (C * 9.0/5.0) + 32.0\n    // TODO: print with 2 decimal places\n    return 0;\n}',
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
      explanation: '3.14159 × 11 × 11 = 380.13239 → 380.13.',
    },
    {
      type: 'code-challenge',
      prompt:
        'Swap two integers using a third variable. Input: 10 20 -> Output:\nBefore Swapping num1=10, num2=20\nAfter Swapping num1=20, num2=10',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int a, b, temp;\n    scanf("%d %d", &a, &b);\n    printf("Before Swapping num1=%d, num2=%d\\n", a, b);\n    // TODO: swap a and b using temp, then print After Swapping\n    return 0;\n}',
      testCases: [
        {
          input: '10 20',
          expectedOutput:
            'Before Swapping num1=10, num2=20\nAfter Swapping num1=20, num2=10',
        },
      ],
      hint: 'temp = a; a = b; b = temp;',
    },
    {
      type: 'code-challenge',
      prompt:
        'Convert total seconds into Hour, Minute and Second. Input: 8860 -> Output: 8860 second = 2 Hour, 27 Minute and 40 Second',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int sec, h, m, s;\n    scanf("%d", &sec);\n    // TODO: compute h, m, s using / and %\n    // TODO: print in exact format\n    return 0;\n}',
      testCases: [
        {
          input: '8860',
          expectedOutput:
            '8860 second = 2 Hour, 27 Minute and 40 Second',
        },
      ],
      hint: 'h = sec / 3600; m = (sec % 3600) / 60; s = sec % 60; printf("%d second = %d Hour, %d Minute and %d Second", sec, h, m, s);',
    },
    {
      type: 'code-challenge',
      prompt:
        'Convert total paisa into Rupees and remaining paisa. Input: 550 -> Output: 550 paisa = 5 Rupee and 50 paisa',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int paisa, rupee, rem;\n    scanf("%d", &paisa);\n    // TODO: calculate rupee and rem\n    // TODO: print exact format\n    return 0;\n}',
      testCases: [
        {
          input: '550',
          expectedOutput: '550 paisa = 5 Rupee and 50 paisa',
        },
      ],
      hint: 'rupee = paisa / 100; rem = paisa % 100;',
    },
    {
      type: 'code-challenge',
      prompt:
        'Convert distance in meters into Kilometers and meters. Input: 2430 -> Output: 2430 meter = 2 Km and 430 meters.',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int m, km, rem;\n    scanf("%d", &m);\n    // TODO: calculate km and rem\n    // TODO: print exact format\n    return 0;\n}',
      testCases: [
        {
          input: '2430',
          expectedOutput: '2430 meter = 2 Km and 430 meters.',
        },
      ],
      hint: 'km = m / 1000; rem = m % 1000;',
    },
    {
      type: 'code-fill',
      code: '#include <stdio.h>\nint main() {\n    int n = 354;\n    int hundreds = n / ____;\n    int tens = (n / 10) % ____;\n    int ones = n % ____;\n    int sum = hundreds + tens + ones;\n    printf("%d", sum);\n    return 0;\n}',
      blanks: ['100', '10', '10'],
      expectedOutput: '12',
      explanation: '354 -> 3 + 5 + 4 = 12.',
    },
    {
      type: 'debug-code',
      prompt:
        'This program should print sum of 1st and last digit of 234459 -> Sum of digits is: 11. It outputs 32 instead. Find and fix the bug.',
      buggyCode:
        '#include <stdio.h>\nint main() {\n    int n = 234459;\n    int last = n % 10;\n    int first = n / 10000;\n    printf("Sum of digits is: %d.", last + first);\n    return 0;\n}',
      solution:
        '#include <stdio.h>\nint main() {\n    int n = 234459;\n    int last = n % 10;\n    int first = n / 100000;\n    printf("Sum of digits is: %d.", last + first);\n    return 0;\n}',
      expectedOutput: 'Sum of digits is: 11.',
      explanation:
        '234459 has 6 digits, so divide by 100000 to get first digit 2.',
    },
  ],
};