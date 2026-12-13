import { CAL, PARTY, calendarUrl, dirUrl } from '../invites'

const DAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']
const OFFSET = (new Date(2027, 0, 1).getDay() + 6) % 7 // Monday-first
const MARK = 30

export default function Party() {
  const cells: (number | null)[] = [...Array(OFFSET).fill(null), ...Array.from({ length: 31 }, (_, i) => i + 1)]
  return (
    <section className="section paper party" id="party">
      <div className="wrap" data-reveal>
        <p className="eyebrow">Celebrate with us</p>
        <h2 className="sec-title">
          Engagement <em>party</em>
        </h2>
        <div className="sec-rule" />
        <p className="lead-in party-lead">The engagement party will take place at</p>
        <p className="party-time">{PARTY.time} <span>·</span> Saturday</p>

        <div className="cal" role="img" aria-label="January 2027 calendar, 30th highlighted">
          <p className="cal-title">January 2027</p>
          <div className="cal-grid cal-head">
            {DAYS.map((d) => <span key={d}>{d}</span>)}
          </div>
          <div className="cal-grid">
            {cells.map((n, i) => (
              <span key={i} className={n === MARK ? 'mark' : undefined}>{n ?? ''}</span>
            ))}
          </div>
        </div>
        <a className="link-gold" href={calendarUrl(CAL.ceremony)} target="_blank" rel="noopener noreferrer">Add to calendar</a>

        <div className="party-venue">
          <p className="party-venue-name">{PARTY.venue}</p>
          <p className="party-venue-addr">{PARTY.address}</p>
          <a className="pill" href={dirUrl(PARTY.mapQuery)} target="_blank" rel="noopener noreferrer">View Directions</a>
        </div>
      </div>
    </section>
  )
}
