export const branchingBasics = {
  id: 'branching-if-switch',
  title: 'Branching: if-else, else-if Ladder & switch-case',
  duration: '28 min',
  xp: 120,

  theory: [
    {
      type: 'text',
      content:
        'Until now, our programs ran every line from top to bottom. Real programs need to make decisions: "If the user enters a negative number, show an error; otherwise, calculate the square root." Branching lets a program choose between different paths based on a condition.',
    },
    {
      type: 'note',
      content:
        'In C, 0 means FALSE and any non-zero value (1, -5, 42) means TRUE. Comparison operators: == (equal), != (not equal), <, >, <=, >=. Logical operators: && (AND — both must be true), || (OR — at least one true), ! (NOT — reverses true/false).',
    },
    {
      type: 'code',
      title: 'if_else.c — Basic Decision',
      language: 'c',
      content:
        'if (a > b) {\n    printf("a is larger");\n} else if (a == b) {\n    printf("both are equal");\n} else {\n    printf("b is larger");\n}',
    },
    {
      type: 'breakdown',
      title: 'if-else & else-if — Word-by-Word Breakdown',
      items: [
        {
          code: 'if (condition)',
          explain:
            'Evaluates condition inside parentheses. If it is TRUE (non-zero), the block inside { } immediately below runs. If FALSE (0), C skips that block.',
        },
        {
          code: 'a == b',
          explain:
            'Double equals == checks equality ("are a and b equal?"). Single = assigns a value. Using = inside if is a classic beginner bug: if (a = 5) assigns 5 and is always true!',
        },
        {
          code: 'else if (condition)',
          explain:
            'Checked only if all previous if / else-if conditions were FALSE. You can chain as many else-if blocks as needed (else-if ladder).',
        },
        {
          code: 'else { ... }',
          explain:
            'Optional fallback block. Runs only when EVERY condition above was FALSE. Does not take parentheses or a condition.',
        },
      ],
    },
    {
      type: 'text',
      content:
        'When you have one variable being compared against many fixed integer/character constants (like menu choices 1, 2, 3 or weekday 0–6), switch-case is cleaner than a long else-if ladder.',
    },
    {
      type: 'code',
      title: 'switch_case.c — Menu Choice',
      language: 'c',
      content:
        'switch (choice) {\n    case 1:\n        printf("Add selected");\n        break;\n    case 2:\n        printf("Subtract selected");\n        break;\n    default:\n        printf("Invalid choice");\n}',
    },
    {
      type: 'breakdown',
      title: 'switch-case — Word-by-Word Breakdown',
      items: [
        {
          code: 'switch (choice)',
          explain:
            'Evaluates an integer or char expression inside parentheses. It cannot directly switch on strings or ranges like (marks >= 90 && marks <= 100).',
        },
        {
          code: 'case 1:',
          explain:
            'If value equals 1, execution jumps here. case labels must be compile-time integer/char constants, and end with a colon :.',
        },
        {
          code: 'break;',
          explain:
            'Crucial! It exits the switch block. Without break, C falls through into the next case and prints unwanted results.',
        },
        {
          code: 'default:',
          explain:
            'Runs if no case matches (like the final else). Optional, but good practice to catch invalid inputs.',
        },
      ],
    },
    {
      type: 'steps',
      title: 'Dry Run: Grade System (else-if ladder) for marks = 77',
      items: [
        'Check marks >= 90: 77 >= 90 is FALSE -> skip.',
        'Check marks >= 80: 77 >= 80 is FALSE -> skip.',
        'Check marks >= 70: 77 >= 70 is TRUE -> enter block, set grade = A, skip remaining else-if blocks.',
        'Print Secured grade is A.',
      ],
    },
    {
      type: 'warning',
      content:
        '3 branching traps: (1) Writing if (x = 10) instead of if (x == 10) overwrites x and is always true. (2) Forgetting break inside switch-case causes fall-through. (3) Without curly braces { }, an if only controls the very next single statement.',
    },
    {
      type: 'tip',
      content:
        'Nested if-else handles ranges and floating-point conditions cleanly; use switch-case only for exact integer/char matching.',
    },
  ],

  challenges: [
    {
      type: 'code-challenge',
      prompt:
        'Find the largest of two integers. Input: 80 990 -> Output: The largest number is 990',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int a, b;\n    scanf("%d %d", &a, &b);\n    // compare and print\n    return 0;\n}',
      testCases: [
        { input: '80 990', expectedOutput: 'The largest number is 990' },
        { input: '45 12', expectedOutput: 'The largest number is 45' },
      ],
      hint: 'Compare the two values, then choose the one that is not smaller for the output.',
    },
    {
      type: 'code-challenge',
      prompt:
        'Check whether an integer is ODD or EVEN. Input: 19 -> Output: 19 is an ODD number',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int n;\n    scanf("%d", &n);\n    // check n % 2 == 0\n    return 0;\n}',
      testCases: [
        { input: '19', expectedOutput: '19 is an ODD number' },
        { input: '100', expectedOutput: '100 is an EVEN number' },
      ],
      hint: 'Think about whether the number can be split into pairs with nothing left over.',
    },
    {
      type: 'code-challenge',
      prompt:
        'Determine whether a year is a leap year. Input: 2005 -> Output: 2005 is not a leap year. | Input: 1996 -> Output: 1996 is a leap year.',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int y;\n    scanf("%d", &y);\n    // leap year condition\n    return 0;\n}',
      testCases: [
        { input: '2005', expectedOutput: '2005 is not a leap year.' },
        { input: '1996', expectedOutput: '1996 is a leap year.' },
      ],
      hint: 'Years divisible by four are usually leap years, but century years need an extra check; every 400th year is an exception to that exception.',
    },
    {
      type: 'code-challenge',
      prompt:
        'Grade System: 90-100 -> O, 80-89 -> E, 70-79 -> A, 60-69 -> B, 50-59 -> C, 40-49 -> D, below 40 -> F. Input marks -> Output: Secured grade is <Grade>',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int marks;\n    scanf("%d", &marks);\n    // use else-if ladder\n    return 0;\n}',
      testCases: [
        { input: '95', expectedOutput: 'Secured grade is O' },
        { input: '77', expectedOutput: 'Secured grade is A' },
        { input: '55', expectedOutput: 'Secured grade is C' },
      ],
      hint: 'Check the grade bands from highest to lowest so a score is matched to its correct range only once.',
    },
    {
      type: 'code-challenge',
      prompt:
        'Print weekday name using switch-case (0=Sunday, 1=Monday, ..., 6=Saturday). Input: 3 -> Output: This is Wednesday',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int d;\n    scanf("%d", &d);\n    switch(d) {\n        // add cases with break\n    }\n    return 0;\n}',
      testCases: [
        { input: '3', expectedOutput: 'This is Wednesday' },
        { input: '0', expectedOutput: 'This is Sunday' },
      ],
      hint: 'Create one switch branch for each weekday number, and prevent execution from continuing into the next branch.',
    },
    {
      type: 'code-challenge',
      prompt:
        'Check whether a character is a VOWEL (a,e,i,o,u both cases), a CONSONANT, or NOT an alphabet. Input: B -> Output: B is a consonant',
      starterCode:
        '#include <stdio.h>\n#include <ctype.h>\n\nint main() {\n    char ch;\n    scanf("%c", &ch);\n    // check alphabet, then vowel/consonant\n    return 0;\n}',
      testCases: [
        { input: 'B', expectedOutput: 'B is a consonant' },
        { input: '%', expectedOutput: '% is not an alphabet' },
      ],
      hint: 'First decide whether the character is a letter; then compare it against the vowel set without being tripped up by letter case.',
    },
    {
      type: 'predict-output',
      code: '#include <stdio.h>\nint main() {\n    char ch = \'k\';\n    if (ch >= \'a\' && ch <= \'z\')\n        printf("%c", ch - 32);\n    else\n        printf("%c", ch);\n    return 0;\n}',
      answer: 'K',
      explanation:
        'In ASCII, lowercase letters are 32 greater than uppercase. k - 32 = K.',
    },
    {
      type: 'debug-code',
      prompt:
        'This switch-case is meant to print only "This is Wednesday" for input 3, but it prints extra days too. Fix the bug.',
      buggyCode:
        '#include <stdio.h>\nint main() {\n    int d = 3;\n    switch(d) {\n        case 3: printf("This is Wednesday");\n        case 4: printf("This is Thursday");\n    }\n    return 0;\n}',
      solution:
        '#include <stdio.h>\nint main() {\n    int d = 3;\n    switch(d) {\n        case 3: printf("This is Wednesday"); break;\n        case 4: printf("This is Thursday"); break;\n    }\n    return 0;\n}',
      expectedOutput: 'This is Wednesday',
      explanation:
        'Missing break; causes fall-through into case 4. Add break; after each case.',
    },
  ],
};