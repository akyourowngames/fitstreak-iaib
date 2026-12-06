import type { SmartAlert } from '../lib/alerts'
import { Icon } from './Icon'

interface AlertsPanelProps {
  alerts: SmartAlert[]
}

export function AlertsPanel({ alerts }: AlertsPanelProps) {
  return (
    <aside className="alerts-col" aria-labelledby="alerts-title">
      <div className="alerts-head">
        <div>
          <p className="micro">Smart alerts</p>
          <h2 id="alerts-title">Notes to self</h2>
        </div>
        <span className="alerts-tag">auto-written from your dates</span>
      </div>
      <div className="alerts-stack">
        {alerts.map((alert, index) => (
          <article className={`note tone-${alert.tone} tilt-${index % 3}`} key={alert.id}>
            <span className="note-tape" aria-hidden="true" />
            <div className="note-head">
              <span className="note-icon" aria-hidden="true">
                <Icon name={alert.icon} size={16} />
              </span>
              <h3>{alert.title}</h3>
            </div>
            <p>{alert.message}</p>
          </article>
        ))}
      </div>
    </aside>
  )
}
