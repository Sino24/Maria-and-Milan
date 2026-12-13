import type { Invite } from '../invites'
import coverImg from '../assets/cover.jpg'

export default function Cover({ invite, opened, onOpen }: { invite: Invite; opened: boolean; onOpen: () => void }) {
  const { date } = invite
  return (
    <div className={`cover${opened ? ' open' : ''}`} aria-hidden={opened}>
            <p className="cover-label">The {invite.label}</p>

      <div className="cover-photo">
        <div className="zoom">
          <img src={coverImg} alt="Maria and Milan" />
        </div>
      </div>

      <h1 className="cover-names">
        <span>Maria</span>
        <i>&amp;</i>
        <span>Milan</span>
      </h1>
      <p className="cover-date">
        <b>{date.day}</b><em /><b>{date.month}</b><em /><b>{date.year}</b>
      </p>
      <p className="cover-day">Saturday · {date.time} {date.ampm}</p>
      <button className="cover-btn" onClick={onOpen} tabIndex={opened ? -1 : 0}>
        Open Invitation
      </button>
    </div>
  )
}
