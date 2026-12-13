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
          {SCHEDULE.map((s, i) => (
            <li key={s.what}>
              <span className="t-time">{s.time}</span>
              <span className="t-dot" aria-hidden="true">{i + 1}</span>
              <span className="t-what">{s.what}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
