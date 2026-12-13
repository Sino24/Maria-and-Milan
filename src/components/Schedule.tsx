import { SCHEDULE } from '../invites'

export default function Schedule() {
  return (
    <section className="section paper schedule" id="schedule">
      <div className="wrap" data-reveal>
        <p className="eyebrow">The day</p>
        <h2 className="sec-title">
          Engagement <em>day schedule</em>
        </h2>
        <div className="sec-rule" />
        <ol className="timeline">
          {SCHEDULE.map((s) => (
            <li key={s.time}>
              <span className="t-time">{s.time}</span>
              <span className="t-dot" aria-hidden="true" />
              <span className="t-what">{s.what}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
