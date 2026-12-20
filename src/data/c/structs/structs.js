export const structsBasics = {
  id: 'structs-basics',
  title: 'Structures, Padding, typedef, Pointers to Structs & Unions',
  duration: '30 min',
  xp: 140,

  theory: [
    {
      type: 'text',
      content:
        'An array groups multiple items of the SAME type (all ints, all floats). But a real-world entity like a Student has mixed data: roll number (int), name (char[]), and percentage (float). A struct packs different types together into a single custom data type.',
    },
    {
      type: 'code',
      title: 'struct_basics.c — Define, Create & Access',
      language: 'c',
      content:
        '#include <stdio.h>\n\nstruct Student {\n    int roll;\n    char name[30];\n    float marks;\n}; // <-- semicolon is mandatory!\n\nint main() {\n    struct Student s1 = {101, "Aarav", 91.5};\n    printf("%d %s %.1f", s1.roll, s1.name, s1.marks);\n    return 0;\n}',
    },
    {
      type: 'breakdown',
      title: 'Struct Syntax — Word-by-Word Breakdown',
      items: [
        {
          code: 'struct Student { ... };',
          explain:
            'Creates a blueprint (data type). It does NOT allocate memory yet. Semicolon after closing } is required.',
        },
        {
          code: 'struct Student s1;',
          explain:
            'Allocates a real variable s1 in memory containing all members (roll, name, marks).',
        },
        {
          code: 's1.roll',
          explain:
            'Dot operator (.) accesses a member of a struct variable.',
        },
        {
          code: 'p->roll',
          explain:
            'Arrow operator (->) accesses a member through a POINTER to a struct. p->roll is shorthand for (*p).roll.',
        },
        {
          code: 'typedef struct { ... } Student;',
          explain:
            'Gives a short alias so you can write Student s1; instead of struct Student s1;.',
        },
      ],
    },
    {
      type: 'text',
      content:
        'Memory Padding: the CPU reads memory most efficiently when each member starts at an address aligned to its own size (e.g., int at multiples of 4). So the compiler inserts invisible empty "padding" bytes between members. That is why sizeof(struct) is often larger than the sum of member sizes.',
    },
    {
      type: 'widget',
      widgetType: 'structs',
    },
    {
      type: 'text',
      content:
        'A union looks like a struct, but ALL members share the exact same memory starting at offset 0. Its size equals the largest member. Only one member is valid at a time—writing to one overwrites the others. Used to save memory when only one of several fields is needed at once.',
    },
    {
      type: 'code',
      title: 'union_demo.c',
      language: 'c',
      content:
        'union Data {\n    int i;\n    float f;\n    char c;\n}; // sizeof = 4 bytes (largest member: int/float)',
    },
    {
      type: 'steps',
      title: 'Dry Run: Array of 2 Students — Finding Topper',
      items: [
        'struct Student s[2] = {{1, "A", 85.0}, {2, "B", 92.5}};',
        'Assume topper = s[0] (85.0).',
        'Compare s[1].marks > topper.marks: 92.5 > 85.0 TRUE -> topper = s[1].',
        'Print topper.name and topper.marks -> B, 92.5.',
      ],
    },
    {
      type: 'warning',
      content:
        '3 struct traps: (1) Forgetting semicolon after struct definition }. (2) Comparing two structs with == is invalid in C (compare members individually). (3) In scanf, primitive members need & (scanf("%d", &s1.roll)), but char array members do not (scanf("%s", s1.name)).',
    },
    {
      type: 'tip',
      content:
        'Order struct members from largest to smallest to minimize padding and reduce memory usage.',
    },
  ],

  challenges: [
    {
      type: 'code-challenge',
      prompt:
        'Define a struct Book { int id; float price; }, read id and price, and print Book <id> costs <price>. Input: 101 450.5 -> Output: Book 101 costs 450.50',
      starterCode:
        '#include <stdio.h>\n\nstruct Book {\n    int id;\n    float price;\n};\n\nint main() {\n    struct Book b;\n    scanf("%d %f", &b.id, &b.price);\n    printf("Book %d costs %.2f", b.id, b.price);\n    return 0;\n}',
      testCases: [{ input: '101 450.5', expectedOutput: 'Book 101 costs 450.50' }],
      hint: 'Read the values into the corresponding struct fields, then format the price with two decimal places.',
    },
    {
      type: 'code-challenge',
      prompt:
        'Read 2 students (roll name marks) and print the topper’s name. Input: 1 Aarav 85 2 Meera 92.5 -> Output: Topper: Meera',
      starterCode:
        '#include <stdio.h>\n\nstruct Student {\n    int roll;\n    char name[30];\n    float marks;\n};\n\nint main() {\n    struct Student s[2];\n    for (int i = 0; i < 2; i++) {\n        scanf("%d %s %f", &s[i].roll, s[i].name, &s[i].marks);\n    }\n    // find topper\n    return 0;\n}',
      testCases: [{ input: '1 Aarav 85 2 Meera 92.5', expectedOutput: 'Topper: Meera' }],
      hint: 'Compare the students’ marks and use the name belonging to the higher score.',
    },
    {
      type: 'code-challenge',
      prompt:
        'Use a pointer to struct (-> operator). Read a Point {int x, int y} and print Sum=<x+y>. Input: 4 9 -> Output: Sum=13',
      starterCode:
        '#include <stdio.h>\n\nstruct Point {\n    int x, y;\n};\n\nint main() {\n    struct Point pt;\n    struct Point *p = &pt;\n    scanf("%d %d", &p->x, &p->y);\n    printf("Sum=%d", p->x + p->y);\n    return 0;\n}',
      testCases: [{ input: '4 9', expectedOutput: 'Sum=13' }],
      hint: 'When accessing a struct through a pointer, C provides a member-access operator specifically for that case.',
    },
    {
      type: 'code-challenge',
      prompt:
        'Define typedef struct { int real; int imag; } Complex; Read two complex numbers and print their sum as a+bi. Input: 2 3 4 5 -> Output: 6+8i',
      starterCode:
        '#include <stdio.h>\n\ntypedef struct {\n    int real;\n    int imag;\n} Complex;\n\nint main() {\n    Complex a, b, c;\n    scanf("%d %d", &a.real, &a.imag);\n    scanf("%d %d", &b.real, &b.imag);\n    c.real = a.real + b.real;\n    c.imag = a.imag + b.imag;\n    printf("%d+%di", c.real, c.imag);\n    return 0;\n}',
      testCases: [{ input: '2 3 4 5', expectedOutput: '6+8i' }],
      hint: 'Treat a complex number as two components: combine the real components together and the imaginary components together.',
    },
    {
      type: 'predict-output',
      code: '#include <stdio.h>\nunion U {\n    int i;\n    char c;\n};\nint main() {\n    union U u;\n    u.i = 65;\n    printf("%c", u.c);\n    return 0;\n}',
      answer: 'A',
      explanation:
        'Union members share memory at offset 0. On little-endian systems, byte 0 of 65 is 65, whose char representation is ASCII A.',
    },
    {
      type: 'debug-code',
      prompt:
        'This struct program fails to compile because a semicolon is missing after the struct definition. Fix the bug.',
      buggyCode:
        '#include <stdio.h>\nstruct Item {\n    int code;\n}\nint main() {\n    struct Item it = {5};\n    printf("%d", it.code);\n    return 0;\n}',
      solution:
        '#include <stdio.h>\nstruct Item {\n    int code;\n};\nint main() {\n    struct Item it = {5};\n    printf("%d", it.code);\n    return 0;\n}',
      expectedOutput: '5',
      explanation:
        'A struct definition is a declaration statement and must end with a semicolon after the closing brace.',
    },
  ],
};