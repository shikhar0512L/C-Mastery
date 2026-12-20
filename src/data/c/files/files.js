export const filesBasics = {
  id: 'files-basics',
  title: 'File Handling: fopen, fprintf, fscanf, fgets, fclose & Modes',
  duration: '30 min',
  xp: 140,

  theory: [
    {
      type: 'text',
      content:
        'Variables and arrays live in RAM, wiped on exit. File handling saves data permanently on disk using FILE* streams.',
    },
    {
      type: 'code',
      title: 'file_write_read.c',
      language: 'c',
      content:
        '#include <stdio.h>\n\nint main() {\n    FILE *fp = fopen("notes.txt", "w");\n    if (fp == NULL) {\n        printf("Error opening file");\n        return 1;\n    }\n    fprintf(fp, "Hello File\\n");\n    fclose(fp);\n\n    fp = fopen("notes.txt", "r");\n    char line[100];\n    while (fgets(line, sizeof(line), fp) != NULL) {\n        printf("%s", line);\n    }\n    fclose(fp);\n    return 0;\n}',
    },
    {
      type: 'breakdown',
      title: 'File Handling Breakdown',
      items: [
        { code: 'FILE *fp;', explain: 'Pointer representing open file stream.' },
        { code: 'fopen("notes.txt", "w")', explain: 'Opens file; returns NULL on failure. Always check!' },
        { code: 'fclose(fp);', explain: 'Flushes buffer and releases file handle.' },
        { code: 'fprintf(fp, ...)', explain: 'Writes formatted text into file.' },
        { code: 'fgets(line, size, fp)', explain: 'Reads one line; returns NULL at EOF.' },
      ],
    },
    {
      type: 'breakdown',
      title: 'File Opening Modes',
      items: [
        { code: '"r"', explain: 'Read only. File must exist.' },
        { code: '"w"', explain: 'Write. Creates or TRUNCATES (erases) existing file.' },
        { code: '"a"', explain: 'Append at end without erasing.' },
        { code: '"r+" / "w+"', explain: 'Read + write modes.' },
        { code: '"rb" / "wb"', explain: 'Binary modes for fread/fwrite.' },
      ],
    },
    {
      type: 'warning',
      content:
        'File pitfalls: "w" wipes existing file; ignoring NULL fp causes crash; while (!feof(fp)) may read last line twice.',
    },
    {
      type: 'tip',
      content: 'Count chars with: int ch; while ((ch = fgetc(fp)) != EOF) count++;',
    },
  ],

  challenges: [
    {
      type: 'code-challenge',
      prompt:
        'Read a word, write it to "out.txt" using fprintf, close, then reopen in "r" mode and print it. Input: CMastery -> Output: CMastery',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    char s[100];\n    scanf("%s", s);\n    // TODO: open "out.txt" in "w" mode, check NULL, write s, fclose\n    // TODO: reopen in "r" mode, read word into buffer, print, fclose\n    return 0;\n}',
      testCases: [{ input: 'CMastery', expectedOutput: 'CMastery' }],
      hint: 'Use fopen, fprintf, fclose, then fopen("r"), fscanf(fp, "%s", buf), printf("%s", buf), fclose.',
    },
    {
      type: 'code-challenge',
      prompt:
        'Write "Hi\\n" into a file, then append "There\\n" using "a" mode, then print total lines. Output:\nHi\nThere\nLines=2',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    // TODO: write Hi, append There, read back count lines\n    return 0;\n}',
      testCases: [{ input: '', expectedOutput: 'Hi\nThere\nLines=2' }],
      hint: 'Use "w" for Hi, close, then "a" for There, close, then "r" with fgets loop.',
    },
    {
      type: 'code-challenge',
      prompt: 'Count the number of characters in a file created with text "ABCDE". Output: Chars=5',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    FILE *fp = fopen("data.txt", "w");\n    fprintf(fp, "ABCDE");\n    fclose(fp);\n    // TODO: reopen "data.txt" in "r", count chars with fgetc until EOF, print Chars=<count>\n    return 0;\n}',
      testCases: [{ input: '', expectedOutput: 'Chars=5' }],
      hint: 'int ch, count = 0; while ((ch = fgetc(fp)) != EOF) count++;',
    },
    {
      type: 'code-challenge',
      prompt:
        'Save a struct { int id; float score; } to "rec.txt" and read it back, printing id and score. Input: 7 88.5 -> Output: 7 88.50',
      starterCode:
        '#include <stdio.h>\n\nstruct Rec { int id; float score; };\n\nint main() {\n    struct Rec r, out;\n    scanf("%d %f", &r.id, &r.score);\n    // TODO: write r to "rec.txt", close, reopen "r", fscanf into out, print out.id and out.score\n    return 0;\n}',
      testCases: [{ input: '7 88.5', expectedOutput: '7 88.50' }],
      hint: 'fprintf(fp, "%d %.2f", r.id, r.score); then fscanf(fp, "%d %f", &out.id, &out.score);',
    },
    {
      type: 'predict-output',
      code: '#include <stdio.h>\nint main() {\n    FILE *fp = fopen("t.txt", "w");\n    fprintf(fp, "OLD");\n    fclose(fp);\n    fp = fopen("t.txt", "w");\n    fprintf(fp, "NEW");\n    fclose(fp);\n    fp = fopen("t.txt", "r");\n    char b[20];\n    fscanf(fp, "%s", b);\n    printf("%s", b);\n    fclose(fp);\n    return 0;\n}',
      answer: 'NEW',
      explanation: 'Opening in "w" truncates old content "OLD", leaving only "NEW".',
    },
    {
      type: 'debug-code',
      prompt:
        'This program tries to open a missing file for reading and crashes. Fix it to print "File error" if fopen fails.',
      buggyCode:
        '#include <stdio.h>\nint main() {\n    FILE *fp = fopen("missing.txt", "r");\n    char b[50];\n    fscanf(fp, "%s", b);\n    printf("%s", b);\n    return 0;\n}',
      solution:
        '#include <stdio.h>\nint main() {\n    FILE *fp = fopen("missing.txt", "r");\n    if (fp == NULL) {\n        printf("File error");\n        return 1;\n    }\n    char b[50];\n    fscanf(fp, "%s", b);\n    printf("%s", b);\n    fclose(fp);\n    return 0;\n}',
      expectedOutput: 'File error',
      allowNonZeroExit: true,
      explanation: 'Always check fp == NULL before reading.',
    },
  ],
};