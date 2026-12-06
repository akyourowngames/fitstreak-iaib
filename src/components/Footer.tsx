import { Icon } from './Icon'

interface FooterProps {
  onLoadDemo: () => void
  onExport: () => void
  onReset: () => void
  hasEntries: boolean
}

export function Footer({ onLoadDemo, onExport, onReset, hasEntries }: FooterProps) {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="brand-mark small" aria-hidden="true">
            <Icon name="bolt" filled size={17} />
          </span>
          <div>
            <strong>FitStreak</strong>
            <p>Move a little, every day. Built for IAIB 2026.</p>
          </div>
        </div>

        <p className="footer-note">
          <Icon name="lock" size={13} />
          Everything lives in this browser via localStorage. No login, no server, no tracking.
        </p>

        <div className="footer-actions">
          <button type="button" className="footer-btn" onClick={onLoadDemo}>
            <Icon name="sparkle" size={14} />
            {hasEntries ? 'Add demo week' : 'Load demo week'}
          </button>
          <button type="button" className="footer-btn" onClick={onExport} disabled={!hasEntries}>
            <Icon name="download" size={14} /> Export backup
          </button>
          <button type="button" className="footer-btn danger" onClick={onReset} disabled={!hasEntries}>
            <Icon name="reset" size={14} /> Start over
          </button>
        </div>
      </div>
      <p className="footer-legal">
        Sample data is fictional. Built with React, TypeScript and Vite — the full tool list lives
        in the README.
      </p>
    </footer>
  )
}
