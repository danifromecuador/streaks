import { useEffect, useRef } from 'react'
import GoogleIcon from '@mui/icons-material/Google'
import { cn, classes } from '../../classes'

/**
 * Entry screen shown until the visitor picks how to use the app.
 * Not dismissable: the visitor must sign in or start the demo.
 * Google sign-in is a placeholder until auth is wired up.
 */
export const WelcomeModal = ({ open, onDemo }) => {
  const demoBtnRef = useRef(null)

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => demoBtnRef.current?.focus(), 0)
      return () => clearTimeout(t)
    }
  }, [open])

  return (
    <div className={cn(classes.modalOverlay, !open && 'hidden')}>
      <div
        className={cn(classes.modal, 'items-center text-center')}
        role="dialog"
        aria-modal="true"
        aria-labelledby="welcome-dialog-title"
        aria-describedby="welcome-dialog-desc"
      >
        <h2 id="welcome-dialog-title">Welcome to Streaks</h2>
        <p id="welcome-dialog-desc">
          Sign in to save your streaks and bookmarks, or try the demo with sample data.
        </p>
        <div className={cn(classes.modalActions, 'flex-col items-center')}>
          <button
            type="button"
            className={cn(classes.welcomeBtn, 'opacity-50 cursor-not-allowed')}
            disabled
            title="Coming soon"
          >
            <GoogleIcon fontSize="inherit" />
            Sign in with Google
          </button>
          <button type="button" ref={demoBtnRef} className={classes.welcomeBtn} onClick={onDemo}>
            Try the demo
          </button>
        </div>
      </div>
    </div>
  )
}
