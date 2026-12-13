import { useEffect, useState } from 'react'

export default function Nav() {
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 60)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <nav className={`nav${solid ? ' solid' : ''}`}>
      <a className="nav-logo" href="#top">M &amp; M</a>
      <ul>
        <li><a href="#invitation">Ceremony</a></li>
        <li><a href="#party">Party</a></li>
        <li><a href="#venue">Venues</a></li>
        <li><a href="#photos">Photos</a></li>
      </ul>
    </nav>
  )
}
