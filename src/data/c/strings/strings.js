export const stringsBasics = {
  id: 'strings-basics',
  title: 'Character Arrays & Strings: Null Terminator, string.h & Manipulation',
  duration: '28 min',
  xp: 130,

  theory: [
    {
      type: 'text',
      content:
        'C does NOT have a built-in string data type. A string is a char array ending with a null terminator \'\\0\' (ASCII 0). Functions like printf("%s") and strlen() scan until \\0.',
    },
    {
      type: 'breakdown',
      title: 'Char vs String Literal',
      items: [
        { code: "'A'", explain: 'Single char. 1 byte. ASCII 65.' },
        { code: '"A"', explain: "String literal: 'A' + '\\0'. 2 bytes." },
        { code: 'char s[] = "CODE";', explain: '5 bytes: C, O, D, E, \\0. strlen=4, sizeof=5.' },
        { code: 'scanf("%s", s);', explain: 'Reads one word (stops at space). No & needed for char array.' },
      ],
    },
    {
      type: 'widget',
      widgetType: 'string',
    },
    {
      type: 'code',
      title: 'string_functions.c',
      language: 'c',
      content:
        '#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char a[20] = "Hello";\n    char b[20] = "World";\n    printf("%zu\\n", strlen(a));\n    strcpy(b, a);\n    strcat(a, "!");\n    int cmp = strcmp("abc", "abd");\n    printf("%d", cmp < 0);\n    return 0;\n}',
    },
    {
      type: 'breakdown',
      title: 'string.h Functions Breakdown',
      items: [
        { code: 'strlen(s)', explain: 'Counts chars before \\0.' },
        { code: 'strcpy(dest, src)', explain: 'Copies src into dest including \\0.' },
        { code: 'strcmp(s1, s2)', explain: 'Returns 0 if identical. Do NOT use s1 == s2.' },
        { code: 'strcat(dest, src)', explain: 'Appends src to dest.' },
      ],
    },
    {
      type: 'code',
      title: 'manual_reverse.c',
      language: 'c',
      content:
        'char s[] = "CAT";\nint len = 0;\nwhile (s[len] != \'\\0\') len++;\nfor (int i = len - 1; i >= 0; i--) {\n    printf("%c", s[i]);\n}',
    },
    {
      type: 'steps',
      title: 'Dry Run: strlen("CAT") & Reverse',
      items: [
        'len increments until s[len] == \\0 -> len = 3.',
        'Reverse prints s[2]=T, s[1]=A, s[0]=C -> TAC.',
      ],
    },
    {
      type: 'warning',
      content:
        'String bugs: buffer too small for \\0; == instead of strcmp; missing \\0; unsafe gets().',
    },
    {
      type: 'tip',
      content:
        'ASCII: lowercase to uppercase = ch - 32; uppercase to lowercase = ch + 32.',
    },
  ],

  challenges: [
    {
      type: 'code-challenge',
      prompt:
        'Find length of a string WITHOUT using strlen(). Input: CODE -> Output: Length = 4',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    char s[100];\n    scanf("%s", s);\n    // TODO: count characters until s[i] == \'\\0\'\n    // TODO: print "Length = %d"\n    return 0;\n}',
      testCases: [{ input: 'CODE', expectedOutput: 'Length = 4' }],
      hint: 'int len = 0; while (s[len] != \'\\0\') len++; printf("Length = %d", len);',
    },
    {
      type: 'code-challenge',
      prompt: 'Reverse a string. Input: CODE -> Output: EDOC',
      starterCode:
        '#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char s[100];\n    scanf("%s", s);\n    // TODO: loop from strlen(s) - 1 down to 0 and print char\n    return 0;\n}',
      testCases: [{ input: 'CODE', expectedOutput: 'EDOC' }],
      hint: 'for (int i = strlen(s) - 1; i >= 0; i--) printf("%c", s[i]);',
    },
    {
      type: 'code-challenge',
      prompt:
        'Check whether a string is a Palindrome. Input: MADAM -> Output: MADAM is a Palindrome | Input: HELLO -> Output: HELLO is not a Palindrome',
      starterCode:
        '#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char s[100];\n    scanf("%s", s);\n    // TODO: compare left and right characters\n    return 0;\n}',
      testCases: [
        { input: 'MADAM', expectedOutput: 'MADAM is a Palindrome' },
        { input: 'HELLO', expectedOutput: 'HELLO is not a Palindrome' },
      ],
      hint: 'i = 0, j = strlen(s) - 1; while (i < j) if (s[i++] != s[j--]) flag = 0.',
    },
    {
      type: 'code-challenge',
      prompt: 'Count vowels and consonants in a lowercase word. Input: hello -> Output: Vowels=2 Consonants=3',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    char s[100];\n    scanf("%s", s);\n    int v = 0, c = 0;\n    // TODO: loop each char and count vowels/consonants\n    return 0;\n}',
      testCases: [{ input: 'hello', expectedOutput: 'Vowels=2 Consonants=3' }],
      hint: 'Check s[i] == a/e/i/o/u -> v++, else if a..z -> c++.',
    },
    {
      type: 'code-challenge',
      prompt: 'Convert a lowercase string to UPPERCASE. Input: coder -> Output: CODER',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    char s[100];\n    scanf("%s", s);\n    // TODO: convert each lowercase char to uppercase\n    return 0;\n}',
      testCases: [{ input: 'coder', expectedOutput: 'CODER' }],
      hint: 'if (s[i] >= \'a\' && s[i] <= \'z\') s[i] -= 32;',
    },
    {
      type: 'predict-output',
      code: '#include <stdio.h>\n#include <string.h>\nint main() {\n    char s[] = "C";\n    printf("%zu %zu", strlen(s), sizeof(s));\n    return 0;\n}',
      answer: '1 2',
      explanation: 'strlen = 1, sizeof includes \\0 = 2.',
    },
    {
      type: 'debug-code',
      prompt: 'This program should print "Equal", but prints "Not Equal". Fix the bug.',
      buggyCode: '#include <stdio.h>\nint main() {\n    char a[] = "abc";\n    char b[] = "abc";\n    if (a == b) printf("Equal");\n    else printf("Not Equal");\n    return 0;\n}',
      solution: '#include <stdio.h>\n#include <string.h>\nint main() {\n    char a[] = "abc";\n    char b[] = "abc";\n    if (strcmp(a, b) == 0) printf("Equal");\n    else printf("Not Equal");\n    return 0;\n}',
      expectedOutput: 'Equal',
      explanation: 'a == b compares addresses. Use strcmp(a, b) == 0.',
    },
  ],
};