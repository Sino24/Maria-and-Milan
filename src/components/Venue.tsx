import { CHURCH, PARTY, dirUrl } from '../invites'

const PLACES = [
  { key: 'church', tag: `${CHURCH.tag} · ${CHURCH.time}`, name: CHURCH.name, addr: CHURCH.place, q: CHURCH.mapQuery },
  { key: 'party', tag: `${PARTY.tag} · ${PARTY.time}`, name: PARTY.venue, addr: PARTY.address, q: PARTY.mapQuery },
]

export default function Venue() {
  return (
    <section className="section dark venue" id="venue">
      <div className="wrap wide" data-reveal>
        <p className="eyebrow">Where to find us</p>

        <div className="vgrid">
          {PLACES.map((p) => (
            <article className="vcard" key={p.key}>
              <p className="vcard-tag">{p.tag}</p>
              <h3 className="vcard-name">{p.name}</h3>
              <p className="vcard-addr">{p.addr}</p>
              <div className="actions">
                <a className="pill ghost-light solid" href={dirUrl(p.q)} target="_blank" rel="noopener noreferrer">
                  View Directions
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
