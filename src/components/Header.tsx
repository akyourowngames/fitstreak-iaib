import { Icon } from './Icon'

interface HeaderProps {
  goal: number
  onGoalClick: () => void
}

export function Header({ goal, onGoalClick }: HeaderProps) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <a className="brand" href="#top" aria-label="FitStreak — back to top">
          <span className="brand-mark" aria-hidden="true">
            <Icon name="bolt" filled size={22} />
          </span>
          <span className="brand-text">
            <strong>FitStreak</strong>
            <span>a paper fitness journal</span>
          </span>
        </a>

        <nav className="topnav" aria-label="Sections">
          <a href="#dashboard">Dashboard</a>
          <a href="#logbook">Logbook</a>
          <a href="#extras">Extras</a>
        </nav>

        <div className="topbar-actions">
          <button type="button" className="goal-chip" onClick={onGoalClick}>
            <Icon name="target" size={16} />
            <span className="goal-chip-label">Goal</span>
            <b>{goal} min</b>
            <Icon name="pencil" size={13} />
          </button>
          <a className="btn btn-primary btn-sm topbar-cta" href="#log">
            <Icon name="plus" size={16} />
            <span className="cta-full">Log a move</span>
            <span className="cta-short">Log</span>
          </a>
        </div>
      </div>
    </header>
  )
}

export function Ticker() {
  const phrases = [
    '10 minutes counts',
    'movement is a habit',
    'stretch · walk · repeat',
    'stamp your day',
    'small moves add up',
    'energy follows action',
  ]
  const line = [...phrases, ...phrases]
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {line.map((phrase, index) => (
          <span className="ticker-item" key={`${phrase}-${index}`}>
            {phrase}
            <span className="ticker-star">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
