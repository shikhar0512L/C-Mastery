export const pointersBasics = {
  id: 'pointers-basics',
  title: 'Pointers, Pointer Arithmetic, Stack vs Heap & Dynamic Memory (malloc/free)',
  duration: '38 min',
  xp: 160,

  theory: [
    {
      type: 'text',
      content:
        'Every variable in your program lives at a numbered location in RAM called its memory address (e.g., 0x7ffe10). A pointer is simply a variable whose value IS a memory address of another variable. Pointers let functions modify caller data, traverse arrays fast, and allocate memory dynamically at runtime.',
    },
    {
      type: 'code',
      title: 'pointer_basics.c — Address & Dereference',
      language: 'c',
      content:
        '#include <stdio.h>\n\nint main() {\n    int x = 10;\n    int *p = &x;\n    printf("x = %d\\n", x);\n    printf("address of x = %p\\n", (void*)p);\n    *p = 25;\n    printf("x after *p = 25 -> %d\\n", x);\n    return 0;\n}',
    },
    {
      type: 'breakdown',
      title: 'Pointer Symbols — Word-by-Word Breakdown',
      items: [
        {
          code: '&x',
          explain:
            'Address-of operator. Reads the memory location where variable x lives. If x is a house, &x is its street address.',
        },
        {
          code: 'int *p = &x;',
          explain:
            'Declares p as a pointer to an int, and stores x’s address inside p. p now "points to" x.',
        },
        {
          code: '*p',
          explain:
            'Dereference operator. Means "the value stored at the address p points to". Reading *p reads x; writing *p = 25 modifies x itself.',
        },
        {
          code: 'NULL',
          explain:
            'A special pointer value meaning "points to nothing" (address 0). Always initialize unset pointers to NULL and check if (p != NULL) before dereferencing.',
        },
      ],
    },
    {
      type: 'widget',
      widgetType: 'pointer',
    },
    {
      type: 'text',
      content:
        'Pointer arithmetic: if int *p points to arr[0], then p + 1 moves forward by sizeof(int) = 4 bytes to arr[1]—NOT by 1 byte. That is why *(p + i) is identical to arr[i].',
    },
    {
      type: 'text',
      content:
        'C memory is split into Stack and Heap. Stack holds local variables and function call frames—small, fast, automatically freed when function exits. Heap is a large pool where memory is allocated manually at runtime using malloc()/calloc() and MUST be released manually with free().',
    },
    {
      type: 'code',
      title: 'dynamic_memory.c — malloc, calloc, free',
      language: 'c',
      content:
        '#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int n = 4;\n    int *arr = (int*)malloc(n * sizeof(int));\n    if (arr == NULL) return 1;\n\n    for (int i = 0; i < n; i++) arr[i] = (i + 1) * 10;\n    for (int i = 0; i < n; i++) printf("%d ", arr[i]);\n\n    free(arr);\n    arr = NULL;\n    return 0;\n}',
    },
    {
      type: 'breakdown',
      title: 'Dynamic Memory Functions Breakdown',
      items: [
        {
          code: 'malloc(n * sizeof(int))',
          explain:
            'Allocates n * 4 bytes on Heap. Memory is UNINITIALIZED (contains garbage). Returns void* pointing to the first byte, or NULL if out of memory. Cast to (int*).',
        },
        {
          code: 'calloc(n, sizeof(int))',
          explain:
            'Allocates n items and initializes every byte to 0. Safer for arrays of numbers.',
        },
        {
          code: 'realloc(ptr, newSize)',
          explain:
            'Resizes a previously allocated block, preserving existing contents and returning the new pointer.',
        },
        {
          code: 'free(arr); arr = NULL;',
          explain:
            'Returns heap memory back to the OS. Setting arr = NULL prevents accidental use-after-free (dangling pointer).',
        },
      ],
    },
    {
      type: 'widget',
      widgetType: 'memory',
    },
    {
      type: 'steps',
      title: 'Dry Run: Pointer Swap & Pointer Arithmetic',
      items: [
        'int arr[3] = {10, 20, 30}; int *p = arr; (p = &arr[0])',
        '*(p + 0) = arr[0] = 10',
        '*(p + 1) = arr[1] = 20 (address increased by 4 bytes)',
        '*(p + 2) = arr[2] = 30',
        'After free(p), setting p = NULL marks it as safe (not pointing to freed memory).',
      ],
    },
    {
      type: 'warning',
      content:
        '3 fatal pointer bugs: (1) Dereferencing NULL or uninitialized pointer -> Segmentation Fault. (2) Memory leak: calling malloc in a loop without free. (3) Dangling pointer: using pointer after free() or double-freeing it. Never return the address of a local stack variable from a function!',
    },
    {
      type: 'tip',
      content:
        'sizeof(int*) on 64-bit systems is 8 bytes, while sizeof(int) is 4 bytes. Always multiply by sizeof(type) inside malloc: malloc(n * sizeof(int)).',
    },
  ],

  challenges: [
    {
      type: 'code-challenge',
      prompt:
        'Read an integer x, store its address in a pointer p, and print Value=<x> Double=<2*x> using *p. Input: 7 -> Output: Value=7 Double=14',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int x;\n    scanf("%d", &x);\n    int *p = &x;\n    printf("Value=%d Double=%d", *p, (*p) * 2);\n    return 0;\n}',
      testCases: [{ input: '7', expectedOutput: 'Value=7 Double=14' }],
      hint: 'A pointer stores an address; use the dereference operation when you need the value at that address.',
    },
    {
      type: 'code-challenge',
      prompt:
        'Swap two integers using pointers. Input: 15 25 -> Output: 25 15',
      starterCode:
        '#include <stdio.h>\n\nvoid swap(int *a, int *b) {\n    int t = *a; *a = *b; *b = t;\n}\n\nint main() {\n    int x, y;\n    scanf("%d %d", &x, &y);\n    swap(&x, &y);\n    printf("%d %d", x, y);\n    return 0;\n}',
      testCases: [{ input: '15 25', expectedOutput: '25 15' }],
      hint: 'To let a function change the caller’s variables, give it their addresses and work through its pointer parameters.',
    },
    {
      type: 'code-challenge',
      prompt:
        'Dynamically allocate an array of N integers using malloc, read N numbers, print their sum, and free the memory. Input: 4 10 20 30 40 -> Output: Sum=100',
      starterCode:
        '#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int n, sum = 0;\n    scanf("%d", &n);\n    int *arr = (int*)malloc(n * sizeof(int));\n    // read, sum, print, free\n    return 0;\n}',
      testCases: [{ input: '4 10 20 30 40', expectedOutput: 'Sum=100' }],
      hint: 'After allocating space, fill each element and include it in a running total. Release the allocated memory when finished.',
    },
    {
      type: 'code-challenge',
      prompt:
        'Allocate memory with calloc for N integers and print the first value BEFORE assigning (should be 0). Input: 3 -> Output: First=0',
      starterCode:
        '#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int n;\n    scanf("%d", &n);\n    int *arr = (int*)calloc(n, sizeof(int));\n    // print first and free\n    return 0;\n}',
      testCases: [{ input: '3', expectedOutput: 'First=0' }],
      hint: 'Consider how the two allocation functions initialize newly reserved memory before anything is assigned to it.',
    },
    {
      type: 'code-challenge',
      prompt:
        'Use pointer arithmetic on array arr = {5, 10, 15, 20} to print *(arr + 2) * 2. Output: 30',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int arr[4] = {5, 10, 15, 20};\n    int *p = arr;\n    printf("%d", *(p + 2) * 2);\n    return 0;\n}',
      testCases: [{ input: '', expectedOutput: '30' }],
      hint: 'Pointer arithmetic advances by array elements, and array indexing starts at zero.',
    },
    {
      type: 'predict-output',
      code: '#include <stdio.h>\nint main() {\n    int a = 10;\n    int *p = &a;\n    *p = *p + 5;\n    printf("%d", a);\n    return 0;\n}',
      answer: '15',
      explanation:
        '*p accesses a directly. *p = 10 + 5 writes 15 into a, so printf prints 15.',
    },
    {
      type: 'debug-code',
      prompt:
        'This program is supposed to allocate an int and store 42, but it crashes with Segmentation Fault. Fix the bug.',
      buggyCode:
        '#include <stdio.h>\n#include <stdlib.h>\nint main() {\n    int *p = NULL;\n    *p = 42;\n    printf("%d", *p);\n    return 0;\n}',
      solution:
        '#include <stdio.h>\n#include <stdlib.h>\nint main() {\n    int *p = (int*)malloc(sizeof(int));\n    if (p == NULL) return 1;\n    *p = 42;\n    printf("%d", *p);\n    free(p);\n    return 0;\n}',
      expectedOutput: '42',
      explanation:
        'Dereferencing a NULL pointer causes segmentation fault. Allocate memory with malloc (or point to a valid variable like &x) before writing *p.',
    },
  ],
};