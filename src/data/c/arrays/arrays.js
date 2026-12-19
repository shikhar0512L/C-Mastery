export const arraysBasics = {
  id: 'arrays-1d-2d',
  title: 'Arrays (1D & 2D): Contiguous Memory, Loops & Searching',
  duration: '32 min',
  xp: 140,

  theory: [
    {
      type: 'text',
      content:
        'Suppose you need to store marks of 100 students. Creating 100 separate variables (m1, m2, ..., m100) is impossible to manage. An array is a single variable that holds multiple values of the SAME type in contiguous (side-by-side) memory boxes.',
    },
    {
      type: 'code',
      title: 'array_basics.c — Declare, Read & Print',
      language: 'c',
      content:
        '#include <stdio.h>\n\nint main() {\n    int arr[5] = {10, 20, 30, 40, 50};\n    for (int i = 0; i < 5; i++) {\n        printf("%d ", arr[i]);\n    }\n    return 0;\n}',
    },
    {
      type: 'breakdown',
      title: 'Array Syntax — Word-by-Word Breakdown',
      items: [
        {
          code: 'int arr[5];',
          explain:
            'Creates 5 consecutive integer boxes in memory. In C, valid indices are 0 to 4 (NOT 1 to 5). Index is the offset from the start.',
        },
        {
          code: 'arr[0]',
          explain:
            'First element. Address of arr[0] is the base address. arr[1] sits sizeof(int) bytes (usually 4 bytes) after arr[0].',
        },
        {
          code: 'scanf("%d", &arr[i]);',
          explain:
            'Reads an integer into the i-th box. Inside a loop, i changes from 0 to n-1 so you can fill all boxes without writing scanf n times.',
        },
        {
          code: 'arr[i] == *(arr + i)',
          explain:
            'Under the hood, array indexing is pointer arithmetic: base address + i elements. That is why C does NOT check array bounds automatically—accessing arr[5] on a size-5 array is undefined behavior (garbage/crash).',
        },
      ],
    },
    {
      type: 'widget',
      widgetType: 'array-index',
    },
    {
      type: 'text',
      content:
        'A 2D array is like a table or grid with rows and columns: int matrix[3][4] has 3 rows and 4 columns. It is stored in row-major order: row 0 completely left-to-right, then row 1, then row 2.',
    },
    {
      type: 'code',
      title: 'matrix_2d.c — Reading a 2x3 Matrix',
      language: 'c',
      content:
        'int m[2][3];\nfor (int r = 0; r < 2; r++) {\n    for (int c = 0; c < 3; c++) {\n        scanf("%d", &m[r][c]);\n    }\n}',
    },
    {
      type: 'breakdown',
      title: '2D Array Address & Nested Loops Breakdown',
      items: [
        {
          code: 'int m[2][3];',
          explain:
            '2 rows × 3 columns = 6 integers stored contiguously in memory (2 * 3 * 4 = 24 bytes).',
        },
        {
          code: 'm[r][c]',
          explain:
            'Physical linear offset = r * 3 + c. For example, m[1][2] is at linear offset 1*3 + 2 = 5 (the 6th integer).',
        },
        {
          code: 'Nested for loops',
          explain:
            'Outer loop controls rows (r), inner loop controls columns (c). You cannot traverse a 2D array with a single loop because each row has multiple columns.',
        },
      ],
    },
    {
      type: 'steps',
      title: 'Dry Run: Find Sum & Largest in arr = {45, 35, 38, 31, 49}',
      items: [
        'Start: sum = 0, largest = arr[0] = 45.',
        'i = 0: sum = 0 + 45 = 45; arr[0] > 45 false.',
        'i = 1: sum = 45 + 35 = 80; 35 > 45 false.',
        'i = 2: sum = 80 + 38 = 118; 38 > 45 false.',
        'i = 3: sum = 118 + 31 = 149; 31 > 45 false.',
        'i = 4: sum = 149 + 49 = 198; 49 > 45 TRUE -> largest = 49.',
        'Loop ends. Average = 198 / 5 = 39.6.',
      ],
    },
    {
      type: 'warning',
      content:
        'Never access index < 0 or index >= size. C does not stop you—it silently overwrites neighboring memory or crashes (segmentation fault). When searching in an array, initialize found = 0 (false) and track the index.',
    },
    {
      type: 'tip',
      content:
        'Bubble Sort: repeatedly compare adjacent elements (arr[j] vs arr[j+1]) and swap if out of order. After n-1 passes, the array is sorted.',
    },
  ],

  challenges: [
    {
      type: 'code-challenge',
      prompt:
        'Read N integers into an array and print their sum. Input: 5 followed by 45 35 38 31 49 -> Output: Sum of the numbers stored in array: 198',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int n, arr[100], sum = 0;\n    scanf("%d", &n);\n    for (int i = 0; i < n; i++) {\n        scanf("%d", &arr[i]);\n    }\n    // compute sum and print\n    return 0;\n}',
      testCases: [
        { input: '5 45 35 38 31 49', expectedOutput: 'Sum of the numbers stored in array: 198' },
      ],
      hint: 'Loop i = 0..n-1 and add arr[i] to sum.',
    },
    {
      type: 'code-challenge',
      prompt:
        'Find the largest element in an array. Input: 5 45 35 38 31 49 -> Output: Largest element stored in an array: 49',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int n, arr[100];\n    scanf("%d", &n);\n    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);\n    // find and print largest\n    return 0;\n}',
      testCases: [
        { input: '5 45 35 38 31 49', expectedOutput: 'Largest element stored in an array: 49' },
      ],
      hint: 'Assume arr[0] is largest, update when arr[i] > largest.',
    },
    {
      type: 'code-challenge',
      prompt:
        'Linear Search: find target in array of N elements. Input: 5 11 22 33 44 55 44 -> Output: Number found at the location = 4 (1-based) | If not found: Number not found',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int n, arr[100], key, found = 0;\n    scanf("%d", &n);\n    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);\n    scanf("%d", &key);\n    // search\n    return 0;\n}',
      testCases: [
        { input: '5 11 22 33 44 55 44', expectedOutput: 'Number found at the location = 4' },
        { input: '5 11 22 33 44 55 77', expectedOutput: 'Number not found' },
      ],
      hint: 'Check arr[i] == key; print i + 1 when found.',
    },
    {
      type: 'code-challenge',
      prompt:
        'Sort an array in ascending order (Bubble Sort). Input: 5 7 6 4 5 2 -> Output: 2 4 5 6 7',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int n, arr[100];\n    scanf("%d", &n);\n    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);\n    // bubble sort ascending\n    return 0;\n}',
      testCases: [
        { input: '5 7 6 4 5 2', expectedOutput: '2 4 5 6 7' },
      ],
      hint: 'Nested loops: i from 0..n-2, j from 0..n-i-2; swap if arr[j] > arr[j+1].',
    },
    {
      type: 'code-challenge',
      prompt:
        'Count total number of duplicate elements in an array. Input: 5 1 1 2 3 3 -> Output: Total number of duplicate elements found in the array: 2',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int n, arr[100], dup = 0;\n    scanf("%d", &n);\n    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);\n    // count duplicates\n    return 0;\n}',
      testCases: [
        { input: '5 1 1 2 3 3', expectedOutput: 'Total number of duplicate elements found in the array: 2' },
      ],
      hint: 'For each i, check if arr[i] appeared earlier or count distinct values with frequency > 1.',
    },
    {
      type: 'code-challenge',
      prompt:
        '2D Matrix Transpose: Read rows R and cols C, then R*C elements. Print transpose. Input: 2 3 1 2 3 4 5 6 -> Output: 1 4 / 2 5 / 3 6 (each row on new line)',
      starterCode:
        '#include <stdio.h>\n\nint main() {\n    int r, c, m[20][20];\n    scanf("%d %d", &r, &c);\n    // read matrix and print transpose\n    return 0;\n}',
      testCases: [
        { input: '2 3 1 2 3 4 5 6', expectedOutput: '1 4\n2 5\n3 6' },
      ],
      hint: 'Print m[col][row] with outer loop col < c and inner loop row < r.',
    },
    {
      type: 'predict-output',
      code: '#include <stdio.h>\nint main() {\n    int a[4] = {2, 4, 6, 8};\n    printf("%d", a[1] + a[3]);\n    return 0;\n}',
      answer: '12',
      explanation:
        'a[1] is 4 (second element) and a[3] is 8 (fourth element). 4 + 8 = 12.',
    },
    {
      type: 'debug-code',
      prompt:
        'This loop is supposed to print all 4 elements {10,20,30,40}, but it crashes or prints garbage at the end. Fix the bug.',
      buggyCode:
        '#include <stdio.h>\nint main() {\n    int arr[4] = {10, 20, 30, 40};\n    for (int i = 1; i <= 4; i++) {\n        printf("%d ", arr[i]);\n    }\n    return 0;\n}',
      solution:
        '#include <stdio.h>\nint main() {\n    int arr[4] = {10, 20, 30, 40};\n    for (int i = 0; i < 4; i++) {\n        printf("%d ", arr[i]);\n    }\n    return 0;\n}',
      expectedOutput: '10 20 30 40',
      explanation:
        'Array indices start at 0 and end at size-1 (3), not 1 to 4. i <= 4 reads arr[4] which is out of bounds.',
    },
  ],
};