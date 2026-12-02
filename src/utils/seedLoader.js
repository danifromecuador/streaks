import { useStreakStore } from '../store/streaks'
import { useBookmarkStore } from '../store/bookmarks'
import { useSessionStore } from '../store/session'
import { buildLinkItem } from './linkItemForm'
import demoStreaks from '../../seeds/streaks.seed.json'
import demoBookmarks from '../../seeds/shortcuts.seed.json'

/** Demo loads fewer items than the section limits (10 streaks, 40 bookmarks) so the + button stays visible for visitors to add their own. */
const DEMO_STREAKS_COUNT = 7
const DEMO_BOOKMARKS_COUNT = 29

/** Removes every streak and bookmark from the stores. */
export function clearAll() {
  const { streaks, deleteStreak } = useStreakStore.getState()
  const { bookmarks, deleteBookmark } = useBookmarkStore.getState()
  streaks.forEach((s) => deleteStreak(s.id))
  bookmarks.forEach((b) => deleteBookmark(b.id))
}

/** Clears all existing streaks and bookmarks, then loads seed data (name, url). Full item is built via buildLinkItem. */
export function applySeed(data) {
  if (!data || (!data.streaks?.length && !data.bookmarks?.length)) return

  clearAll()

  const { addStreak } = useStreakStore.getState()
  const { addBookmark } = useBookmarkStore.getState()
  data.streaks?.forEach((item) => addStreak(buildLinkItem(item)))
  data.bookmarks?.forEach((item) => addBookmark(buildLinkItem(item)))
}

/** Loads the bundled demo data and switches the session to demo mode. */
export function startDemo() {
  applySeed({
    streaks: demoStreaks.slice(0, DEMO_STREAKS_COUNT),
    bookmarks: demoBookmarks.slice(0, DEMO_BOOKMARKS_COUNT),
  })
  useSessionStore.getState().setMode('demo')
}

/** Removes the demo data and returns to the welcome screen. */
export function exitDemo() {
  clearAll()
  useSessionStore.getState().setMode(null)
}
