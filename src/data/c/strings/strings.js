export const stringsBasics = {
  id: 'strings-basics',
  title: 'Character Arrays & Strings: Null Terminator, string.h & Manipulation',
  duration: '28 min',
  xp: 130,

  theory: [
    {
      type: 'text',
      content:
        'C does NOT have a built-in string data type like Python or Java. A string in C is simply a char array ending with a special invisible character called the null terminator: \'\\0\' (ASCII value 0). This marker tells functions like printf("%s") and strlen() where the string ends.',
    },
    {
      type: 'breakdown',
      title: 'Char vs String Literal — Key Difference',
      items: [
        {
          code: '\'A\'',
          explain:
            'Single quotes = single char. Takes 1 byte. ASCII value 65.',
        },
        {
          code: '"A"',
          explain:
            'Double quotes = string literal. Takes 2 bytes: \'A\' followed by \'\\0\'.',
        },
        {
          code: 'char s[] = "CODE";',
          explain:
            'Compiler allocates 5 bytes: C, O, D, E, \\0. strlen(s) = 4, sizeof(s) = 5.',
        },
        {
          code: 'scanf("%s", s);',
          explain:
            'Reads a single word (stops at space). Notice NO & is needed for a char array because the array name already gives the starting address. To read a full line with spaces, use fgets(s, sizeof(s), stdin).',
        },
      ],
    },
    {
      type: 'widget',
      widgetType: 'string',
    },
    {
      type: 'code',
      title: 'string_functions.c — string.h Library',
      language: 'c',
      content:
        '#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char a[20] = "Hello";\n    char b[20] = "World";\n    printf("%zu\\n", strlen(a));      // 5\n    strcpy(b, a);                      // copies "Hello" into b\n    strcat(a, "!");                    // appends "!" -> "Hello!"\n    int cmp = strcmp("abc", "abd");    // negative (abc < abd)\n    printf("%d", cmp < 0);             // 1\n    return 0;\n}',
    },
    {
      type: 'breakdown',
      title: 'string.h Functions Breakdown',
      items: [
        {
          code: 'strlen(s)',
          explain:
            'Counts characters before \\0 (does NOT include \\0). "CODE" has strlen 4.',
        },
        {
          code: 'strcpy(dest, src)',
          explain:
            'Copies src into dest including \\0. Never use assignment b = a for arrays/strings!',
        },
        {
          code: 'strcmp(s1, s2)',
          explain:
            'Compares strings character by character. Returns 0 if IDENTICAL, negative if s1 < s2, positive if s1 > s2. Do NOT use s1 == s2 (that compares memory addresses).',
        },
        {
          code: 'strcat(dest, src)',
          explain:
            'Appends src to the end of dest. dest must have enough free space to hold both strings plus \\0.',
        },
      ],
    },
    {
      type: 'code',
      title: 'manual_reverse.c — Traverse Until \\0',
      language: 'c',
      content:
        'char s[] = "CAT";\nint len = 0;\nwhile (s[len] != \'\\0\') len++;\nfor (int i = len - 1; i >= 0; i--) {\n    printf("%c", s[i]);\n}',
    },
    {
      type: 'steps',
      title: 'Dry Run: strlen("CAT") & Reverse',
      items: [
        's[0] = \'C\' (!= \\0) -> len becomes 1.',
        's[1] = \'A\' (!= \\0) -> len becomes 2.',
        's[2] = \'T\' (!= \\0) -> len becomes 3.',
        's[3] = \'\\0\' -> loop stops. len = 3.',
        'Reverse loop i = 2 -> T, i = 1 -> A, i = 0 -> C -> prints TAC.',
      ],
    },
    {
      type: 'warning',
      content:
        'Common string bugs: (1) char s[5] = "Hello"; -> too small for 6 bytes including \\0. (2) Using == to compare strings instead of strcmp(). (3) Forgetting \\0 when building a string manually in a loop. (4) Using gets() (unsafe, removed from modern C—use fgets()).',
    },
    {
      type: 'tip',
      content:
        'ASCII trick: lowercase to uppercase = ch - 32; uppercase to lowercase = ch + 32. Check a letter with ch >= \'a\' && ch <= \'z\'.',
    },
  ],

  challenges: [
    {
      type: 'code-challenge',
      prompt:
        'Find length of a string WITHOUT using strlen(). Input: CODE -> Output: Length = 4',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    char s[100];\n    scanf("%s", s);\n    int len = 0;\n    while (s[len] != \'\\0\') len++;\n    printf("Length = %d", len);\n    return 0;\n}',
      testCases: [{ input: 'CODE', expectedOutput: 'Length = 4' }],
      hint: 'A C string ends with a special terminator. Count characters until you reach it.',
    },
    {
      type: 'code-challenge',
      prompt:
        'Reverse a string. Input: CODE -> Output: EDOC',
      starterCode:
        '#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char s[100];\n    scanf("%s", s);\n    // print reversed\n    return 0;\n}',
      testCases: [{ input: 'CODE', expectedOutput: 'EDOC' }],
      hint: 'The final character comes just before the terminator; traverse the characters in the opposite direction.',
    },
    {
      type: 'code-challenge',
      prompt:
        'Check whether a string is a Palindrome. Input: MADAM -> Output: MADAM is a Palindrome | Input: HELLO -> Output: HELLO is not a Palindrome',
      starterCode:
        '#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char s[100];\n    scanf("%s", s);\n    // compare left and right ends\n    return 0;\n}',
      testCases: [
        { input: 'MADAM', expectedOutput: 'MADAM is a Palindrome' },
        { input: 'HELLO', expectedOutput: 'HELLO is not a Palindrome' },
      ],
      hint: 'Compare matching characters from the two ends and work inward; any mismatch means the string is not a palindrome.',
    },
    {
      type: 'code-challenge',
      prompt:
        'Count vowels and consonants in a lowercase word. Input: hello -> Output: Vowels=2 Consonants=3',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    char s[100];\n    scanf("%s", s);\n    int v = 0, c = 0;\n    // count vowels and consonants\n    return 0;\n}',
      testCases: [{ input: 'hello', expectedOutput: 'Vowels=2 Consonants=3' }],
      hint: 'Inspect each letter and classify it as a vowel or a consonant; keep separate counts for the two groups.',
    },
    {
      type: 'code-challenge',
      prompt:
        'Convert a lowercase string to UPPERCASE. Input: coder -> Output: CODER',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    char s[100];\n    scanf("%s", s);\n    for (int i = 0; s[i] != \'\\0\'; i++) {\n        // convert lowercase to uppercase\n    }\n    printf("%s", s);\n    return 0;\n}',
      testCases: [{ input: 'coder', expectedOutput: 'CODER' }],
      hint: 'Character encodings place lowercase and uppercase letters in predictable ranges; convert only lowercase letters, or use a standard character-conversion function.',
    },
    {
      type: 'predict-output',
      code: '#include <stdio.h>\n#include <string.h>\nint main() {\n    char s[] = "C";\n    printf("%zu %zu", strlen(s), sizeof(s));\n    return 0;\n}',
      answer: '1 2',
      explanation:
        'strlen("C") counts characters before \\0 = 1. sizeof(s) counts all bytes including \\0 = 2.',
    },
    {
      type: 'debug-code',
      prompt:
        'This program should print "Equal", but it prints "Not Equal" even when both strings are "abc". Fix the bug.',
      buggyCode:
        '#include <stdio.h>\nint main() {\n    char a[] = "abc";\n    char b[] = "abc";\n    if (a == b)\n        printf("Equal");\n    else\n        printf("Not Equal");\n    return 0;\n}',
      solution:
        '#include <stdio.h>\n#include <string.h>\nint main() {\n    char a[] = "abc";\n    char b[] = "abc";\n    if (strcmp(a, b) == 0)\n        printf("Equal");\n    else\n        printf("Not Equal");\n    return 0;\n}',
      expectedOutput: 'Equal',
      explanation:
        'a == b compares memory addresses of two separate arrays. Use strcmp(a, b) == 0 to compare string contents.',
    },
  ],
};