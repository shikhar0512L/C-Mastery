import { useEffect } from 'react'
import { useUser } from '@clerk/react'
import { useProgressStore } from '../store/useProgressStore'

export function useProgressSync() {
  const { user, isSignedIn, isLoaded } = useUser()
  const loadProgress = useProgressStore((s) => s.loadProgress)

  useEffect(() => {
    if (isLoaded && isSignedIn && user?.id) {
      loadProgress(user.id)
    }
  }, [isLoaded, isSignedIn, user?.id, loadProgress])
}