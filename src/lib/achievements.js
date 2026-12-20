export const ACHIEVEMENTS = [
  {
    id: 'first_lesson',
    title: 'First Compile',
    desc: 'Complete your very first C lesson',
    icon: '🚀',
    xp: 25,
  },
  {
    id: 'xp_100',
    title: '100 XP Club',
    desc: 'Earn 100 total XP',
    icon: '⚡',
    xp: 20,
  },
  {
    id: 'xp_500',
    title: '500 XP Pro',
    desc: 'Earn 500 total XP',
    icon: '🔥',
    xp: 50,
  },
  {
    id: 'xp_1000',
    title: '1000 XP Legend',
    desc: 'Earn 1000 total XP',
    icon: '💎',
    xp: 100,
  },
  {
    id: 'streak_3',
    title: '3-Day Streak',
    desc: 'Code 3 days in a row',
    icon: '📅',
    xp: 30,
  },
  {
    id: 'streak_7',
    title: 'Week Warrior',
    desc: 'Maintain a 7-day streak',
    icon: '🏆',
    xp: 75,
  },
  {
    id: 'module_master',
    title: 'Module Master',
    desc: 'Complete 100% of any module',
    icon: '🎓',
    xp: 100,
  },
  {
    id: 'course_master',
    title: 'CMastery Legend',
    desc: 'Master all 10 C modules (Full Curriculum)',
    icon: '👑',
    xp: 250,
  },
]

export function checkNewAchievements(state, modules = []) {
  const unlockedNow = []
  const has = (id) => state.achievements.includes(id)

  if (state.completedLessons.length >= 1 && !has('first_lesson')) {
    unlockedNow.push('first_lesson')
  }
  if (state.xp >= 100 && !has('xp_100')) {
    unlockedNow.push('xp_100')
  }
  if (state.xp >= 500 && !has('xp_500')) {
    unlockedNow.push('xp_500')
  }
  if (state.xp >= 1000 && !has('xp_1000')) {
    unlockedNow.push('xp_1000')
  }
  if (state.streak >= 3 && !has('streak_3')) {
    unlockedNow.push('streak_3')
  }
  if (state.streak >= 7 && !has('streak_7')) {
    unlockedNow.push('streak_7')
  }

  const hasMasteredModule = modules.some(
    (m) =>
      m.lessons.length > 0 &&
      m.lessons.every((l) => state.completedLessons.includes(l.id))
  )
  if (hasMasteredModule && !has('module_master')) {
    unlockedNow.push('module_master')
  }

  const allModulesMastered =
    modules.length > 0 &&
    modules.every(
      (m) =>
        m.lessons.length > 0 &&
        m.lessons.every((l) => state.completedLessons.includes(l.id))
    )
  if (allModulesMastered && !has('course_master')) {
    unlockedNow.push('course_master')
  }

  return unlockedNow
    .map((id) => ACHIEVEMENTS.find((a) => a.id === id))
    .filter(Boolean)
}