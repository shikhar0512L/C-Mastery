export const helloWorld = {
  id: 'hello-world',
  title: 'Your First C Program: Hello World & Line-by-Line Anatomy',
  duration: '18 min',
  xp: 80,

  theory: [
    // 1. The Program
    {
      type: 'text',
      content:
        'Every programmer’s first program prints "Hello, World!" on the screen. It looks small, but every single word and symbol inside it has a strict job. Let us look at the complete code first:',
    },
    {
      type: 'code',
      title: 'hello.c — Complete Program',
      language: 'c',
      content:
        '#include <stdio.h>\n\nint main() {\n    printf("Hello, World!\\n");\n    return 0;\n}',
    },

    // 2. Line-by-Line Breakdown
    {
      type: 'text',
      content:
        'Now let us dissect EVERY single line and symbol so you understand 100% of what the compiler sees:',
    },
    {
      type: 'breakdown',
      title: 'Line-by-Line & Token-by-Token Breakdown',
      items: [
        {
          code: '#include <stdio.h>',
          explain:
            '#include is a preprocessor command that attaches an external file before compilation. stdio.h stands for "standard input/output header". It contains the declaration of printf() and scanf(). Without this line, the compiler will say: implicit declaration of printf / undefined reference.',
        },
        {
          code: 'int main()',
          explain:
            'main is the special entry-point function where execution ALWAYS begins. int before main means main returns a whole number to the operating system when it finishes. The empty parentheses () mean main takes no inputs here.',
        },
        {
          code: '{  and  }',
          explain:
            'Curly braces define a block (scope). Everything between { and } belongs to main(). Code outside main() will not run unless called.',
        },
        {
          code: 'printf("Hello, World!\\n");',
          explain:
            'printf = "print formatted". It prints text inside double quotes to the screen. \\n is an escape sequence that moves the cursor to a new line after printing. The semicolon ; marks the end of the instruction (like a full stop in English).',
        },
        {
          code: '"Hello, World!\\n"',
          explain:
            'Text inside double quotes is a string literal. You must use straight double quotes (" "), never curly smart quotes (“ ”) from Word/notes apps.',
        },
        {
          code: 'return 0;',
          explain:
            'Ends main() and sends the value 0 to the operating system. By convention, 0 means "program ended successfully without errors". A non-zero value (like 1) means something went wrong.',
        },
      ],
    },

    // 3. Dry run / execution flow
    {
      type: 'steps',
      title: 'What Happens Step-by-Step When This Program Runs',
      items: [
        'Preprocessor reads #include <stdio.h> and brings in printf declarations.',
        'Compiler checks syntax (braces, semicolons, quotes) and compiles the code.',
        'Operating system loads the program and jumps to main().',
        'printf("Hello, World!\\n") writes Hello, World! followed by a newline to the terminal screen.',
        'return 0; exits main() and returns status 0 to the OS.',
      ],
    },

    // 4. Common beginner mistakes
    {
      type: 'warning',
      content:
        '4 things that break Hello World for absolute beginners: (1) Missing semicolon ; after printf(...) -> compiler error "expected ;". (2) Writing Printf or MAIN in wrong case -> C is case-sensitive! (3) Using curly quotes “Hello” instead of straight quotes "Hello". (4) Forgetting #include <stdio.h> at the top.',
    },
    {
      type: 'tip',
      content:
        'Escape sequences inside printf strings: \\n = new line, \\t = horizontal tab spacing, \\\\ = print a literal backslash, \\" = print a literal double quote.',
    },
  ],

  challenges: [
    // 1. MCQ: entry point
    {
      type: 'mcq',
      question: 'Which function is the mandatory starting point of every C program?',
      options: [
        { text: 'start()', correct: false },
        { text: 'main()', correct: true },
        { text: 'begin()', correct: false },
        { text: 'init()', correct: false },
      ],
      explanation:
        'When you run a C executable, the operating system looks for main() and starts executing from its first line.',
    },

    // 2. MCQ: #include <stdio.h>
    {
      type: 'mcq',
      question: 'Why do we write #include <stdio.h> at the top of a basic C program?',
      options: [
        { text: 'It makes the program run faster', correct: false },
        {
          text: 'It provides declarations for input/output functions like printf() and scanf()',
          correct: true,
        },
        { text: 'It tells the OS to print to a printer', correct: false },
        { text: 'It converts C into C++', correct: false },
      ],
      explanation:
        'stdio.h = Standard Input/Output header. Without it, the compiler does not know the signature of printf/scanf.',
    },

    // 3. Predict output with escape sequences
    {
      type: 'predict-output',
      code: '#include <stdio.h>\n\nint main() {\n    printf("C\\nMastery");\n    return 0;\n}',
      answer: 'C\nMastery',
      explanation:
        '\\n inserts a newline between C and Mastery, so they appear on two separate lines.',
    },

    // 4. Code-Fill: fix the missing piece
    {
      type: 'code-fill',
      code: '#include <stdio.h>\n\nint main() {\n    printf("Hello, World!\\n")____\n    return 0;\n}',
      blanks: [';'],
      expectedOutput: 'Hello, World!',
      explanation:
        'Every executable statement in C must end with a semicolon ;. Without it, compilation fails.',
    },

    // 5. Code Challenge
    {
      type: 'code-challenge',
      prompt: 'Write a C program that prints exactly: CMastery',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    // write your code here\n    return 0;\n}',
      testCases: [{ input: '', expectedOutput: 'CMastery' }],
      hint: 'Use the standard output function and make sure the displayed text matches the requested word exactly.',
    },

    // 6. Debug Challenge
    {
      type: 'debug-code',
      prompt:
        'This program is supposed to print "Hello" on one line, but it fails to compile. Find and fix the bug.',
      buggyCode:
        '#include <stdio.h>\n\nint main() {\n    printf("Hello")\n    return 0;\n}',
      solution:
        '#include <stdio.h>\n\nint main() {\n    printf("Hello\\n");\n    return 0;\n}',
      expectedOutput: 'Hello',
      explanation:
        'The printf statement is missing a semicolon ; at the end. Every statement in C must be terminated with ;.',
    },
  ],
};