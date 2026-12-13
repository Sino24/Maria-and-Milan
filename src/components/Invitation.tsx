import type { Invite } from '../invites'
import { CHURCH, FAMILIES, dirUrl } from '../invites'

export default function Invitation({ invite }: { invite: Invite }) {
  const { date } = invite
  return (
    <section className="section dark invitation" id="invitation">
      <div className="wrap wide" data-reveal>
        <p className="eyebrow">Two families, one bond</p>
        <h2 className="sec-title">
          With the blessings <em>of our families</em>
        </h2>
        <div className="sec-rule" />

        <div className="families">
          {FAMILIES.map((f, i) => (
            <div key={f.role} className="family-wrap">
              <article className="family">
                <p className="family-role">{f.role}</p>
                <p className="family-pre">{f.prefix}</p>
                {f.names.map((n) => (
                  <p key={n} className="family-name">{n}</p>
                ))}
                <div className="family-line" />
                <p className="family-addr">{f.address}</p>
              </article>
              {i === 0 && (
                <div className="rings" aria-hidden="true">
                  <span />
                  <svg viewBox="0 0 40 24" width="34" height="20" fill="none" stroke="currentColor" strokeWidth="1.4">
                    <circle cx="14" cy="12" r="8" />
                    <circle cx="26" cy="12" r="8" />
                  </svg>
                  <span />
                </div>
              )}
            </div>
          ))}
        </div>

        <p className="announce">We joyfully announce the engagement of our children</p>

        <p className="couple-name">Maria George</p>
        <p className="couple-role">Bride</p>
        <p className="amp">&amp;</p>
        <p className="couple-name">Milan Tomy</p>
        <p className="couple-role">Groom</p>

        <div className="church">
          <p className="church-name">{CHURCH.name}</p>
          <p className="church-place">{CHURCH.place}</p>
          <p className="church-when">At {CHURCH.time} <span>·</span> Saturday</p>
          <div className="bigdate">
            <b>{date.day}</b>
            <span>
              <i>January</i>
              <i>{date.year}</i>
            </span>
          </div>
          <a className="pill ghost-light" href={dirUrl(CHURCH.mapQuery)} target="_blank" rel="noopener noreferrer">View Directions</a>
        </div>
      </div>
    </section>
  )
}
