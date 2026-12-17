import React, { useEffect, useRef, useState } from 'react'

/* ---------------- content ---------------- */
const objects = [
  { id: 'given', make: 'The cobalt lens is cut in Görece and travels to Jaipur, where it is set in kundan into the inner curve of the horn: no claws, only pure gold foil pressed around the glass until it holds. The horn is cast in 22K gold and burnished by hand with agate, so it keeps the softness of gold that has been worn for years.', cap: ['As others see it', 'The side that rests against the skin'], img: ['media/given-front.webp', 'media/given-back.webp'], n: 'The Given', kind: 'Pendant on silk cord', from: 'After the Italian cornicello', mat: '22K yellow gold, hallmarked, cut cobalt glass, black silk cord', ed: 'Only twenty-five are made each year, engraved with the year and numbered, and the year is never made again', lead: 'A horn of burnished gold. Its cobalt lens sits on the side that rests against the skin, seen only by the one who wears it.', rule: 'The Given cannot be bought by the person who wears it. It is requested by the giver, whose name enters the house ledger.', size: 'Pendant 38 mm · cord 60 cm, adjustable', care: 'Wipe the gold with the cloth provided. Keep the cord away from perfume and water. The house re-knots the cord without charge for life.' },
  { id: 'seen', make: 'Each frame is cut and polished from a single block of black acetate. Its inner face is lined by hand with 18K gold, and one cobalt bead from Görece is set into the temple, where it rests beside the wearer’s eye and nowhere else.', cap: ['As the room sees them', 'The gold, turned toward the wearer'], img: ['media/seen-front.webp', 'media/seen-back.webp'], n: 'The Seen', kind: 'Spectacles', from: 'After the Turkish nazar boncuğu', mat: 'Black acetate, inner face inlaid with 18K yellow gold, hand-cut cobalt glass bead', ed: 'One hundred are made each year, engraved with the year and numbered, and the year is never made again', lead: 'To the room, a pair of black frames. The gold lines only the side that faces the wearer, where a single cobalt bead is set into the temple.', size: 'Fitted to the client at the salon', care: 'Clean the lenses with the cloth provided. The salon adjusts the fit at any time.' },
  { id: 'sealed', make: 'The arch is raised by hand from 22K gold sheet and stepped like the jharokha windows of Jaipur. At the salon, the giver writes their words on handmade paper. The paper is folded once and sealed inside in the giver’s presence. The back is engraved with the serial, and the arch is never opened again.', cap: ['The arch, as others see it', 'The back, numbered for the ledger'], img: ['media/sealed-front.webp', 'media/sealed-back.webp'], n: 'The Sealed', kind: 'Pendant', from: 'After the Tibetan gau and the South Asian ta’wiz', mat: '22K yellow gold, hallmarked, sealed by hand', ed: 'One hundred are made each year, engraved with the year and numbered, and the year is never made again', lead: 'A small gold arch, shaped like a jharokha window that never opens. Inside, the giver’s words, sealed by the house. No one reads them, not even the one who wears it.', size: 'Pendant 32 × 20 mm · chain 55 cm', care: 'Polish with the cloth provided. The seal is inspected each year at the salon and is never opened.' },
  { id: 'counted', make: 'The signet face is a single piece of banded agate, polished until its bands read as shadow. Inside the band, a dzi agate is inlaid against the skin. Its stripes are counted at the bench and the number is written into the ledger beside the giver’s name.', cap: ['As the room sees it', 'The dzi eye, inside the band'], img: ['media/counted-front.webp', 'media/counted-back.webp'], n: 'The Counted', kind: 'Signet ring', from: 'After the Himalayan dzi', mat: '18K yellow gold, banded agate, dzi agate inlay', ed: 'One hundred are made each year, engraved with the year and numbered, and the year is never made again', lead: 'To the room, a gold signet with a dark agate face. Inside the band, against the skin, a single dzi eye, its stripes counted at the bench and recorded in the ledger.', size: 'Sized at the salon', care: 'Remove before washing hands. Agate is cleaned with a dry cloth only.' },
  { id: 'unseen', make: 'Drawn from 18K gold wire and forged into one tapering stroke, like a line of kajal. The inner face is darkened by hand. At the fitting, the cuff is shaped to the wearer’s ear, so it holds without piercing.', cap: ['As worn', 'The kajal-black inner face'], img: ['media/unseen-front.webp', 'media/unseen-back.webp'], n: 'The Unseen', kind: 'Ear cuff', from: 'After the South Asian kajal dot', mat: '18K yellow gold, blackened inner surface', ed: 'One hundred are made each year, engraved with the year and numbered, and the year is never made again', lead: 'A single stroke of gold, drawn along the ear like a line of kohl. Its inner surface is blackened, the kajal dot made permanent, resting where mothers once marked it.', size: 'One piece, shaped to the ear at fitting', care: 'Store in its pouch. The blackened interior is refinished by the house on request.' },
  { id: 'tied', make: 'At the salon, the giver ties a knot in black silk around the wearer’s wrist. The house takes an impression of that knot in wax and casts it in 22K gold by the lost-wax method, so the giver’s knot outlives the thread. The silk is braided by hand in Jaipur and replaced for life.', cap: ['As it is worn', 'The giver’s knot, cast in gold'], img: ['media/tied-front.webp', 'media/tied-back.webp'], n: 'The Tied', kind: 'Bracelet', from: 'After the South Asian kala dhaga', mat: 'Black silk thread, one knot cast in 22K yellow gold, hallmarked', ed: 'One hundred are made each year, engraved with the year and numbered, and the year is never made again', lead: 'At the salon, the giver ties a knot in black silk around the wearer’s wrist. The house casts that exact knot in gold. No two are alike, because no two hands tie the same knot.', size: 'Tied to the wrist at the salon', care: 'Keep the silk dry. The thread is replaced at any salon whenever it is needed; the gold knot is kept for life.' },
]
const byId = Object.fromEntries(objects.map((o) => [o.id, o]))
const names = [['nazar', 'Türkiye'], ['mati', 'Greece'], ['malocchio', 'Italy'], ['ayin hara', 'Israel'], ['mal de ojo', 'Latin America'], ['nazar na lage', 'India']]
const nav = [['home', 'Home'], ['collections', 'Collections'], ['rituals', 'House Rituals'], ['maison', 'The Maison'], ['ledger', 'The Ledger'], ['film', 'The Film'], ['boutiques', 'Boutiques'], ['services', 'Client Services']]

/* ---------------- marks & icons ---------------- */
const Mark = ({ s = 30 }) => <img src="media/monogram.png" alt="" width={s} height={Math.round(s * 0.926)} className="mark" />
const Wordmark = () => <img src="media/wordmark.png" alt="VELATA" className="wm" />

const I = {
  search: <path d="M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zm4.6-1.9L20 20" />,
  pin: <><path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z" /><circle cx="12" cy="10" r="2.2" /></>,
  phone: <path d="M5 4h3l1.5 4-2 1.3a11 11 0 0 0 5.2 5.2l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A16 16 0 0 1 3 6.2 2 2 0 0 1 5 4z" />,
  user: <><circle cx="12" cy="8" r="3.6" /><path d="M4.5 20c1.2-3.6 4-5.4 7.5-5.4s6.3 1.8 7.5 5.4" /></>,
  close: <path d="M5 5l14 14M19 5L5 19" />,
}
const Icon = ({ k }) => <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{I[k]}</svg>

const Art = ({ k }) => {
  const p = { fill: 'none', stroke: '#9c8452', strokeWidth: 1, strokeLinecap: 'round', strokeLinejoin: 'round', pathLength: 1 }
  const c = '#1B3A8C'
  const a = {
    given: <><path {...p} d="M100 22v16" /><circle {...p} cx="100" cy="17" r="5" /><path {...p} d="M89 40h22l-2 7c4 32 15 62 47 89-41-10-63-44-67-89z" /><circle cx="100.5" cy="66" r="5" fill={c} /></>,
    seen: <><circle {...p} cx="72" cy="96" r="24" /><circle {...p} cx="132" cy="96" r="24" /><path {...p} d="M96 92q6-7 12 0M48 88l-24-8M156 88l24-8" /><circle cx="34" cy="84" r="3.5" fill={c} /></>,
    sealed: <><path {...p} d="M100 30v14" /><circle {...p} cx="100" cy="25" r="5" /><rect {...p} x="74" y="44" width="52" height="76" rx="26" /><path {...p} d="M85 82h30" /></>,
    counted: <><ellipse {...p} cx="100" cy="114" rx="40" ry="30" /><ellipse {...p} cx="100" cy="74" rx="21" ry="12" /><path {...p} d="M83 70h34M81 78h38" /></>,
    unseen: <><path {...p} d="M126 50c-33-15-64 10-60 46 4 33 33 50 60 38" /><path pathLength="1" d="M120 62c-23-10-44 8-41 34 3 25 23 36 41 29" fill="none" stroke="#14110F" strokeWidth="6" opacity=".8" /></>,
    tied: <><ellipse {...p} cx="100" cy="96" rx="54" ry="36" /><ellipse pathLength="1" fill="none" stroke="#14110F" strokeWidth="1" cx="100" cy="100" rx="54" ry="36" /><circle {...p} cx="100" cy="134" r="5.5" /></>,
  }
  return <svg viewBox="0 0 200 170" aria-hidden="true" className="art">{a[k]}</svg>
}

/* ---------------- small motions: thread, sketch ---------------- */
function useSeen(th = 0.5) {
  const r = useRef(null); const [on, setOn] = useState(false)
  useEffect(() => {
    if (!r.current || !('IntersectionObserver' in window)) { setOn(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect() } }, { threshold: th })
    io.observe(r.current); return () => io.disconnect()
  }, [])
  return [r, on]
}
/* a silk thread that draws itself, loops once into a knot, and leaves a cobalt bead */
function Thread({ light }) {
  const [r, on] = useSeen(0.8)
  return (
    <svg ref={r} className={`thread${on ? ' on' : ''}${light ? ' light' : ''}`} viewBox="0 0 600 44" aria-hidden="true">
      <path pathLength="1" d="M0 24 C 110 28 210 20 270 22 C 292 23 312 18 310 9 C 308 1 292 2 290 11 C 288 21 302 27 318 25 C 380 19 480 27 600 22" />
      <circle cx="300" cy="24" r="4.2" />
    </svg>
  )
}
/* each object sketches itself in a gold line before its name */
function Sketch({ k }) {
  const [r, on] = useSeen(0.4)
  return <span ref={r} className={`sketch${on ? ' on' : ''}`}><Art k={k} /></span>
}

function Ph({ src, alt, r = '4 / 5', k = 'given', cls = '', opt }) {
  const [ok, setOk] = useState(true)
  if (!ok && opt) return null
  return <figure className={`phf ${cls}`} style={{ aspectRatio: r }}>{ok ? <img src={src} alt={alt} loading="lazy" onError={() => setOk(false)} /> : <span className="phx"><Sketch k={k} /></span>}</figure>
}

/* ---------------- opening: the thread knots into the V ---------------- */
function Opening({ done }) {
  const [phase, setPhase] = useState(0)
  useEffect(() => {
    const t = [setTimeout(() => setPhase(1), 3000), setTimeout(() => setPhase(2), 4300), setTimeout(done, 5200)]
    return () => t.forEach(clearTimeout)
  }, [])
  return (
    <div className={`opening p${phase}`} onClick={done} role="presentation">
      <div className="ostage">
        <svg viewBox="440 560 1160 960" aria-hidden="true">
          <path className="lead" pathLength="1" d="M-1500 1180 C -700 1240 120 1060 520 900 C 610 864 670 826 709 798" />
          <path className="vee" pathLength="1" d="M709 798 C 672 821 597 816 587 747 C 581 693 640 670 683 674 C 736 678 768 699 811 709 C 864 720 917 699 923 656 C 926 624 885 610 853 619 C 811 629 784 672 784 725 C 784 768 798 811 811 843 L 1033 1424 L 1227 917 C 1280 760 1370 632 1472 642" />
          <image className="ink" href="media/monogram.png" x="563" y="597" width="922" height="853" />
          <circle className="bead" cx="1026" cy="1232" r="26" />
        </svg>
        <img className="owm" src="media/wordmark.png" alt="" />
      </div>
      <button className="skip" onClick={done}>Skip</button>
    </div>
  )
}

/* ---------------- shell ---------------- */
function Header({ go, openMenu, replay }) {
  return (
    <>
      <div className="bar">The 2027 ledger for The Given is now open · by appointment in Mumbai and New Delhi</div>
      <header className="head">
        <div className="hl">
          <button className="menu-btn" onClick={openMenu} aria-label="Open menu"><span /><span /><em>Menu</em></button>
          <button className="ic hide-s" onClick={() => go('collections')} aria-label="Search"><Icon k="search" /><em>Search</em></button>
        </div>
        <button className="logo" onClick={replay} aria-label="VELATA home"><Wordmark /></button>
        <div className="hr">
          <span className="loc hide-s">IN · ₹</span>
          <button className="ic" onClick={() => go('boutiques')} aria-label="Boutiques"><Icon k="pin" /></button>
          <button className="ic hide-s" onClick={() => go('services')} aria-label="Client services"><Icon k="phone" /></button>
          <button className="ic hide-s" onClick={() => go('boutiques')} aria-label="Book an appointment"><Icon k="user" /></button>
        </div>
        <span className="sthread" aria-hidden="true" />
      </header>
    </>
  )
}

function Menu({ open, close, go }) {
  return (
    <div className={open ? 'drawer open' : 'drawer'} aria-hidden={!open}>
      <div className="scrim" onClick={close} />
      <nav className="panel" aria-label="Main">
        <button className="ic x" onClick={close} aria-label="Close menu"><Icon k="close" /></button>
        {nav.map(([id, t]) => <button key={id} className="nl" onClick={() => { close(); go(id) }}>{t}</button>)}
        <div className="sub">
          <p>The objects</p>
          {objects.map((o) => <button key={o.id} onClick={() => { close(); go(o.id) }}>{o.n}</button>)}
        </div>
        <button className="cta" onClick={() => { close(); go('boutiques') }}>Book an appointment</button>
      </nav>
    </div>
  )
}

function Footer({ go }) {
  return (
    <footer className="foot">
      <div className="news">
        <p className="eyebrow">The VELATA letter</p>
        <p>News of the house, sent rarely and by hand.</p>
        <form onSubmit={(e) => { e.preventDefault(); e.currentTarget.innerHTML = '<p class="ok">Thank you. You will hear from the house.</p>' }}>
          <label className="vh" htmlFor="nl">Email address</label>
          <input id="nl" type="email" required placeholder="Email address" autoComplete="email" />
          <button className="btn-o">Subscribe</button>
        </form>
      </div>
      <div className="emb"><Mark s={44} /></div>
      <div className="fl">{[['services', 'Contact us'], ['services', 'Care & services'], ['boutiques', 'Boutiques'], ['ledger', 'The Ledger'], ['maison', 'The Maison'], ['rituals', 'House Rituals'], ['maison', 'Apprenticeships']].map(([id, t], i) => <button key={i} onClick={() => go(id)}>{t}</button>)}</div>
      <div className="fl"><a href="https://www.instagram.com/velata.maison/" target="_blank" rel="noopener">Instagram</a></div>
      <div className="legal"><button onClick={() => go('legal')}>Legal</button><button onClick={() => go('legal')}>Privacy</button><button onClick={() => go('legal')}>Conditions of sale</button><b>© VELATA 2027</b></div>
      <p className="fict">VELATA is a fictional maison created for the Luxury Marketing course, BIMTECH, 2026.</p>
    </footer>
  )
}

/* ---------------- pieces ---------------- */
function Hero({ go }) {
  const [vid, setVid] = useState(true)
  const [turn, setTurn] = useState(0)
  useEffect(() => {
    const f = () => setTurn(Math.min(1, Math.max(0, (scrollY - 40) / (innerHeight * 0.45))))
    addEventListener('scroll', f, { passive: true }); f()
    return () => removeEventListener('scroll', f)
  }, [])
  if (vid) return (
    <section className="hero film-on">
      <video className="hv" src="media/velata-film.mp4" autoPlay muted loop playsInline onError={() => setVid(false)} onLoadedData={(e) => e.currentTarget.classList.add('on')} />
      <div className="hcap light"><p className="eyebrow light">The campaign</p><h1>Nazar</h1><button className="ul light" onClick={() => go('film')}>Watch the film</button></div>
    </section>
  )
  return (
    <section className="hero ivory">
      <div className="hpic">
        <img src={byId.given.img[0]} alt="The Given, a gold horn pendant on a black silk cord" style={{ opacity: 1 - turn }} />
        <img src={byId.given.img[1]} alt="" style={{ opacity: turn }} />
      </div>
      <div className="hcap">
        <p className="eyebrow">{turn > 0.5 ? 'The side that faces the wearer' : 'The house’s first object'}</p>
        <h1>The Given</h1>
        <button className="ul" onClick={() => go('given')}>Discover</button>
      </div>
    </section>
  )
}

const Pic = ({ o, cls = '' }) => o.img
  ? <span className={'tile ph ' + cls}><img src={o.img[0]} alt={o.n + ', front'} loading="lazy" /><img className="alt" src={o.img[1]} alt={o.n + ', ' + o.cap[1].toLowerCase()} loading="lazy" /></span>
  : <span className={'tile ' + cls}><Art k={o.id} /></span>

function Card({ o, go }) {
  return (
    <button className="card" onClick={() => go(o.id)}>
      <Pic o={o} />
      <span className="cn">{o.n}</span>
      <span className="ck">{o.kind}</span>
      <span className="cp">Price on request</span>
    </button>
  )
}

function Strip({ go }) {
  const tr = useRef(null)
  const step = (d) => tr.current.scrollBy({ left: d * tr.current.clientWidth * 0.6, behavior: 'smooth' })
  return (
    <div className="strip">
      <div className="track" ref={tr}>{objects.map((o) => <Card key={o.id} o={o} go={go} />)}</div>
      <div className="arrows"><button onClick={() => step(-1)} aria-label="Previous">‹</button><button onClick={() => step(1)} aria-label="Next">›</button></div>
    </div>
  )
}

const Acc = ({ t, children, open }) => <details className="acc" open={open}><summary>{t}</summary><div>{children}</div></details>

/* ---------------- pages ---------------- */
function Home({ go }) {
  const [gz, setGz] = useState(0)
  useEffect(() => { const t = setInterval(() => setGz((g) => (g + 1) % names.length), 1800); return () => clearInterval(t) }, [])
  return (
    <>
      <Hero go={go} />
      <section className="belief sec">
        <p className="eyebrow">The belief</p>
        <h2>If the room can read it, it is not VELATA.</h2>
        <ul className="names">{names.map(([w, c]) => <li key={w} className={names[gz][0] === w ? 'gz' : ''}><span>{w}</span><small>{c}</small></li>)}</ul>
        <p className="lede">Long before there were jewellers, there were grandmothers with a fingertip of kajal and a length of black thread. VELATA makes objects in that spirit, for people whose lives draw attention. Each one keeps its mark on the side that faces the wearer, so only they know it is there.</p>
        <button className="ul" onClick={() => go('maison')}>The Maison</button>
        <Thread />
      </section>
      <section className="split">
        <div className="sl">
          <span className="tile big ph single"><img src={byId.given.img[1]} alt="The back of The Given, with its cobalt glass lens" loading="lazy" /></span>
          <h3>The Given</h3>
          <p className="soft">22K yellow gold, cut cobalt glass</p>
          <p className="soft">Price on request</p>
        </div>
        <div className="sr dark">
          <p className="eyebrow light">Only given</p>
          <h2>It cannot be bought by the one who wears it.</h2>
          <Thread light />
          <button className="ul light" onClick={() => go('ledger')}>How giving works</button>
        </div>
      </section>
      <section className="sec">
        <div className="sech"><p className="eyebrow">Collections</p><h2>The Founding Six</h2><p className="lede">Six permanent objects. One new object joins them each year, never more.</p><Thread /></div>
        <Strip go={go} />
        <div className="center"><button className="btn-o" onClick={() => go('collections')}>View all objects</button></div>
      </section>
      <section className="trio sec">
        {[['Savoir-faire', 'Blue glass from Görece, set in gold by hand in Jaipur.', 'maison', 'Discover the craft'], ['The Ledger', 'One hundred of each a year, twenty-five of The Given. Every giver is recorded.', 'ledger', 'Consult the ledger'], ['Boutiques', 'Two salons, in Mumbai and New Delhi. One client at a time.', 'boutiques', 'Book an appointment']].map(([h, p, id, l]) => (
          <div key={h}><h3>{h}</h3><p>{p}</p><button className="ul" onClick={() => go(id)}>{l}</button></div>
        ))}
      </section>
    </>
  )
}

function Collections({ go }) {
  return (
    <section className="sec page">
      <div className="ptitle"><p className="eyebrow">Collections</p><h1>The objects</h1><p className="lede">The Founding Six, each drawn from a tradition of protection and made to order. Only one hundred of each are made in a year, and twenty-five of The Given. Every piece is engraved with its year and its number, and no year is ever made again. One new object joins them each year.</p><Thread /></div>
      <div className="grid">{objects.map((o) => <Card key={o.id} o={o} go={go} />)}</div>
      <div className="center" style={{ marginTop: 64 }}><p className="soft">Smaller gifts, in the same spirit</p><button className="ul" onClick={() => go('rituals')}>The House Rituals</button></div>
    </section>
  )
}

function Product({ id, go }) {
  const o = byId[id]
  const i = objects.indexOf(o)
  const next = objects[(i + 1) % objects.length]
  return (
    <section className="page prod">
      <div className="pv">{o.img ? <div className="gal">{[...o.img, `media/camp-${o.id}.webp`].map((src, k) => <figure key={src}><img src={src} alt={o.n + ', ' + (k < 2 ? o.cap[k].toLowerCase() : 'from the campaign')} loading="lazy" /><figcaption>{k < 2 ? o.cap[k] : 'From the campaign'}</figcaption></figure>)}</div> : <span className="tile xl"><Sketch k={id} /></span>}</div>
      <div className="pi">
        <p className="crumb"><button onClick={() => go('collections')}>Collections</button> / {o.n}</p>
        <Sketch k={id} key={id} />
        <h1>{o.n}</h1>
        <p className="kind">{o.kind}</p>
        <p className="mat">{o.mat}</p>
        <p className="price">Price on request</p>
        <p className="lede">{o.lead}</p>
        {o.rule && <p className="rule">{o.rule}</p>}
        <button className="btn" onClick={() => go('boutiques')}>{o.rule ? 'Request as a giver' : 'Book an appointment'}</button>
        <button className="btn-o" onClick={() => go('services')}>Contact an advisor</button>
        <div className="accs">
          <Acc t="Description" open>{o.from}. {o.ed}. Made to order, twelve to twenty weeks from request to fitting.</Acc>
          <Acc t="The making">{o.make}</Acc>
          <Acc t="Materials and dimensions">{o.mat}. {o.size}. Gold is chosen for what each object must do. The heirloom pieces are 22K, because kundan setting needs gold soft enough to move under the hand. Objects that must hold their shape every day are 18K.</Acc>
          <Acc t="Family colours">Every first object is made with cobalt glass. Families who return to the house are invited to choose a glass colour of their own, recorded in the ledger.</Acc>
          <Acc t="Care and services">{o.care} Every VELATA object may also enter the Re-Given programme: when it passes to the next generation, the house restores it and records the new giver.</Acc>
          <Acc t="Presentation">Delivered in the house box, wrapped in unbleached cotton, sealed in wax and accompanied by its ledger card, which carries the same year and number as the object.</Acc>
        </div>
        <button className="ul" onClick={() => go(next.id)}>Next object: {next.n}</button>
      </div>
    </section>
  )
}

const craft = [
  { id: 'glass', h: 'The glass', w: 'Görece, İzmir', k: 'seen', lead: 'Every VELATA object begins as one gather of molten glass. The house chooses the lens first and makes the gold to fit it.', steps: [['Gathered', 'Cobalt glass is lifted from a wood-fired furnace on an iron rod and wound with rings of white, pale blue and black until the eye appears.'], ['Rested', 'The bead cools slowly overnight in the warm ash of the furnace, so it will never crack.'], ['Cut', 'On a stone wheel, by hand, the bead is cut into a flat lens a few millimetres thick, so it can lie against the skin.'], ['Chosen', 'Fewer than one lens in ten is kept. Each is numbered before it leaves the village for Jaipur.']] },
  { id: 'gold', h: 'The gold', w: 'Jaipur', k: 'given', lead: 'In Jaipur, the finest side of a jewel has always been its back, enamelled for no one but the wearer. VELATA is built on that habit.', steps: [['Cast', 'Each body is cast in 22K or 18K gold, with a seat reserved for the lens.'], ['Set in kundan', 'The lens is set without claws, in the Mughal kundan technique. Strips of pure 24K gold foil are pressed around the glass, layer by layer, until the gold holds it alone. The lens sits flush, and nothing catches on skin or silk.'], ['Burnished', 'The gold is polished by hand with an agate burnisher, a stone tool older than the city.'], ['Marked', 'The inward face is engraved with the serial and a single eye. Only the wearer will ever see it.']] },
  { id: 'thread', h: 'The thread', w: 'Jaipur', k: 'tied', lead: 'The kala dhaga is the oldest protection in India and the simplest. The house treats it with the same care as the gold.', steps: [['Dyed', 'Silk is dyed black in small batches, until it takes the depth of kajal.'], ['Braided', 'One named artisan braids each cord by hand and is recorded in the ledger beside the object.'], ['Tied', 'At the salon, the giver ties the knot themselves. The house takes its impression in wax.'], ['Kept', 'The knot is cast in gold. The thread is replaced whenever it is needed, for life.']] },
]
const pillars = [['The mark faces the wearer', 'Every object carries its sign on the inward side. The room sees gold. Only the wearer knows what it holds.'], ['It is given', 'No one buys a VELATA object for themselves. A giver requests it, and their name is written once in the ledger.'], ['One artisan, one object', 'Each object is made from start to finish under one named artisan, recorded beside the giver.'], ['Kept for life', 'Cords are re-knotted, gold refinished and seals inspected without charge. When an object passes on, the Re-Given programme records the next giver.']]
function Maison({ go }) {
  return (
    <section className="page">
      <div className="ptitle"><p className="eyebrow">The Maison</p><h1>Glass before gold</h1><p className="lede">VELATA began with two workshops and one belief they shared: protection has to come from someone else.</p><Thread /></div>
      <Ph src="media/atelier.webp" alt="The VELATA atelier in Jaipur" r="16 / 7" k="sealed" cls="wide" />
      <div className="story">
        <Ph src="media/origin.webp" alt="A grandmother ties a black thread on a young wrist" k="tied" />
        <div className="stx">
          <p className="eyebrow">The house</p>
          <h2>No name on the door</h2>
          <p>VELATA does not name its founders. The only names the house keeps are those of its givers, written once in the ledger.</p>
          <p>The house began with two workshops. In Görece, a village outside İzmir, one family has drawn blue glass from a wood-fired furnace since 1962. In the walled city of Jaipur, a setter’s bench has held stones in gold for four generations. Both made objects against the evil eye, and both kept their finest work out of sight. In Görece, the bluest bead hung inside the front door, facing the family. In Jaipur, the back of a pendant was enamelled more carefully than its face, because the back was what the wearer felt.</p>
          <p>It began, too, with a black thread. A grandmother tied one on a wrist before every exam and would not let it be bought. “Protection has to come from someone,” she said. The house has kept her rule.</p>
          <p>VELATA was founded in 2026, with four artisans in Jaipur and one bound ledger. The first page was written in 2027, and every object made since is written in it.</p>
        </div>
      </div>
      <div className="split">
        <div className="sl"><span className="tile big"><Sketch k="sealed" /></span></div>
        <div className="sr dark"><p className="eyebrow light">The founding rule</p><h2>The objects are seen. Their meaning is not.</h2><Thread light /></div>
      </div>
      <div className="sec">
        <div className="sech"><p className="eyebrow">Savoir-faire</p><h2>Three hands, one object</h2><p className="lede">Each object passes through three workshops and is never hurried by any of them.</p><Thread /></div>
        {craft.map((c, i) => (
          <article key={c.id} className={`chap${i % 2 ? ' flip' : ''}`}>
            <Ph src={`media/${c.id}.webp`} alt={c.h} k={c.k} />
            <div className="ctx">
              <p className="eyebrow">{c.w}</p><h3>{c.h}</h3><p className="cl">{c.lead}</p>
              <ol>{c.steps.map(([t, d], j) => <li key={t}><em>{j + 1}</em><div><strong>{t}</strong><p>{d}</p></div></li>)}</ol>
            </div>
          </article>
        ))}
      </div>
      <div className="sec pillars-wrap">
        <div className="sech"><p className="eyebrow">What only VELATA does</p><h2>Four promises</h2><Thread /></div>
        <div className="pillars">{pillars.map(([h, p]) => <div key={h}><h3>{h}</h3><p>{p}</p></div>)}</div>
        <div className="center"><button className="btn-o" onClick={() => go('boutiques')}>Visit a salon</button></div>
      </div>
      <div className="sec regen" id="regen">
        <div className="sech"><p className="eyebrow">Regeneration</p><h2>What the house gives back</h2><p className="lede">A protective object should leave the world a little better guarded than it found it. VELATA measures itself by what it restores.</p><Thread /></div>
        <div className="pillars">{[['The craft', 'Görece once had many furnaces. Today only a handful of masters still make the eye by hand. A share of every object funds two apprentices a year at the furnace and two at the Jaipur bench, so the craft outlives its last masters.'], ['The gold', 'The house works only in recycled gold. Clients may bring a grandmother’s bangle or a father’s ring, and the house recasts it into their object, so family gold is given again.'], ['The land', 'In India, neem has long been hung at the door for protection. For every object given, the house plants a neem in the Aravalli hills near Delhi, and the giver’s serial is recorded beside it.'], ['The thread', 'The silk is ahimsa silk, spun after the moth has left its cocoon. Nothing is made in advance: no stock, no waste, and every object is repaired for life.']].map(([h, p]) => <div key={h}><h3>{h}</h3><p>{p}</p></div>)}</div>
      </div>
    </section>
  )
}

function Ledger() {
  const [q, setQ] = useState('')
  const [rec, setRec] = useState(null)
  const look = (e) => {
    e.preventDefault()
    const m = q.trim().toUpperCase().match(/^VEL[- ]?(\d{1,3})[- /]?(\d{2})$/)
    if (!m) { setRec('none'); return }
    const n = +m[1], o = objects[n % objects.length]
    setRec({ no: `No. ${String(n).padStart(2, '0')} / ${o.id === 'given' ? '24' : '120'}`, o: o.n, yr: `20${m[2]}`, art: ['Meera', 'Aslı', 'Farhan', 'Ishani'][n % 4] })
  }
  return (
    <section className="page">
      <div className="ptitle"><p className="eyebrow">The Ledger</p><h1>Written once</h1><p className="lede">Every VELATA object carries a serial number known only to its giver and the house. The giver’s name is written once, in ink, and never spoken again.</p><Thread /></div>
      <div className="ledger">
        <form onSubmit={look} className="lk">
          <label htmlFor="sn">Serial number</label>
          <input id="sn" value={q} onChange={(e) => setQ(e.target.value)} placeholder="VEL-07-27" autoComplete="off" />
          <button className="btn">Consult the ledger</button>
          <p className="soft small">Try VEL-07-27. Sample records for this demonstration.</p>
        </form>
        <div className="book">
          {rec && rec !== 'none' ? (
            <div className="entry" key={rec.no}>
              <p className="pl">{rec.o}</p><p className="ser">{rec.no}</p>
              <dl><dt>Entered</dt><dd>{rec.yr}</dd><dt>Artisan</dt><dd>{rec.art}</dd><dt>Given by</dt><dd className="ink">Sealed by the house</dd></dl>
            </div>
          ) : <p className="pl">{rec === 'none' ? 'No record with that number. Serials read VEL, then the number, then the year.' : 'The ledger opens with a serial number.'}</p>}
          <span className={`stamp${rec && rec !== 'none' ? ' hit' : ''}`} key={rec && rec.no ? rec.no : 'x'}>V</span>
        </div>
      </div>
      <Ph src="media/ledger.webp" alt="The VELATA ledger, open on a desk" r="16 / 7" k="counted" cls="wide gap" opt />
      <div className="sech jr"><p className="eyebrow">The journey of an object</p><h2>From request to fitting</h2><p className="lede">Twelve to twenty weeks, and six hands of the house.</p></div>
      <div className="steps">{[['Request', 'The giver asks for an appointment. The wearer never books for themselves.'], ['Conversation', 'At the salon, the giver is asked one question: who is this for, and why.'], ['Glass cut', 'In Görece, a lens is chosen for this object alone and numbered.'], ['Setting', 'In Jaipur, the lens is set in kundan and the inward mark is engraved, with the year and its number.'], ['Ledger', 'The giver’s name is written once, in ink, beside the serial.'], ['Fitting', 'The wearer is invited to the salon. The giver may tie the cord.']].map(([s2, d], i) => <div key={s2}><em>{['i', 'ii', 'iii', 'iv', 'v', 'vi'][i]}</em><span>{s2}</span><p>{d}</p></div>)}</div>
    </section>
  )
}

function Film({ go }) {
  const [vid, setVid] = useState(true)
  return (
    <section className="page">
      <div className="ptitle"><p className="eyebrow">The campaign</p><h1>Nazar</h1><p className="lede">A film about the gaze that follows success, and the things we give to turn it away.</p><Thread /></div>
      <div className="film">{vid ? <video src="media/velata-film.mp4" controls playsInline preload="metadata" onError={() => setVid(false)} /> : <div className="poster"><Mark s={64} /><p>The film premieres soon.</p></div>}</div>
      <div className="sec"><div className="sech"><p className="eyebrow">In the film</p><h2>The objects</h2></div><Strip go={go} /></div>
    </section>
  )
}

function Boutiques() {
  const [sent, setSent] = useState(false)
  const [city, setCity] = useState('mumbai')
  const cities = [
    { id: 'mumbai', c: 'Mumbai', a: 'Kala Ghoda', k: 'counted', addr: 'First floor, Kala Ghoda, Mumbai 400001', d: 'A first-floor salon in a restored Art Deco building in Kala Ghoda. One table, one fitting mirror, and a tall window onto the rain trees. The salon receives one client at a time.' },
    { id: 'delhi', c: 'New Delhi', a: 'Mehrauli', k: 'sealed', addr: 'Mehrauli, New Delhi 110030', d: 'A lime-plastered courtyard house in Mehrauli, built around a single neem tree. A private room is kept for families, and for the Re-Given ceremony, when an object passes from one generation to the next.' },
  ]
  return (
    <section className="page">
      <div className="ptitle"><p className="eyebrow">Boutiques</p><h1>By appointment only</h1><p className="lede">VELATA is not sold online or in department stores. Every object begins with a conversation, in one of two salons.</p><Thread /></div>
      <div className="cities2">
        {cities.map((x) => (
          <div key={x.id}>
            <Ph src={`media/${x.id}.webp`} alt={`The VELATA salon in ${x.c}`} r="4 / 5" k={x.k} />
            <p className="eyebrow">{x.a}</p><h2>{x.c}</h2><p>{x.d}</p><p className="soft small">Tuesday to Saturday · 11:00 to 19:00 · by appointment</p>
          </div>
        ))}
      </div>
      <div className="appt" id="appt">
        <h2>Request an appointment</h2>
        {sent ? <p className="lede">Thank you. A client advisor will write to you, by name, within two days.</p> : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
            <p className="fstep">1. Select a salon</p>
            <div className="salons">{cities.map((x) => (
              <label key={x.id} className={`salon${city === x.id ? ' on' : ''}`}><input type="radio" name="salon" value={x.id} checked={city === x.id} onChange={() => setCity(x.id)} /><span><strong>{x.c} · {x.a}</strong><small>{x.addr}</small></span></label>
            ))}</div>
            <p className="fstep">2. Your appointment</p>
            <label>I am<select id="aw" defaultValue="giving"><option value="giving">Giving an object to someone</option><option value="received">Receiving an object</option><option value="re">Passing an object on (Re-Given)</option></select></label>
            <label>Object of interest<select id="ao" defaultValue=""><option value="">Not yet decided</option>{objects.map((o) => <option key={o.id}>{o.n}</option>)}</select></label>
            <label>Preferred date<input id="ad" type="date" /></label>
            <p className="fstep">3. Your details</p>
            <label>Name<input id="an" required autoComplete="name" /></label>
            <label>Email or phone<input id="ae" required /></label>
            <label>Introduced by<input id="ai" placeholder="A client of the house, if any" /></label>
            <button className="btn">Request appointment</button>
          </form>
        )}
      </div>
    </section>
  )
}

function Services({ go }) {
  const faq = [
    ['How do I acquire The Given?', 'The Given is requested by the person who will give it, through an appointment at a salon. The wearer cannot request it for themselves.'],
    ['Are prices shown online?', 'Prices are shared during your appointment. Every object is made to order.'],
    ['How long does an object take?', 'Twelve to twenty weeks from request to fitting.'],
    ['Do you deliver?', 'Objects are fitted and handed over in person, at a salon or at a trunk show.'],
  ]
  return (
    <section className="page narrow">
      <div className="ptitle"><p className="eyebrow">Client services</p><h1>At your service</h1><Thread /></div>
      <div className="contact">
        <div><h3>Write to us</h3><p>advisor@velata.in</p></div>
        <div><h3>Call us</h3><p>+91 22 0000 0000</p><p className="soft small">Tuesday to Saturday, 11:00 to 19:00</p></div>
        <div><h3>Visit us</h3><button className="ul" onClick={() => go('boutiques')}>Book an appointment</button></div>
      </div>
      <div className="accs">{faq.map(([q, a]) => <Acc key={q} t={q}>{a}</Acc>)}</div>
      <div className="regiven" id="regiven">
        <p className="eyebrow">Re-Given</p>
        <h2>When an object passes on</h2>
        <p className="lede">A VELATA object is never sold a second time. It can only be given again: to a child, at a wedding, or after a loss. The Re-Given programme is how the house receives it.</p>
        <ol className="usteps">{[['Returned', 'The object is brought to the Mehrauli salon. The atelier that made it inspects it, refinishes the gold and replaces the cord. There is no charge.'], ['Recorded', 'The new giver’s name is written in the ledger beneath the first. The serial never changes, and the first giver’s name is never removed.'], ['Received', 'The new wearer is invited for a fitting, and the new giver may tie the cord. The object begins its second life with two names behind it.']].map(([t, d], j) => <li key={t}><em>{j + 1}</em><div><strong>{t}</strong><p>{d}</p></div></li>)}</ol>
        <p className="soft small">VELATA does not buy back or resell its objects, and objects sold on through other channels leave the ledger.</p>
      </div>
      <div className="regiven">
        <p className="eyebrow">Family colours</p>
        <h2>A colour that belongs to one family</h2>
        <p className="lede">Every first object is made with cobalt glass. When a family returns to the house, with a third object or when an object is Re-Given, the house invites them to choose a glass colour of their own from the Görece furnace: emerald, garnet, saffron or smoke.</p>
        <p className="soft small">The colour is recorded in the ledger and made only for that family from then on. It is offered by the house and cannot be requested.</p>
      </div>
      <p className="soft small center">Apprenticeships: the house takes new apprentices each year in Görece and Jaipur. Letters to ateliers@velata.in</p>
    </section>
  )
}

function Rituals({ go }) {
  const groups = [
    ['Candles', 'Long before jewellery, protection was a smell and a flame.', [['Loban', 'Frankincense resin, the smoke carried through Indian homes at dusk to clear the evil eye.'], ['Furnace', 'Woodsmoke and hot glass, from the wood-fired furnace in Görece.'], ['Neem', 'Green neem leaf and vetiver. The neem is India’s protective tree.']]],
    ['Fragrance', 'One scent, worn where the kajal dot goes.', [['Kajal, eau de parfum', 'Soot, smoked oud and a trace of rose. Applied behind the ear.']]],
    ['To give', 'For a new home, and for the twelve nights before Christmas.', [['The Threshold', 'A Loban candle and a small cobalt glass eye to hang inside the front door, facing the family. For a griha pravesh.'], ['The Twelve Nights', 'A cabinet of twelve sealed drawers, opened one each night from the fourteenth of December to Christmas Day. A gold-dipped glass bead, a silver pot of kajal, a cobalt eye for the tree, a length of black silk to tie, the Loban, Furnace and Neem candles in miniature, a vial of Kajal, a silver ledger pen and a linen handkerchief marked with the house knot. On the twelfth night, a small 22K gold eye and a sealed ledger card, to be written to the person the year was spent protecting. Every piece is engraved with the year.']]],
  ]
  return (
    <section className="page narrow">
      <div className="ptitle"><p className="eyebrow">The House Rituals</p><h1>Smaller gifts, in the same spirit</h1><p className="lede">Smoke, scent and thread were the first protections. The rituals are the house’s smaller gifts, made with the same materials as the objects.</p><Thread /></div>
      {groups.map(([h, l, items]) => (
        <div key={h} className="regiven" style={{ marginTop: 56 }}>
          <p className="eyebrow">{h}</p><p className="lede">{l}</p>
          <ol className="usteps">{items.map(([t, d], j) => <li key={t}><em>{j + 1}</em><div><strong>{t}</strong><p>{d}</p></div></li>)}</ol>
          {h === 'To give' && <div style={{ marginTop: 32 }}><Ph src="media/twelve-nights.webp" alt="The Twelve Nights: a black cabinet of twelve drawers numbered I to XII, drawer VII open on a gold lining, tied with black thread and a white tag, beside two candles with gold leaves and a ledger card" r="4 / 3" k="given" /><p className="soft small center" style={{ marginTop: 12 }}>The Twelve Nights, 2026</p></div>}
        </div>
      ))}
      <p className="soft small center" style={{ marginTop: 48 }}>The candles, the fragrance and The Threshold are available at the salons and by request. The Twelve Nights cannot be bought. It is sent, by hand, to the people the house chooses each year, and each name is written in the ledger.</p>
      <div className="center"><button className="btn-o" onClick={() => go('boutiques')}>Request an appointment</button></div>
    </section>
  )
}

function Legal() {
  const items = [
    ['Hallmarking', 'Every VELATA object in gold is hallmarked by a BIS-recognised assaying and hallmarking centre before it is given. The hallmark carries three marks: the BIS logo, the purity (22K916 or 18K750) and a six-digit alphanumeric HUID, unique to the object. You can check any HUID in the BIS CARE app, under Verify HUID. The house records the HUID in the ledger beside the serial.'],
    ['Taxes', 'Prices shared at your appointment exclude GST. Gold jewellery carries 3% GST, shown separately on your invoice.'],
    ['Payment', 'A deposit of half the price is taken when an object is requested; the balance is due at the fitting. Deposits are refundable until the glass is cut.'],
    ['Privacy', 'The ledger records the giver’s name, the serial and the HUID. It is never published. The online lookup shows the year and the object, never a name.'],
    ['About this site', 'VELATA is a fictional maison created for the Luxury Marketing course at BIMTECH, 2026. Product images are AI-generated concepts.'],
  ]
  return (
    <section className="page narrow">
      <div className="ptitle"><p className="eyebrow">Legal</p><h1>Legal information</h1><Thread /></div>
      <div className="accs">{items.map(([q, a], i) => <Acc key={q} t={q} open={i === 0}>{a}</Acc>)}</div>
    </section>
  )
}

/* ---------------- app ---------------- */
const pages = ['home', 'collections', 'maison', 'ledger', 'film', 'boutiques', 'services', 'legal', 'rituals', ...objects.map((o) => o.id)]
const readHash = () => { const h = location.hash.slice(1); return pages.includes(h) ? h : 'home' }

export default function App() {
  const [route, setRoute] = useState(readHash())
  const [menu, setMenu] = useState(false)
  const [intro, setIntro] = useState(true)
  useEffect(() => {
    const set = () => document.documentElement.style.setProperty('--sp', Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)).toFixed(4))
    set(); addEventListener('scroll', set, { passive: true }); addEventListener('resize', set); return () => { removeEventListener('scroll', set); removeEventListener('resize', set) }
  }, [route])
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const els = document.querySelectorAll('.main .ptitle > *, .main .sech > *, .main .stx > *, .main .chap, .main .pillars > div, .main .cities2 > div, .main .phf.wide, .main .belief > h2, .main .belief > .lede, .main .names li, .main .trio > div, .main .craft > div, .main .card, .main .steps > div, .main .sr > *, .main .sl > h3, .main .sl > p, .main .cities > *, .main .appt, .main .accs, .main .gal figure')
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: 0.15, rootMargin: '0px 0px -6% 0px' })
    els.forEach((el) => { const sib = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0; el.classList.add('rv'); el.style.transitionDelay = Math.min(sib, 6) * 90 + 'ms'; io.observe(el) })
    return () => io.disconnect()
  }, [route, intro])
  useEffect(() => { const f = () => { setRoute(readHash()); scrollTo(0, 0) }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  useEffect(() => { const k = (e) => e.key === 'Escape' && setMenu(false); addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [])
  const go = (id) => { if (id === route) scrollTo({ top: 0, behavior: 'smooth' }); else location.hash = id }
  const endIntro = () => setIntro(false)
  const replay = () => { if (route === 'home') { scrollTo(0, 0); setIntro(true) } else go('home') }
  let body
  if (byId[route]) body = <Product id={route} go={go} />
  else body = { home: <Home go={go} />, collections: <Collections go={go} />, maison: <Maison go={go} />, ledger: <Ledger />, film: <Film go={go} />, boutiques: <Boutiques />, services: <Services go={go} />, legal: <Legal />, rituals: <Rituals go={go} /> }[route]
  return (
    <>
      {intro && <Opening done={endIntro} />}
      <Header go={go} openMenu={() => setMenu(true)} replay={replay} />
      <Menu open={menu} close={() => setMenu(false)} go={go} />
      <main key={route} className="main">{body}</main>
      <Footer go={go} />
    </>
  )
}
