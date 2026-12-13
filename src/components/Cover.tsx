import type { Invite } from '../invites'
import coverImg from '../assets/cover.jpg'

export default function Cover({ invite, opened, onOpen }: { invite: Invite; opened: boolean; onOpen: () => void }) {
  return (
    <div className={`cover${opened ? ' open' : ''}`} aria-hidden={opened}>
      <svg className="cover-cross" width="22" height="40" viewBox="0 0 22 40" fill="none" aria-hidden="true">
        <path d="M11 1v38M2 12h18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      <p className="cover-label">{invite.label}</p>
      <div className="cover-photo">
        <div className="zoom">
          <img src={coverImg} alt="Maria and Milan" />
        </div>
      </div>
      <h1 className="cover-names">Maria &amp; Milan</h1>
      <div className="cover-rule" />
      <p className="cover-date">{invite.coverDate}</p>
      <button className="pill cover-btn" onClick={onOpen} tabIndex={opened ? -1 : 0}>
        Open Invitation
      </button>
    </div>
  )
}
