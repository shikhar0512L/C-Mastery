import { linuxCommands, helloWorld } from './c/basics';
import { ioExpressions } from './c/operators';
import { branchingBasics } from './c/branching';
import { loopingBasics } from './c/loops';
import { arraysBasics } from './c/arrays';
import { functionsBasics } from './c/functions';
import { stringsBasics } from './c/strings';
import { pointersBasics } from './c/pointers';
import { structsBasics } from './c/structs';
import { filesBasics } from './c/files';

export const modules = [
  {
    id: 'week-1',
    title: 'C Fundamentals & Linux',
    tag: 'MODULE 1',
    description:
      'What programming is, algorithms, flowcharts, essential Linux commands (pwd, ls, cd, mkdir, cp, mv, rm, rmdir, man, whereis), compilation with gcc, and your first Hello World line-by-line.',
    icon: 'Terminal',
    accent: 'cyan',
    lessons: [linuxCommands, helloWorld],
    xpReward: 100,
  },
  {
    id: 'week-2',
    title: 'I/O, Operators & Expressions',
    tag: 'MODULE 2',
    description:
      'printf/scanf, format specifiers, arithmetic & modulus, temperature conversion, circle/triangle area, swapping, time & distance conversions, digit extraction.',
    icon: 'Calculator',
    accent: 'blue',
    lessons: [ioExpressions],
    xpReward: 150,
  },
  {
    id: 'week-3',
    title: 'Branching & Control Flow',
    tag: 'MODULE 3',
    description:
      'if, if-else, else-if ladder, nested conditions, switch-case, leap year, odd/even, academic grading, vowel/consonant, weekday switch.',
    icon: 'GitBranch',
    accent: 'indigo',
    lessons: [branchingBasics],
    xpReward: 150,
  },
  {
    id: 'week-4',
    title: 'Looping & Pattern Printing',
    tag: 'MODULE 4-5',
    description:
      'for, while, do-while, dry runs, nested loops, break/continue, series, prime, Armstrong, palindrome, Fibonacci, strong numbers, GCD/LCM, and star patterns.',
    icon: 'Repeat',
    accent: 'emerald',
    lessons: [loopingBasics],
    xpReward: 200,
  },
  {
    id: 'week-6',
    title: 'Arrays (1D & 2D)',
    tag: 'MODULE 6-7',
    description:
      'Contiguous memory, 0-based indexing, address math, sum/avg/largest, linear search, duplicates, bubble sort, and 2D row-major matrix transpose.',
    icon: 'Grid3x3',
    accent: 'sky',
    lessons: [arraysBasics],
    xpReward: 200,
  },
  {
    id: 'week-9',
    title: 'Functions & Storage Classes',
    tag: 'MODULE 8',
    description:
      'Modular functions, prototypes, call by value vs pointers, recursion call stack, and auto, static, extern, register storage classes.',
    icon: 'Boxes',
    accent: 'violet',
    lessons: [functionsBasics],
    xpReward: 200,
  },
  {
    id: 'week-11',
    title: 'Character Arrays & Strings',
    tag: 'MODULE 9',
    description:
      'Null terminator \\0, ASCII, strlen vs sizeof, string.h (strcpy, strcat, strcmp), manual reverse, palindrome, vowel count, and case conversion.',
    icon: 'Type',
    accent: 'pink',
    lessons: [stringsBasics],
    xpReward: 150,
  },
  {
    id: 'week-12',
    title: 'Pointers & Dynamic Memory',
    tag: 'MODULE 10',
    description:
      'Memory addresses, & and *, dereferencing, pointer arithmetic, call by reference, Stack vs Heap, malloc/calloc/realloc/free, and preventing leaks.',
    icon: 'Cpu',
    accent: 'rose',
    lessons: [pointersBasics],
    xpReward: 250,
  },
  {
    id: 'week-14',
    title: 'Structures & Unions',
    tag: 'MODULE 11',
    description:
      'struct blueprints, dot vs arrow access, typedef, array of structs, memory padding alignment, and union shared memory overlays.',
    icon: 'Layers',
    accent: 'amber',
    lessons: [structsBasics],
    xpReward: 200,
  },
  {
    id: 'week-16',
    title: 'File Handling in C',
    tag: 'MODULE 12',
    description:
      'FILE* streams, fopen modes (r, w, a, r+, w+, rb, wb), NULL checks, fprintf, fgets, fscanf, fgetc EOF loops, and fclose safety.',
    icon: 'FolderOpen',
    accent: 'teal',
    lessons: [filesBasics],
    xpReward: 250,
  },
];

export const totalLessonsCount = Math.max(
  1,
  modules.reduce((sum, m) => sum + m.lessons.length, 0)
);

export function getLessonStatus(module, lessonId, completedLessons = []) {
  const index = module.lessons.findIndex((l) => l.id === lessonId);
  if (index === -1) return 'locked';

  const lesson = module.lessons[index];
  if (completedLessons.includes(lesson.id)) return 'completed';
  if (index === 0) return 'unlocked';

  const prev = module.lessons[index - 1];
  return completedLessons.includes(prev.id) ? 'unlocked' : 'locked';
}

export function getNextLesson(moduleId, currentLessonId) {
  const mod = modules.find((m) => m.id === moduleId);
  if (!mod) return null;
  const idx = mod.lessons.findIndex((l) => l.id === currentLessonId);
  if (idx === -1 || idx >= mod.lessons.length - 1) return null;
  return { moduleId: mod.id, lesson: mod.lessons[idx + 1] };
}