export const filesBasics = {
  id: 'files-basics',
  title: 'File Handling: fopen, fprintf, fscanf, fgets, fclose & Modes',
  duration: '30 min',
  xp: 140,

  theory: [
    {
      type: 'text',
      content:
        'All variables and arrays we used so far live in RAM, which is wiped clean when the program closes. File handling lets your C program save data permanently on disk so it survives after the program exits.',
    },
    {
      type: 'code',
      title: 'file_write_read.c — Write & Read Text File',
      language: 'c',
      content:
        '#include <stdio.h>\n\nint main() {\n    FILE *fp = fopen("notes.txt", "w");\n    if (fp == NULL) {\n        printf("Error opening file");\n        return 1;\n    }\n    fprintf(fp, "Hello File\\n");\n    fclose(fp);\n\n    fp = fopen("notes.txt", "r");\n    char line[100];\n    while (fgets(line, sizeof(line), fp) != NULL) {\n        printf("%s", line);\n    }\n    fclose(fp);\n    return 0;\n}',
    },
    {
      type: 'breakdown',
      title: 'File Handling — Word-by-Word Breakdown',
      items: [
        {
          code: 'FILE *fp;',
          explain:
            'FILE is a structure defined in <stdio.h> that represents an open file stream. fp is a pointer to that stream.',
        },
        {
          code: 'fopen("notes.txt", "w")',
          explain:
            'Opens a file and returns a FILE* pointer. If the file cannot be opened, it returns NULL—so you MUST check if (fp == NULL) before using fp.',
        },
        {
          code: 'fclose(fp);',
          explain:
            'Flushes buffered data to disk and releases the file handle. Forgetting fclose can lose data or leave files locked.',
        },
        {
          code: 'fprintf(fp, "Hello\\n")',
          explain:
            'Works just like printf, but writes formatted text into the file pointed to by fp instead of the screen.',
        },
        {
          code: 'fgets(line, sizeof(line), fp)',
          explain:
            'Reads one line (up to size-1 chars) from file into buffer line. Returns NULL when end-of-file (EOF) is reached—safe loop condition.',
        },
      ],
    },
    {
      type: 'breakdown',
      title: 'File Opening Modes — What Each Mode Does',
      items: [
        {
          code: '"r"',
          explain:
            'Read only. File MUST already exist, otherwise fopen returns NULL.',
        },
        {
          code: '"w"',
          explain:
            'Write only. Creates a new file if it does not exist; if it DOES exist, it WIPES all previous contents immediately.',
        },
        {
          code: '"a"',
          explain:
            'Append. Opens file for writing at the END without erasing existing contents.',
        },
        {
          code: '"r+"',
          explain: 'Read and write from the beginning (file must exist).',
        },
        {
          code: '"w+"',
          explain: 'Read and write, creating or truncating (wiping) file.',
        },
        {
          code: '"rb" / "wb"',
          explain:
            'Same as r/w but in binary mode (used with fread/fwrite for structs/raw bytes).',
        },
      ],
    },
    {
      type: 'steps',
      title: 'Dry Run: Writing 2 Lines then Reading Back',
      items: [
        'fopen("demo.txt", "w") creates demo.txt and returns valid FILE*.',
        'fprintf writes "Line1\\nLine2\\n" into the OS buffer.',
        'fclose flushes buffer and saves demo.txt to disk.',
        'Second fopen("demo.txt", "r") opens it for reading.',
        'First fgets reads "Line1\\n" (!= NULL) -> prints it.',
        'Second fgets reads "Line2\\n" (!= NULL) -> prints it.',
        'Third fgets hits EOF -> returns NULL -> loop ends.',
        'fclose closes the file.',
      ],
    },
    {
      type: 'warning',
      content:
        '3 file pitfalls: (1) Opening "w" on a file that already has important data immediately erases it. (2) Using while (!feof(fp)) often processes the last line twice—prefer while (fgets(...) != NULL) or fscanf(...) == expected. (3) Never forget to check if (fp == NULL).',
    },
    {
      type: 'tip',
      content:
        'To count characters or lines in a file, read with fgetc(fp) in a loop until EOF: int ch; while ((ch = fgetc(fp)) != EOF) { ... }',
    },
  ],

  challenges: [
    {
      type: 'code-challenge',
      prompt:
        'Read a word, write it to "out.txt" using fprintf, close, then reopen in "r" mode and print it. Input: CMastery -> Output: CMastery',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    char s[100];\n    scanf("%s", s);\n    FILE *fp = fopen("out.txt", "w");\n    if (!fp) return 1;\n    fprintf(fp, "%s", s);\n    fclose(fp);\n    // reopen, read and print\n    return 0;\n}',
      testCases: [{ input: 'CMastery', expectedOutput: 'CMastery' }],
      hint: 'After writing, close the file and reopen it for reading. Read the stored word, display it, and close the file again.',
    },
    {
      type: 'code-challenge',
      prompt:
        'Write "Hi\\n" into a file, then append "There\\n" using "a" mode, then print total lines. Output:\nHi\nThere\nLines=2',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    // write Hi, append There, read back count lines\n    return 0;\n}',
      testCases: [
        { input: '', expectedOutput: 'Hi\nThere\nLines=2' },
      ],
      hint: 'Writing mode starts a fresh file, while append mode adds to its end. After both writes, read the file line by line and count the lines.',
    },
    {
      type: 'code-challenge',
      prompt:
        'Count the number of characters in a file created with text "ABCDE". Output: Chars=5',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    FILE *fp = fopen("data.txt", "w");\n    fprintf(fp, "ABCDE");\n    fclose(fp);\n    // reopen "r", count using fgetc until EOF\n    return 0;\n}',
      testCases: [{ input: '', expectedOutput: 'Chars=5' }],
      hint: 'Read one character at a time and increase the count until the file reports that there is no more input.',
    },
    {
      type: 'code-challenge',
      prompt:
        'Save a struct { int id; float score; } to "rec.txt" and read it back, printing id and score. Input: 7 88.5 -> Output: 7 88.50',
      starterCode:
        '#include <stdio.h>\n\nstruct Rec { int id; float score; };\n\nint main() {\n    struct Rec r, out;\n    scanf("%d %f", &r.id, &r.score);\n    FILE *fp = fopen("rec.txt", "w");\n    fprintf(fp, "%d %.2f", r.id, r.score);\n    fclose(fp);\n    // read back from rec.txt and print\n    return 0;\n}',
      testCases: [{ input: '7 88.5', expectedOutput: '7 88.50' }],
      hint: 'Reopen the file, read each field back into the matching struct member, then print the score with two decimal places.',
    },
    {
      type: 'predict-output',
      code: '#include <stdio.h>\nint main() {\n    FILE *fp = fopen("t.txt", "w");\n    fprintf(fp, "OLD");\n    fclose(fp);\n    fp = fopen("t.txt", "w");\n    fprintf(fp, "NEW");\n    fclose(fp);\n    fp = fopen("t.txt", "r");\n    char b[20];\n    fscanf(fp, "%s", b);\n    printf("%s", b);\n    fclose(fp);\n    return 0;\n}',
      answer: 'NEW',
      explanation:
        'Mode "w" truncates (wipes) the existing file. Opening with "w" again erases "OLD" and replaces it with "NEW".',
    },
    {
      type: 'debug-code',
      prompt:
        'This program tries to open a missing file for reading and crashes because it ignores NULL. Fix it to print "File error" if fopen fails.',
      buggyCode:
        '#include <stdio.h>\nint main() {\n    FILE *fp = fopen("missing.txt", "r");\n    char b[50];\n    fscanf(fp, "%s", b);\n    printf("%s", b);\n    return 0;\n}',
      solution:
        '#include <stdio.h>\nint main() {\n    FILE *fp = fopen("missing.txt", "r");\n    if (fp == NULL) {\n        printf("File error");\n        return 1;\n    }\n    char b[50];\n    fscanf(fp, "%s", b);\n    printf("%s", b);\n    fclose(fp);\n    return 0;\n}',
      expectedOutput: 'File error',
      explanation:
        'Opening a non-existent file in "r" mode returns NULL. Dereferencing NULL FILE* causes a crash. Always check fp == NULL.',
    },
  ],
};