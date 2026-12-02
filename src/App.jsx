import { useState } from 'react'
import { Config } from './components/Config'
import { StreakSection } from './components/StreakSection'
import { BookmarkSection } from './components/BookmarkSection'
import { WelcomeModal } from './components/modals/WelcomeModal'
import { classes } from './classes'
import { useSessionStore } from './store/session'
import { startDemo, exitDemo } from './utils/seedLoader'

/** Root layout: streaks section, bookmarks section, config panel, and the welcome screen until a session mode is chosen. */
export const App = () => {
  const [configOpen, setConfigOpen] = useState(false)
  const mode = useSessionStore((s) => s.mode)

  const handleExitDemo = () => {
    exitDemo()
    setConfigOpen(false)
  }

  return (
    <div className={classes.app}>
      <div className={classes.appMain}>
        <StreakSection />
        <BookmarkSection
          configOpen={configOpen}
          onConfigClick={() => setConfigOpen(true)}
        />
      </div>
      <Config
        open={configOpen}
        onClose={() => setConfigOpen(false)}
        mode={mode}
        onExitDemo={handleExitDemo}
      />
      <WelcomeModal open={mode === null} onDemo={startDemo} />
    </div>
  )
}
