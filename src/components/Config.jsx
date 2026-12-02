import CloseIcon from '@mui/icons-material/Close'
import LogoutIcon from '@mui/icons-material/Logout'
import { cn, classes } from '../classes'

/** Slide-in settings panel. Controlled by parent via open and onClose. In demo mode it offers leaving the demo. */
export const Config = ({ open, onClose, mode, onExitDemo }) => (
  <>
    {open && <div className={classes.configBackdrop} aria-hidden onClick={onClose} />}
    <div className={cn(classes.configPanel, classes.configSlide(open))}>
      <div className={classes.configContent}>
        {mode === 'demo' && (
          <>
            <p>You are using the demo. Changes stay in this browser only.</p>
            <button type="button" className={classes.welcomeBtn} onClick={onExitDemo}>
              <LogoutIcon fontSize="inherit" />
              Exit demo
            </button>
          </>
        )}
      </div>
      <button type="button" className={classes.configCloseBtn} onClick={onClose} aria-label="Close">
        <CloseIcon />
      </button>
    </div>
  </>
)
