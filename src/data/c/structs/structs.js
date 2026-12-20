export const structsBasics = {
  id: 'structs-basics',
  title: 'Structures, Padding, typedef, Pointers to Structs & Unions',
  duration: '30 min',
  xp: 140,

  theory: [
    {
      type: 'text',
      content:
        'An array holds same-type items. A struct packs different types (int, char[], float) into one custom type.',
    },
    {
      type: 'code',
      title: 'struct_basics.c',
      language: 'c',
      content:
        '#include <stdio.h>\n\nstruct Student {\n    int roll;\n    char name[30];\n    float marks;\n};\n\nint main() {\n    struct Student s1 = {101, "Aarav", 91.5};\n    printf("%d %s %.1f", s1.roll, s1.name, s1.marks);\n    return 0;\n}',
    },
    {
      type: 'breakdown',
      title: 'Struct Syntax Breakdown',
      items: [
        { code: 'struct Student { ... };', explain: 'Blueprint; must end with semicolon.' },
        { code: 'struct Student s1;', explain: 'Creates struct variable in memory.' },
        { code: 's1.roll', explain: 'Dot operator accesses member.' },
        { code: 'p->roll', explain: 'Arrow operator accesses through pointer (*p).roll.' },
        { code: 'typedef struct { ... } Student;', explain: 'Creates alias to omit "struct" keyword.' },
      ],
    },
    {
      type: 'text',
      content:
        'Memory Padding: compiler inserts invisible padding bytes so members align to CPU boundaries (int at 4-byte multiples). Reordering largest-to-smallest reduces size.',
    },
    {
      type: 'widget',
      widgetType: 'structs',
    },
    {
      type: 'text',
      content:
        'Union: all members share offset 0. Size = largest member. Only one member is valid at a time.',
    },
    {
      type: 'code',
      title: 'union_demo.c',
      language: 'c',
      content: 'union Data {\n    int i;\n    float f;\n    char c;\n}; // sizeof = 4',
    },
    {
      type: 'warning',
      content:
        'Struct traps: missing semicolon after };, comparing structs with ==, forgetting & for primitive members in scanf.',
    },
    {
      type: 'tip',
      content: 'Order struct members largest to smallest to minimize padding.',
    },
  ],

  challenges: [
    {
      type: 'code-challenge',
      prompt:
        'Define struct Book { int id; float price; }, read id and price, and print Book <id> costs <price>. Input: 101 450.5 -> Output: Book 101 costs 450.50',
      starterCode:
        '#include <stdio.h>\n\nstruct Book {\n    int id;\n    float price;\n};\n\nint main() {\n    struct Book b;\n    // TODO: read b.id and b.price, then print "Book %d costs %.2f"\n    return 0;\n}',
      testCases: [{ input: '101 450.5', expectedOutput: 'Book 101 costs 450.50' }],
      hint: 'scanf("%d %f", &b.id, &b.price); printf("Book %d costs %.2f", b.id, b.price);',
    },
    {
      type: 'code-challenge',
      prompt:
        'Read 2 students (roll name marks) and print the topper’s name. Input: 1 Aarav 85 2 Meera 92.5 -> Output: Topper: Meera',
      starterCode:
        '#include <stdio.h>\n\nstruct Student {\n    int roll;\n    char name[30];\n    float marks;\n};\n\nint main() {\n    struct Student s[2];\n    for (int i = 0; i < 2; i++) {\n        scanf("%d %s %f", &s[i].roll, s[i].name, &s[i].marks);\n    }\n    // TODO: find topper and print "Topper: %s"\n    return 0;\n}',
      testCases: [{ input: '1 Aarav 85 2 Meera 92.5', expectedOutput: 'Topper: Meera' }],
      hint: 'Compare s[1].marks > s[0].marks.',
    },
    {
      type: 'code-challenge',
      prompt:
        'Use a pointer to struct (-> operator). Read a Point {int x, int y} and print Sum=<x+y>. Input: 4 9 -> Output: Sum=13',
      starterCode:
        '#include <stdio.h>\n\nstruct Point {\n    int x, y;\n};\n\nint main() {\n    struct Point pt;\n    struct Point *p = &pt;\n    // TODO: read p->x and p->y using scanf, then print Sum\n    return 0;\n}',
      testCases: [{ input: '4 9', expectedOutput: 'Sum=13' }],
      hint: 'scanf("%d %d", &p->x, &p->y); printf("Sum=%d", p->x + p->y);',
    },
    {
      type: 'code-challenge',
      prompt:
        'Define typedef struct { int real; int imag; } Complex; Read two complex numbers and print their sum as a+bi. Input: 2 3 4 5 -> Output: 6+8i',
      starterCode:
        '#include <stdio.h>\n\ntypedef struct {\n    int real;\n    int imag;\n} Complex;\n\nint main() {\n    Complex a, b, c;\n    scanf("%d %d", &a.real, &a.imag);\n    scanf("%d %d", &b.real, &b.imag);\n    // TODO: calculate c.real and c.imag, then print\n    return 0;\n}',
      testCases: [{ input: '2 3 4 5', expectedOutput: '6+8i' }],
      hint: 'c.real = a.real + b.real; c.imag = a.imag + b.imag; printf("%d+%di", c.real, c.imag);',
    },
    {
      type: 'predict-output',
      code: '#include <stdio.h>\nunion U {\n    int i;\n    char c;\n};\nint main() {\n    union U u;\n    u.i = 65;\n    printf("%c", u.c);\n    return 0;\n}',
      answer: 'A',
      explanation: 'Union overlays memory; byte 0 of 65 is ASCII A.',
    },
    {
      type: 'debug-code',
      prompt: 'This struct program fails to compile due to a missing semicolon. Fix the bug.',
      buggyCode: '#include <stdio.h>\nstruct Item {\n    int code;\n}\nint main() {\n    struct Item it = {5};\n    printf("%d", it.code);\n    return 0;\n}',
      solution: '#include <stdio.h>\nstruct Item {\n    int code;\n};\nint main() {\n    struct Item it = {5};\n    printf("%d", it.code);\n    return 0;\n}',
      expectedOutput: '5',
      explanation: 'Struct definition must end with ;.',
    },
  ],
};