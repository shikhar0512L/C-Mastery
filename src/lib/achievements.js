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
]

export function checkNewAchievements(state, modules = []) {
  const unlockedNow = []

  if (state.completedLessons.length >= 1 && !state.achievements.includes('first_lesson')) {
    unlockedNow.push('first_lesson')
  }
  if (state.xp >= 100 && !state.achievements.includes('xp_100')) {
    unlockedNow.push('xp_100')
  }
  if (state.xp >= 500 && !state.achievements.includes('xp_500')) {
    unlockedNow.push('xp_500')
  }
  if (state.streak >= 3 && !state.achievements.includes('streak_3')) {
    unlockedNow.push('streak_3')
  }
  if (state.streak >= 7 && !state.achievements.includes('streak_7')) {
    unlockedNow.push('streak_7')
  }

  const hasMasteredModule = modules.some(
    (m) =>
      m.lessons.length > 0 &&
      m.lessons.every((l) => state.completedLessons.includes(l.id))
  )
  if (hasMasteredModule && !state.achievements.includes('module_master')) {
    unlockedNow.push('module_master')
  }

  return unlockedNow.map((id) => ACHIEVEMENTS.find((a) => a.id === id)).filter(Boolean)
}