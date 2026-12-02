import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'

/**
 * How the visitor is using the app. Persisted to localStorage under 'session'.
 * - null: has not chosen yet (welcome screen is shown)
 * - 'demo': browsing with demo data, nothing is saved remotely
 * - 'user': signed in (Google auth, not implemented yet)
 */
export const useSessionStore = create(
  devtools(
    persist(
      set => ({
        mode: null,
        setMode: mode => set({ mode }),
      }),
      { name: 'session', partialize: state => ({ mode: state.mode }) }
    )
  )
)
