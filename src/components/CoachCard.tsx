import type { CoachTip } from '../lib/coach'
import { Icon } from './Icon'

interface CoachCardProps {
  tips: CoachTip[]
}

export function CoachCard({ tips }: CoachCardProps) {
  return (
    <section className="card coach-card" aria-labelledby="coach-title">
      <div className="card-pad">
        <div className="card-head">
          <div>
            <p className="micro">Bonus · pocket coach</p>
            <h2 id="coach-title" className="hand-title">
              Coach’s note
            </h2>
          </div>
          <span className="coach-badge" aria-hidden="true">
            <Icon name="sparkle" size={18} />
          </span>
        </div>
        <div className="coach-tips">
          {tips.map((tip, index) => (
            <div className="coach-tip" key={tip.title}>
              <span className="coach-num" aria-hidden="true">
                {index + 1}
              </span>
              <div>
                <h3>{tip.title}</h3>
                <p>{tip.body}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="coach-foot">
          <Icon name="lock" size={12} /> Rule-based and offline — it reads only your saved entries,
          never the internet.
        </p>
      </div>
    </section>
  )
}
