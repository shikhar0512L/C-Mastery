export const pointersBasics = {
  id: 'pointers-basics',
  title: 'Pointers, Pointer Arithmetic, Stack vs Heap & Dynamic Memory (malloc/free)',
  duration: '38 min',
  xp: 160,

  theory: [
    {
      type: 'text',
      content:
        'Every variable lives at a numbered location in RAM called its memory address. A pointer is a variable whose value IS a memory address of another variable.',
    },
    {
      type: 'code',
      title: 'pointer_basics.c',
      language: 'c',
      content:
        '#include <stdio.h>\n\nint main() {\n    int x = 10;\n    int *p = &x;\n    printf("x = %d\\n", x);\n    printf("address of x = %p\\n", (void*)p);\n    *p = 25;\n    printf("x after *p = 25 -> %d\\n", x);\n    return 0;\n}',
    },
    {
      type: 'breakdown',
      title: 'Pointer Symbols Breakdown',
      items: [
        { code: '&x', explain: 'Address-of operator: gets memory address of x.' },
        { code: 'int *p = &x;', explain: 'p is a pointer to int, storing address of x.' },
        { code: '*p', explain: 'Dereference: accesses/modifies value at that address.' },
        { code: 'NULL', explain: 'Pointer meaning "points to nothing" (address 0).' },
      ],
    },
    {
      type: 'widget',
      widgetType: 'pointer',
    },
    {
      type: 'text',
      content:
        'Pointer arithmetic: p + 1 moves forward by sizeof(type) bytes. *(p + i) is identical to arr[i].',
    },
    {
      type: 'text',
      content:
        'Stack holds local variables (auto-freed). Heap is allocated manually using malloc()/calloc() and must be freed with free().',
    },
    {
      type: 'code',
      title: 'dynamic_memory.c',
      language: 'c',
      content:
        '#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int n = 4;\n    int *arr = (int*)malloc(n * sizeof(int));\n    if (arr == NULL) return 1;\n    for (int i = 0; i < n; i++) arr[i] = (i + 1) * 10;\n    for (int i = 0; i < n; i++) printf("%d ", arr[i]);\n    free(arr);\n    arr = NULL;\n    return 0;\n}',
    },
    {
      type: 'breakdown',
      title: 'Dynamic Memory Functions',
      items: [
        { code: 'malloc(n * sizeof(int))', explain: 'Allocates uninitialized heap bytes. Check NULL.' },
        { code: 'calloc(n, sizeof(int))', explain: 'Allocates and zero-initializes.' },
        { code: 'realloc(ptr, newSize)', explain: 'Resizes block.' },
        { code: 'free(arr); arr = NULL;', explain: 'Releases memory; NULL prevents dangling pointer.' },
      ],
    },
    {
      type: 'widget',
      widgetType: 'memory',
    },
    {
      type: 'warning',
      content:
        'Pointer bugs: NULL dereference (SIGSEGV), memory leaks (missing free), dangling pointer (use after free).',
    },
    {
      type: 'tip',
      content:
        'Always multiply by sizeof(type) in malloc: malloc(n * sizeof(int)).',
    },
  ],

  challenges: [
    {
      type: 'code-challenge',
      prompt:
        'Read an integer x, store its address in pointer p, and print Value=<x> Double=<2*x> using *p. Input: 7 -> Output: Value=7 Double=14',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int x;\n    scanf("%d", &x);\n    int *p = &x;\n    // TODO: print Value and Double using *p\n    return 0;\n}',
      testCases: [{ input: '7', expectedOutput: 'Value=7 Double=14' }],
      hint: 'printf("Value=%d Double=%d", *p, (*p) * 2);',
    },
    {
      type: 'code-challenge',
      prompt: 'Swap two integers using pointers. Input: 15 25 -> Output: 25 15',
      starterCode:
        '#include <stdio.h>\n\nvoid swap(int *a, int *b) {\n    // TODO: swap using temporary variable and *a, *b\n}\n\nint main() {\n    int x, y;\n    scanf("%d %d", &x, &y);\n    swap(&x, &y);\n    printf("%d %d", x, y);\n    return 0;\n}',
      testCases: [{ input: '15 25', expectedOutput: '25 15' }],
      hint: 'int t = *a; *a = *b; *b = t;',
    },
    {
      type: 'code-challenge',
      prompt:
        'Dynamically allocate N integers using malloc, read N numbers, print Sum, and free memory. Input: 4 10 20 30 40 -> Output: Sum=100',
      starterCode:
        '#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int n, sum = 0;\n    scanf("%d", &n);\n    int *arr = (int*)malloc(n * sizeof(int));\n    // TODO: read n values into arr, sum them, print Sum, free(arr)\n    return 0;\n}',
      testCases: [{ input: '4 10 20 30 40', expectedOutput: 'Sum=100' }],
      hint: 'Loop scanf("%d", &arr[i]); sum += arr[i]; then free(arr).',
    },
    {
      type: 'code-challenge',
      prompt:
        'Allocate memory with calloc for N integers and print the first value BEFORE assigning (should be 0). Input: 3 -> Output: First=0',
      starterCode:
        '#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int n;\n    scanf("%d", &n);\n    int *arr = (int*)calloc(n, sizeof(int));\n    // TODO: print First=%d and free(arr)\n    return 0;\n}',
      testCases: [{ input: '3', expectedOutput: 'First=0' }],
      hint: 'printf("First=%d", arr[0]); free(arr);',
    },
    {
      type: 'code-challenge',
      prompt:
        'Use pointer arithmetic on array arr = {5, 10, 15, 20} to print *(arr + 2) * 2. Output: 30',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int arr[4] = {5, 10, 15, 20};\n    int *p = arr;\n    // TODO: print *(p + 2) * 2\n    return 0;\n}',
      testCases: [{ input: '', expectedOutput: '30' }],
      hint: 'printf("%d", *(p + 2) * 2);',
    },
    {
      type: 'predict-output',
      code: '#include <stdio.h>\nint main() {\n    int a = 10;\n    int *p = &a;\n    *p = *p + 5;\n    printf("%d", a);\n    return 0;\n}',
      answer: '15',
      explanation: '*p modifies a directly: 10 + 5 = 15.',
    },
    {
      type: 'debug-code',
      prompt:
        'This program crashes with Segmentation Fault when storing 42. Fix the bug.',
      buggyCode:
        '#include <stdio.h>\n#include <stdlib.h>\nint main() {\n    int *p = NULL;\n    *p = 42;\n    printf("%d", *p);\n    return 0;\n}',
      solution:
        '#include <stdio.h>\n#include <stdlib.h>\nint main() {\n    int *p = (int*)malloc(sizeof(int));\n    if (p == NULL) return 1;\n    *p = 42;\n    printf("%d", *p);\n    free(p);\n    return 0;\n}',
      expectedOutput: '42',
      explanation: 'Cannot dereference NULL pointer. Allocate heap memory or point to valid variable.',
    },
  ],
};