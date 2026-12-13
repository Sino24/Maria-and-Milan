import { useCallback, useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { photos } from '../photos'

const TILT = [-1.8, 1.4, -1.1, 1.9, -1.5]

export default function Gallery() {
  const [lb, setLb] = useState<number | null>(null)
  const [active, setActive] = useState(0)
  const track = useRef<HTMLDivElement>(null)
  const total = photos.length

  const step = useCallback((dir: number) => setLb((i) => (i === null ? i : (i + dir + total) % total)), [total])

  useEffect(() => {
    if (lb === null) return
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLb(null)
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', key)
    document.body.classList.add('locked')
    return () => {
      window.removeEventListener('keydown', key)
      document.body.classList.remove('locked')
    }
  }, [lb, step])

  const onScroll = () => {
    const el = track.current
    if (!el) return
    const slides = Array.from(el.children) as HTMLElement[]
    const mid = el.scrollLeft + el.clientWidth / 2
    let best = 0
    let dist = Infinity
    slides.forEach((s, i) => {
      const d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - mid)
      if (d < dist) { dist = d; best = i }
    })
    setActive(best)
  }

  const go = (i: number) => {
    const el = track.current
    const s = el?.children[Math.max(0, Math.min(total - 1, i))] as HTMLElement | undefined
    if (el && s) el.scrollTo({ left: s.offsetLeft - (el.clientWidth - s.offsetWidth) / 2, behavior: 'smooth' })
  }

  return (
    <section className="section dark crimson gallery" id="photos">
      <div className="wrap" data-reveal>
        <p className="eyebrow">Pages from our story</p>
        <h2 className="sec-title">Our <em>moments</em></h2>
        <div className="sec-rule" />
        <p className="sec-sub">Swipe through · tap a photo to open it</p>
      </div>

      <div className="notebook" data-reveal>
        <div className="nb-spiral" aria-hidden="true" />
        <p className="nb-head">Maria <span>&amp;</span> Milan <small>· 30.01.2027</small></p>

        <div className="nb-track" ref={track} onScroll={onScroll} tabIndex={0} aria-label="Photo carousel">
          {photos.map((src, i) => (
            <button
              key={src}
              className={`paste v${i % 3}${i === active ? ' on' : ''}`}
              style={{ '--r': `${TILT[i % TILT.length]}deg` } as CSSProperties}
              onClick={() => setLb(i)}
              aria-label={`Open photo ${i + 1} of ${total}`}
            >
              <img src={src} alt={`Maria and Milan, photo ${i + 1}`} loading={i < 2 ? 'eager' : 'lazy'} draggable={false} />
            </button>
          ))}
        </div>

        <div className="nb-ui">
          <button onClick={() => go(active - 1)} disabled={active === 0} aria-label="Previous photo">‹</button>
          <div className="nb-dots" role="tablist" aria-label="Choose photo">
            {photos.map((_, i) => (
              <button key={i} className={i === active ? 'on' : ''} onClick={() => go(i)} aria-label={`Photo ${i + 1}`} aria-selected={i === active} role="tab" />
            ))}
          </div>
          <button onClick={() => go(active + 1)} disabled={active === total - 1} aria-label="Next photo">›</button>
        </div>
        <p className="nb-end">{active + 1} / {total}</p>
      </div>

      {lb !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setLb(null)}>
          <button className="lb-close" onClick={() => setLb(null)} aria-label="Close">×</button>
          <button className="lb-nav prev" onClick={(e) => { e.stopPropagation(); step(-1) }} aria-label="Previous">‹</button>
          <img key={lb} src={photos[lb]} alt="" onClick={(e) => e.stopPropagation()} />
          <button className="lb-nav next" onClick={(e) => { e.stopPropagation(); step(1) }} aria-label="Next">›</button>
        </div>
      )}
    </section>
  )
}
