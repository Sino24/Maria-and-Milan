import { useState } from 'react'
import { CHURCH, PARTY, dirUrl, embedUrl, mapUrl } from '../invites'

const PLACES = [
  { key: 'church', step: 'I', tag: CHURCH.tag, time: CHURCH.time, name: CHURCH.name, addr: CHURCH.place, q: CHURCH.mapQuery },
  { key: 'party', step: 'II', tag: PARTY.tag, time: PARTY.time, name: PARTY.venue, addr: PARTY.address, q: PARTY.mapQuery },
]

export default function Venue() {
  // the map iframe is only created after the guest taps "View map"
  const [open, setOpen] = useState<Record<string, boolean>>({})
  return (
    <section className="section dark venue" id="venue">
      <div className="wrap wide" data-reveal>
        <p className="eyebrow">Where to find us</p>
        <div className="sec-rule" />

        <div className="vgrid">
          {PLACES.map((p) => (
            <article className="vcard" key={p.key}>
              <p className="vcard-step">{p.step}</p>
              <h2 className="vcard-tag">{p.tag}</h2>
              <p className="vcard-time">{p.time}</p>
              <h3 className="vcard-name">{p.name}</h3>
              <p className="vcard-addr">{p.addr}</p>

              <div className={`mapwrap${open[p.key] ? ' open' : ''}`} aria-hidden={!open[p.key]}>
                <div>
                  {open[p.key] && (
                    <div className="map">
                      <iframe title={`Map of ${p.name}`} src={embedUrl(p.q)} referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
                    </div>
                  )}
                </div>
              </div>

              <div className="actions">
                <button className="pill ghost-light solid" onClick={() => setOpen((o) => ({ ...o, [p.key]: !o[p.key] }))} aria-expanded={!!open[p.key]}>
                  {open[p.key] ? 'Hide map' : 'View map'}
                </button>
                <a className="pill ghost-light" href={dirUrl(p.q)} target="_blank" rel="noopener noreferrer">Directions</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
