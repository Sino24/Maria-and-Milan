import type { Invite } from '../invites'

export default function Verse({ invite }: { invite: Invite }) {
  return (
    <section className="section verse dark">
      <div className="wrap" data-reveal>
        <blockquote>{invite.verse.text}</blockquote>
        <cite>{invite.verse.ref}</cite>
      </div>
    </section>
  )
}
