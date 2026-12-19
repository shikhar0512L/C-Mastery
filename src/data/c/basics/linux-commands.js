export const linuxCommands = {
  id: 'linux-commands',
  title: 'What is Programming, Algorithms, Flowcharts & Linux Basics',
  duration: '20 min',
  xp: 80,

  theory: [
    {
      type: 'text',
      content:
        'A computer cannot understand English or Hindi. It only understands 0s and 1s (machine language). Programming is the art of giving step-by-step instructions to a computer in a language humans can read (like C), which is later translated into machine code.',
    },
    {
      type: 'note',
      content:
        'C is a compiled language. You write human-readable code in a .c file, and a tool called a compiler translates the entire file into an executable machine program before running it.',
    },
    {
      type: 'text',
      content:
        'Before writing code, programmers plan logic using two tools: an Algorithm (numbered step-by-step instructions in plain English) and a Flowchart (a visual map of those steps using standard shapes).',
    },
    {
      type: 'breakdown',
      title: 'Flowchart Symbols (Every Shape Explained)',
      items: [
        {
          code: 'Oval ( ⬭ )',
          explain:
            'Start / End — Every flowchart begins and ends with an oval (Terminator).',
        },
        {
          code: 'Parallelogram ( ▱ )',
          explain:
            'Input / Output — Used when taking data from the user (scanf) or showing results (printf).',
        },
        {
          code: 'Rectangle ( ▭ )',
          explain:
            'Process / Action — Used for calculations, assignments, or normal steps.',
        },
        {
          code: 'Diamond ( ◇ )',
          explain:
            'Decision / Condition — Asks a Yes/No (True/False) question and splits into two arrows (Yes / No).',
        },
        {
          code: 'Arrows ( → )',
          explain:
            'Flow lines — Show the exact direction in which instructions execute.',
        },
      ],
    },
    {
      type: 'text',
      content:
        'In professional programming, files and programs live on Linux servers. Linux commands let you navigate folders, create files, and compile C programs from the terminal instead of clicking folders with a mouse.',
    },
    {
      type: 'breakdown',
      title: 'Essential Linux Commands — Command-by-Command',
      items: [
        {
          code: 'pwd',
          explain:
            'Print Working Directory. Tells you which folder you are currently standing inside.',
        },
        {
          code: 'ls',
          explain: 'List. Shows all files and folders in your current directory.',
        },
        {
          code: 'cd folder_name',
          explain:
            'Change Directory. Moves inside the named folder. Use cd .. to go one folder back.',
        },
        {
          code: 'mkdir myfolder',
          explain: 'Make Directory. Creates a new empty folder named myfolder.',
        },
        {
          code: 'cp source.c backup.c',
          explain:
            'Copy. Duplicates source.c into backup.c; original stays untouched.',
        },
        {
          code: 'mv old.c new.c',
          explain:
            'Move / Rename. Moves a file or renames it if given a new name.',
        },
        {
          code: 'rm file.c',
          explain:
            'Remove. Deletes a file permanently (Linux terminal has no Recycle Bin).',
        },
        {
          code: 'rmdir myfolder',
          explain:
            'Remove Directory. Deletes an empty folder.',
        },
        {
          code: 'man ls',
          explain:
            'Manual. Opens built-in documentation/help for a command. Press q to quit.',
        },
        {
          code: 'whereis gcc',
          explain:
            'Locates the binary, source, and manual path of a program/command.',
        },
      ],
    },
    {
      type: 'text',
      content:
        'Writing a .c file is not enough—the computer cannot run a text file directly. You compile it with gcc and then execute the generated binary with ./ (current folder).',
    },
    {
      type: 'code',
      title: 'terminal.sh — Compile and Run C on Linux',
      language: 'bash',
      content:
        '# Step 1: Check your folder\npwd\nls\n\n# Step 2: Compile hello.c into an executable named hello\ngcc hello.c -o hello\n\n# Step 3: Run the executable (./ means "in current folder")\n./hello',
    },
    {
      type: 'steps',
      title: 'What Happens When You Run gcc hello.c -o hello',
      items: [
        'Preprocessor scans #include and #define lines and expands them.',
        'Compiler translates C code into assembly language for your CPU.',
        'Assembler converts assembly into machine-code object file (hello.o).',
        'Linker connects library code (like printf from stdio) and outputs the executable (hello).',
        'Running ./hello executes the machine instructions and prints output.',
      ],
    },
    {
      type: 'warning',
      content:
        'Never run "rm -rf" carelessly—it force-deletes folders recursively without confirmation. Also, Linux is case-sensitive: Hello.c and hello.c are different files!',
    },
    {
      type: 'tip',
      content:
        'Stuck on a Linux command? Run man <command> or <command> --help right inside the terminal.',
    },
  ],

  challenges: [
    {
      type: 'mcq',
      question: 'Which Linux command prints the folder you are currently inside?',
      options: [
        { text: 'ls', correct: false },
        { text: 'pwd', correct: true },
        { text: 'cd', correct: false },
        { text: 'whereis', correct: false },
      ],
      explanation: 'pwd stands for "print working directory".',
    },
    {
      type: 'mcq',
      question: 'Which command opens the built-in help manual for a Linux command?',
      options: [
        { text: 'help', correct: false },
        { text: 'man', correct: true },
        { text: 'info', correct: false },
        { text: 'whereis', correct: false },
      ],
      explanation: 'man <command> displays the manual page for that command.',
    },
    {
      type: 'mcq',
      question: 'In a flowchart, which shape is used for a Decision / Condition?',
      options: [
        { text: 'Rectangle', correct: false },
        { text: 'Oval', correct: false },
        { text: 'Diamond', correct: true },
        { text: 'Parallelogram', correct: false },
      ],
      explanation:
        'A diamond splits flow into True/False (Yes/No) branches. Oval = Start/End, Rectangle = Process, Parallelogram = Input/Output.',
    },
    {
      type: 'mcq',
      question:
        'You want to rename notes.c to main.c without changing contents. Which command is correct?',
      options: [
        { text: 'cp notes.c main.c', correct: false },
        { text: 'mv notes.c main.c', correct: true },
        { text: 'rm notes.c main.c', correct: false },
        { text: 'mkdir notes.c main.c', correct: false },
      ],
      explanation:
        'mv renames/moves a file. cp would leave both files existing.',
    },
    {
      type: 'mcq',
      question:
        'After compiling with "gcc hello.c -o hello", which command runs the resulting executable on Linux?',
      options: [
        { text: 'run hello', correct: false },
        { text: './hello', correct: true },
        { text: 'hello.exe', correct: false },
        { text: 'man hello', correct: false },
      ],
      explanation:
        './hello means "execute the file named hello located in the current folder (.)".',
    },
  ],
};