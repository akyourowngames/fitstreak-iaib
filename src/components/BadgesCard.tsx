import type { Badge } from '../lib/badges'
import { Icon } from './Icon'

interface BadgesCardProps {
  badges: Badge[]
}

export function BadgesCard({ badges }: BadgesCardProps) {
  const earned = badges.filter((badge) => badge.earned).length
  return (
    <section className="card badges-card" aria-labelledby="badges-title">
      <div className="card-pad">
        <div className="card-head">
          <div>
            <p className="micro">Bonus · milestone stickers</p>
            <h2 id="badges-title">Little trophies</h2>
          </div>
          <span className="count-chip">
            {earned}/{badges.length} earned
          </span>
        </div>
        <div className="badge-grid">
          {badges.map((badge) => (
            <div className={`badge ${badge.earned ? 'earned' : 'locked'}`} key={badge.id}>
              <span
                className="badge-sticker"
                style={{ '--tint': badge.tint } as React.CSSProperties}
                aria-hidden="true"
              >
                <Icon name={badge.icon} size={26} />
                {badge.earned ? (
                  <span className="badge-shine" />
                ) : (
                  <span className="badge-lock">
                    <Icon name="lock" size={10} />
                  </span>
                )}
              </span>
              <span className="badge-name">{badge.name}</span>
              <span className="badge-desc">{badge.description}</span>
              {badge.earned ? (
                <span className="badge-earned">unlocked</span>
              ) : badge.progress ? (
                <span className="badge-progress" aria-label={`Progress ${badge.progress.current} of ${badge.progress.target}`}>
                  <span className="badge-progress-track">
                    <span
                      className="badge-progress-fill"
                      style={{ width: `${Math.min(100, (badge.progress.current / badge.progress.target) * 100)}%` }}
                    />
                  </span>
                  <span className="badge-progress-text">
                    {badge.progress.current}/{badge.progress.target}
                  </span>
                </span>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
