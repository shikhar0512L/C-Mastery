import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { db } from '../lib/firebase'

const todayStr = () => new Date().toISOString().split('T')[0]

export const useProgressStore = create(
  persist(
    (set, get) => ({
      // Core progress
      xp: 0,
      streak: 1,
      streakFreezes: 2,
      completedLessons: [],
      completedChallenges: {}, // { "lessonId:challengeIndex": true }
      lastActiveDate: null,
      lastActiveModuleId: null,

      // Daily challenge
      lastDailyChallengeDate: null,
      dailyChallengesCompleted: 0,

      // User extras
      bookmarks: [],
      notes: {}, // { [lessonId]: "note text" }
      achievements: [], // achievement IDs

      // Sync metadata
      loading: false,
      initializedForUser: null,

      // Load from Firestore when user signs in
      loadProgress: async (userId) => {
        if (!userId || get().initializedForUser === userId) return
        set({ loading: true })
        try {
          const ref = doc(db, 'users', userId)
          const snap = await getDoc(ref)
          if (snap.exists()) {
            const data = snap.data()
            set({
              xp: data.xp ?? 0,
              streak: data.streak ?? 1,
              streakFreezes: data.streakFreezes ?? 2,
              completedLessons: data.completedLessons ?? [],
              completedChallenges: data.completedChallenges ?? {},
              lastActiveDate: data.lastActiveDate ?? todayStr(),
              lastActiveModuleId: data.lastActiveModuleId ?? null,
              lastDailyChallengeDate: data.lastDailyChallengeDate ?? null,
              dailyChallengesCompleted: data.dailyChallengesCompleted ?? 0,
              bookmarks: data.bookmarks ?? [],
              notes: data.notes ?? {},
              achievements: data.achievements ?? [],
              initializedForUser: userId,
            })
          } else {
            const initial = {
              xp: 0,
              streak: 1,
              streakFreezes: 2,
              completedLessons: [],
              completedChallenges: {},
              lastActiveDate: todayStr(),
              lastActiveModuleId: null,
              lastDailyChallengeDate: null,
              dailyChallengesCompleted: 0,
              bookmarks: [],
              notes: {},
              achievements: [],
            }
            await setDoc(ref, initial)
            set({ ...initial, initializedForUser: userId })
          }
        } catch (err) {
          console.error('loadProgress error:', err)
        } finally {
          set({ loading: false })
        }
      },

      // Sync helper to Firestore
      _syncToFirestore: async (userId, patch) => {
        if (!userId) return
        try {
          const ref = doc(db, 'users', userId)
          await setDoc(ref, patch, { merge: true })
        } catch (err) {
          console.error('Firestore sync error:', err)
        }
      },

      // Complete individual challenge
      completeChallenge: async (userId, lessonId, challengeKey, xpReward = 10) => {
        const state = get()
        const fullKey = `${lessonId}:${challengeKey}`
        if (state.completedChallenges[fullKey]) return

        const today = todayStr()
        const updates = {
          completedChallenges: {
            ...state.completedChallenges,
            [fullKey]: true,
          },
        }
        set(updates)
        await get()._syncToFirestore(userId, updates)
      },

      // Complete a full lesson + streak calculation with freezes
      completeLesson: async (userId, lessonId, xpReward = 50, moduleId = null) => {
        const state = get()
        if (state.completedLessons.includes(lessonId)) return

        const today = todayStr()
        let newStreak = state.streak || 1
        let freezes = state.streakFreezes ?? 2

        if (state.lastActiveDate && state.lastActiveDate !== today) {
          const last = new Date(state.lastActiveDate)
          const now = new Date(today)
          const diffDays = Math.round((now - last) / (1000 * 60 * 60 * 24))

          if (diffDays === 1) {
            newStreak += 1
            // Replenish 1 freeze every 7 days
            if (newStreak % 7 === 0 && freezes < 2) freezes += 1
          } else if (diffDays === 2 && freezes > 0) {
            freezes -= 1
            newStreak += 1
          } else if (diffDays > 1) {
            newStreak = 1
          }
        }

        const updates = {
          xp: state.xp + xpReward,
          streak: newStreak,
          streakFreezes: freezes,
          completedLessons: [...state.completedLessons, lessonId],
          lastActiveDate: today,
          ...(moduleId ? { lastActiveModuleId: moduleId } : {}),
        }

        set(updates)
        await get()._syncToFirestore(userId, updates)
      },

      addXp: async (userId, amount) => {
        const newXp = get().xp + amount
        set({ xp: newXp })
        await get()._syncToFirestore(userId, { xp: newXp })
      },

      toggleBookmark: async (userId, lessonId) => {
        const current = get().bookmarks || []
        const exists = current.includes(lessonId)
        const next = exists
          ? current.filter((id) => id !== lessonId)
          : [...current, lessonId]
        set({ bookmarks: next })
        await get()._syncToFirestore(userId, { bookmarks: next })
      },

      saveNote: async (userId, lessonId, text) => {
        const next = { ...(get().notes || {}), [lessonId]: text }
        set({ notes: next })
        await get()._syncToFirestore(userId, { notes: next })
      },

      unlockAchievement: async (userId, achievementId) => {
        const current = get().achievements || []
        if (current.includes(achievementId)) return
        const next = [...current, achievementId]
        set({ achievements: next })
        await get()._syncToFirestore(userId, { achievements: next })
      },
    }),
    {
      name: 'cmastery-progress',
      version: 1,
      partialize: (state) => ({
        xp: state.xp,
        streak: state.streak,
        streakFreezes: state.streakFreezes,
        completedLessons: state.completedLessons,
        completedChallenges: state.completedChallenges,
        lastActiveDate: state.lastActiveDate,
        lastActiveModuleId: state.lastActiveModuleId,
        lastDailyChallengeDate: state.lastDailyChallengeDate,
        dailyChallengesCompleted: state.dailyChallengesCompleted,
        bookmarks: state.bookmarks,
        notes: state.notes,
        achievements: state.achievements,
      }),
    }
  )
)