import { Fragment, useEffect, useRef, useState } from 'react'
import type { FormEvent, MouseEvent, ReactNode } from 'react'

const instagram = 'https://www.instagram.com/paridhanboutiquepokhara/'
const facebook = 'https://www.facebook.com/paridhan77/'
const asset = (name: string) => `/editorial/${name}.webp`
const nav = [['Home', '/'], ['Collections', '/collections'], ['Custom Design', '/custom'], ['Our Story', '/story'], ['Contact', '/contact']]
const categories = ['Bridal Lehengas', 'Designer Sarees', 'Custom Lehenga Sets', 'Wedding & Engagement Wear', 'Party & Occasion Wear']
const designs = [
  { id: 'gulnaar', name: 'The Gulnaar Lehenga', group: 0, image: 'bridal', color: 'Crimson', occasion: 'Bridal', availability: 'Made to order', description: 'A rich crimson silhouette with ornate antique-gold motifs and a softly draped dupatta. Layered embroidery lends depth to the sweeping skirt and frames the neckline.' },
  { id: 'jamuni', name: 'The Jamuni Saree', group: 1, image: 'saree', color: 'Plum', occasion: 'Celebration', availability: 'Enquire to view', description: 'Deep plum meets a luminous gold border in a saree with a fluid drape. The fine border work gives this understated evening silhouette its quiet richness.' },
  { id: 'gulabi', name: 'The Gulabi Lehenga', group: 2, image: 'custom', color: 'Blush', occasion: 'Engagement', availability: 'Made to order', description: 'A soft rose palette, delicate floral motifs and a sweeping skirt make this a romantic starting point for your own design.' },
  { id: 'panna', name: 'The Panna Ensemble', group: 4, image: 'occasion', color: 'Emerald', occasion: 'Celebration', availability: 'Enquire to view', description: 'Jewel-toned green with antique-gold embroidery. A richly detailed blouse balances a full skirt with an elegant, easy drape.' },
  { id: 'noor', name: 'The Noor Ensemble', group: 3, image: 'detail', color: 'Champagne', occasion: 'Engagement', availability: 'Made to order', description: 'Soft champagne tones and detailed botanical embroidery catch the light across a flowing engagement silhouette.' },
]
type Design = typeof designs[number]
const steps = [
  ['Share Your Inspiration', 'Bring the images, colours and little details you’ve been dreaming of.'],
  ['Discuss Your Design', 'Talk through your event, your style and the silhouette you feel best in.'],
  ['Choose Fabrics & Details', 'Explore colour, drape and embroidery to find the right balance.'],
  ['Fittings & Measurements', 'Refine the fit and finishing touches together.'],
  ['Your Dream Outfit Is Ready', 'Meet the outfit that began with your idea.'],
]

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const paths: Record<string, ReactNode> = {
    arrow: <><path d="M3 12h17m-6-6 6 6-6 6" /></>,
    down: <path d="M12 4v15m-5-5 5 5 5-5" />,
    menu: <path d="M3 6h18M3 12h18M3 18h18" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    pin: <><path d="M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    chat: <path d="M21 11.5a9 9 0 0 1-13 8l-5 1.4 1.4-4.8A9 9 0 1 1 21 11.5ZM8 8c0 4 4 8 8 8l1-2-3-1-1 1-3-3 1-1-1-3Z" />,
    search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4 4" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    insta: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>,
    scan: <path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6M8 8h3v3H8zm6 0h2v4m-8 3h3v2m3-2h3v3h-3" />,
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{paths[name]}</svg>
}

function Motif({ className = '' }: { className?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 42 42" fill="none" stroke="currentColor" strokeWidth="1.1" className={className}><path d="M21 2c4 8 9 11 9 19s-5 11-9 19c-4-8-9-11-9-19S17 10 21 2Z"/><path d="M2 21c8-4 11-9 19-9s11 5 19 9c-8 4-11 9-19 9S10 25 2 21Z"/><path d="M8 8c7 3 12 2 17 7s6 10 9 19c-8-3-13-3-18-8S10 16 8 8Zm26 0c-3 7-2 12-7 17s-10 6-19 9c3-8 3-13 8-18S26 10 34 8Z"/><circle cx="21" cy="21" r="3"/></svg>
}

const frame = 'mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-[6.1%]'
const title = 'font-display text-[clamp(2.65rem,5vw,4.65rem)] font-medium leading-[.96] tracking-[-.035em]'
const eyebrow = 'text-sm font-semibold uppercase tracking-[.2em]'
const buttonBase = 'inline-flex min-h-12 items-center justify-center gap-3 border px-5 py-2.5 text-center text-sm font-semibold transition-colors duration-300 sm:px-6'
const field = 'min-h-12 w-full min-w-0 border border-[#cfc0b5] bg-[#fffdf9] px-3 py-2 text-sm text-ink'
const primary = `${buttonBase} border-wine bg-wine text-white hover:bg-[#471124]`
const secondary = `${buttonBase} border-wine text-wine hover:bg-blush`
const textLink = 'inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-wine underline decoration-gold underline-offset-[7px] hover:decoration-wine'
const href = (path: string) => `#${path}`

function scrollOnSamePage(event: MouseEvent<HTMLAnchorElement>, to: string) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || window.location.hash !== href(to)) return false
  event.preventDefault()
  window.scrollTo({ top: 0, behavior: 'instant' })
  return true
}

function Link({ to, children, className = primary }: { to: string; children: ReactNode; className?: string }) {
  return <a href={href(to)} className={className} onClick={event => { scrollOnSamePage(event, to) }}>{children}</a>
}

function Photo({ name, alt, className = '', eager = false, mobile }: { name: string; alt: string; className?: string; eager?: boolean; mobile?: string }) {
  const [broken, setBroken] = useState(false)
  if (broken) return <div role={alt ? 'img' : undefined} aria-label={alt || undefined} className={`grid place-items-center bg-[#decac0] text-wine ${className}`}><Motif className="w-12" /></div>
  const img = <img src={asset(name)} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} onError={() => setBroken(true)} className={`block h-full w-full object-cover ${className}`} />
  return mobile ? <picture><source media="(max-width: 639px)" srcSet={asset(mobile)} />{img}</picture> : img
}

function Brand({ light = false }: { light?: boolean }) {
  return <Link to="/" className={`inline-flex min-h-11 shrink-0 items-center ${light ? 'bg-ivory p-2 text-ivory' : 'text-wine'}`}>
    <span className={`block aspect-[4/3] ${light ? 'h-24' : 'h-[58px] min-[1100px]:h-[66px]'}`}>
      <Photo name="paridhan-logo" alt="Pratham’s new Paridhan — home" className="object-contain!" eager={!light} />
    </span>
  </Link>
}

function Header({ path, route }: { path: string; route: string }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(window.scrollY > 12)
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => { setOpen(false) }, [route])
  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', scroll, { passive: true })
    return () => window.removeEventListener('scroll', scroll)
  }, [])
  useEffect(() => {
    if (!open) return
    const desktop = window.matchMedia('(min-width: 1100px)')
    const closeOnDesktop = (event: MediaQueryListEvent) => { if (event.matches) setOpen(false) }
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false)
    }
    desktop.addEventListener('change', closeOnDesktop)
    document.addEventListener('pointerdown', closeOutside)
    return () => {
      desktop.removeEventListener('change', closeOnDesktop)
      document.removeEventListener('pointerdown', closeOutside)
    }
  }, [open])
  const current = (to: string) => path === to ? 'page' : to === '/collections' && path.startsWith('/design/') ? 'location' : undefined
  function chooseMobile(event: MouseEvent<HTMLAnchorElement>, to: string) {
    if (scrollOnSamePage(event, to)) toggle.current?.focus({ preventScroll: true })
    setOpen(false)
  }
  return <header ref={header}
    onBlur={e => { if (open && e.relatedTarget instanceof Node && !e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}
    onKeyDown={e => { if (e.key === 'Escape' && open) { e.preventDefault(); setOpen(false); toggle.current?.focus({ preventScroll: true }) } }}
    className={`sticky top-0 z-40 border-b border-line transition-colors ${scrolled ? 'bg-[#fffaf4] shadow-sm' : 'bg-ivory'}`}>
    <div className={`${frame} flex h-[70px] items-center justify-between gap-4 min-[1100px]:h-[79px]`}>
      <Brand />
      <nav aria-label="Main navigation" className="hidden items-center gap-5 min-[1100px]:flex xl:gap-8">{nav.map(([label, to]) => <a key={to} href={href(to)} onClick={event => { scrollOnSamePage(event, to) }} aria-current={current(to)} className={`relative inline-flex min-h-11 items-center whitespace-nowrap text-sm font-semibold hover:text-wine ${current(to) ? 'text-wine after:absolute after:inset-x-0 after:bottom-1 after:h-px after:bg-gold' : 'text-ink'}`}>{label}</a>)}</nav>
      <div className="hidden min-[1100px]:block"><Link to="/booking" className={`${secondary} whitespace-nowrap`}>Book an Appointment <Icon name="arrow" size={16} /></Link></div>
      <button ref={toggle} type="button" className="grid size-11 shrink-0 place-items-center text-wine min-[1100px]:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} /></button>
    </div>
    <div id="mobile-menu" hidden={!open} className="absolute inset-x-0 top-full border-b border-line bg-ivory shadow-lg min-[1100px]:hidden">
      <nav aria-label="Mobile navigation" className={`${frame} grid max-h-[calc(100dvh-71px)] gap-1 overflow-auto overscroll-contain py-3`}>{nav.map(([label, to]) => <a key={to} href={href(to)} aria-current={current(to)} onClick={event => chooseMobile(event, to)} className={`flex min-h-11 items-center border-b border-line ${current(to) ? 'font-bold text-wine' : ''}`}>{label}</a>)}<a className={`${primary} mb-2 mt-3 justify-self-start`} aria-current={current('/booking')} href={href('/booking')} onClick={event => chooseMobile(event, '/booking')}>Book an Appointment</a></nav>
    </div>
  </header>
}

function Heading({ label, children, description }: { label: string; children: ReactNode; description?: string }) {
  return <div><div className={`${eyebrow} mb-3 flex items-center gap-3 text-wine`}><span className="h-px w-7 bg-[#a27e4a]" />{label}</div><h2 className={title}>{children}</h2>{description && <p className="mt-4 max-w-xl text-base leading-7 text-muted">{description}</p>}</div>
}

function PageIntro({ label, heading, copy }: { label: string; heading: string; copy: string }) {
  return <section className="border-b border-line bg-[#f3eae2] py-14 text-center sm:py-19"><div className={frame}><Motif className="mx-auto mb-4 w-9 text-[#987443]" /><p className={`${eyebrow} mb-3 text-wine`}>{label}</p><h1 className={`${title} mx-auto max-w-4xl`}>{heading}</h1><p className="mx-auto mt-4 max-w-xl leading-7 text-muted">{copy}</p></div></section>
}

function ProductCard({ item }: { item: Design }) {
  return <article className="min-w-0">
    <Link to={`/design/${item.id}`} className="group relative block aspect-[.73] overflow-hidden bg-blush">
      <Photo name={item.image} alt={item.name} className="object-[50%_30%] transition-transform duration-700 group-hover:scale-[1.035]" />
      {item.image !== 'detail' && <Photo name={`${item.image}-alt`} alt="" className="absolute inset-0 object-[50%_35%] opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />}
    </Link>
    <p className="mt-3 text-sm text-muted">{categories[item.group]}</p>
    <h3 className="mt-1 font-display text-[clamp(1.45rem,2.8vw,2.05rem)] font-semibold leading-none">{item.name}</h3>
    <Link to={`/design/${item.id}`} className={textLink}>View Details <Icon name="arrow" size={15} /></Link>
  </article>
}

function ProductGrid({ items }: { items: Design[] }) {
  return <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-6 lg:grid-cols-4">{items.map(item => <ProductCard key={item.id} item={item} />)}</div>
}

function Split({ image, alt, children, reverse = false }: { image: string; alt: string; children: ReactNode; reverse?: boolean }) {
  return <section className="grid items-stretch md:grid-cols-2">
    <div className={`relative min-h-[325px] overflow-hidden md:min-h-[470px] ${reverse ? 'md:order-2' : ''}`}><Photo name={image} alt={alt} className="absolute inset-0 object-[50%_37%]" /></div>
    <div className="flex items-center bg-[#f0e6df] px-6 py-12 sm:p-13 lg:p-[11%]"><div className="max-w-xl">{children}</div></div>
  </section>
}

function Home() {
  const collections = [
    ['Bridal Lehengas', 'bridal', categories[0]], ['Designer Sarees', 'saree', categories[1]], ['Custom Outfits', 'custom', categories[2]], ['Occasion Wear', 'occasion', categories[4]],
  ]
  return <>
    <section className="relative isolate flex min-h-[620px] items-center overflow-hidden bg-[#271810] text-ivory sm:min-h-[590px] xl:min-h-[620px]">
      <div className="absolute inset-0 -z-20"><Photo name="hero" mobile="hero-mobile" alt="" eager className="object-[66%_24%] sm:object-[58%_27%] lg:object-[center_31%]" /></div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(24,12,9,.83),rgba(24,12,9,.43)_75%,rgba(24,12,9,.28))] sm:bg-[linear-gradient(90deg,rgba(24,12,9,.69),rgba(24,12,9,.37)_44%,transparent_78%)]" />
      <div className={`${frame} pb-19 pt-12 sm:py-13`}>
        <div className={`${eyebrow} mb-5 flex items-center gap-3 text-[#efce99]`}><span className="h-px w-8 bg-gold" /> BRIDAL & BESPOKE COUTURE</div>
        <h1 className="max-w-[700px] font-display text-[clamp(3.15rem,6.3vw,6.15rem)] font-medium leading-[.91] tracking-[-.042em]">Where Your Dream<br className="hidden sm:block" /> Outfit Comes<br className="hidden sm:block" /> <em className="font-medium text-[#e6c48d]">to Life.</em></h1>
        <p className="mt-6 max-w-[425px] text-base leading-7 text-[#fbf4ea]">Discover timeless elegance, exquisite craftsmanship and personalized designer wear at Paridhan Boutique.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link to="/collections" className={`${buttonBase} border-[#e2c193] bg-[#e2c193] text-[#2e2018] hover:border-ivory hover:bg-ivory`}>Explore Collections <Icon name="arrow" size={17} /></Link>
          <Link to="/booking" className={`${buttonBase} border-[#f5e9d8] bg-[#26170f]/30 text-ivory hover:bg-[#26170f]/80`}>Book a Consultation</Link>
        </div>
      </div>
      <div className={`${frame} pointer-events-none absolute inset-x-0 bottom-3 flex items-center justify-between sm:bottom-5`}>
        <button type="button" onClick={() => { const section = document.getElementById('featured'); section?.focus({ preventScroll: true }); section?.scrollIntoView({ block: 'start' }) }} className="pointer-events-auto inline-flex min-h-11 items-center gap-2 text-sm text-ivory"><Icon name="down" size={15} /> Discover Paridhan</button>
        <span className="hidden items-center gap-2 text-sm text-ivory sm:flex"><Icon name="pin" size={16} /> Pokhara, Nepal</span>
      </div>
    </section>
    <section id="featured" tabIndex={-1} className={`${frame} scroll-mt-25 py-14 sm:py-[68px]`}>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <Heading label="THE PARIDHAN EDIT">Featured Collections</Heading>
        <Link to="/collections" className={textLink}>View All Collections <Icon name="arrow" size={17} /></Link>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-6 lg:grid-cols-4">
        {collections.map(([name, image, group], i) => <Link key={name} to={`/collections?category=${encodeURIComponent(group)}`} className="group block min-w-0 text-ink">
          <div className={`aspect-[.78] overflow-hidden bg-blush ${i % 2 ? 'lg:mt-6' : ''}`}><Photo name={image} alt={name} className="object-[50%_25%] transition-transform duration-700 group-hover:scale-105" /></div>
          <div className="flex min-h-14 items-center justify-between gap-1 border-b border-line py-2"><h3 className="font-display text-[clamp(1.35rem,2.4vw,2.15rem)] font-semibold leading-none">{name}</h3><Icon name="arrow" size={17} /></div>
        </Link>)}
      </div>
    </section>
    <div className={`${frame} pb-14 sm:pb-20`}><Split image="craft" alt="Hands embroidering gold motifs on burgundy fabric">
      <Heading label="OUR ATELIER" description="Rooted in the textile traditions of South Asia, Paridhan brings together expressive occasion wear and a personal approach to tailoring in Pokhara.">Made with care.<br /><em>Made for you.</em></Heading>
      <Link to="/story" className={`${textLink} mt-4`}>Discover Our Story <Icon name="arrow" size={17} /></Link>
    </Split></div>
    <section className={`${frame} pb-15 sm:pb-22`}><div className="mb-8 flex flex-wrap items-end justify-between gap-3"><Heading label="THE DESIGNER SELECTION">Signature Designs</Heading><Link to="/collections" className={textLink}>Browse the Catalogue <Icon name="arrow" size={17} /></Link></div><ProductGrid items={designs.slice(0, 4)} /></section>
    <Split image="detail" alt="Close-up of layered embroidery on an occasion lehenga" reverse>
      <Heading label="THE BESPOKE EXPERIENCE" description="From your first reference image to your final fitting, design a lehenga or saree around the way you want to feel.">Your Vision.<br /><em>Our Craftsmanship.</em></Heading>
      <Link to="/custom" className={`${primary} mt-6`}>Explore Custom Design <Icon name="arrow" size={17} /></Link>
    </Split>
    <section className="bg-wine py-14 text-center text-ivory sm:py-19"><div className={frame}><Motif className="mx-auto mb-4 w-9 text-gold" /><p className={`${eyebrow} mb-3 text-[#efd1a0]`}>FOR THE PARIDHAN BRIDE</p><h2 className={title}>Let’s find your bridal look.</h2><p className="mx-auto mt-4 max-w-lg leading-7">An unhurried one-to-one consultation for your wedding wardrobe, from the first conversation to the final fitting.</p><Link to="/booking" className={`${buttonBase} mt-6 border-ivory text-ivory hover:bg-ivory hover:text-wine`}>Book a Bridal Consultation <Icon name="arrow" size={17} /></Link></div></section>
    <section className={`${frame} py-14 sm:py-20`}><div className="mb-8 flex flex-wrap items-end justify-between gap-3"><Heading label="THE PARIDHAN JOURNAL">From the Atelier</Heading><a href={instagram} target="_blank" rel="noreferrer" className={textLink}><Icon name="insta" size={17} /> Follow on Instagram</a></div><div className="grid grid-cols-2 gap-3 md:grid-cols-4">{['bridal-alt', 'craft', 'custom-alt', 'occasion-alt'].map(image => <a key={image} href={instagram} target="_blank" rel="noreferrer" aria-label="Visit Paridhan on Instagram" className="group block aspect-square overflow-hidden"><Photo name={image} alt="" className="transition-transform duration-700 group-hover:scale-105" /></a>)}</div><p className="mt-4 text-sm text-muted">Editorial concept imagery. See our official social pages for boutique photographs and current designs.</p></section>
    <section className="border-y border-line bg-[#f3eae2] py-12 text-center"><div className={frame}><Motif className="mx-auto mb-3 w-8 text-[#987443]" /><p className={`${eyebrow} mb-2 text-wine`}>CLIENT STORIES</p><h2 className="font-display text-4xl font-semibold">The people behind the occasions</h2><p className="mt-3 text-muted">Client testimonials will be added here once approved for publication.</p></div></section>
    <section className={`${frame} py-14 sm:py-20`}><Split image="atelier" alt="Concept image of a warm bridal atelier with occasion wear on racks"><Heading label="VISIT US IN POKHARA" description="Come explore the colours, intricate details and silhouettes up close. Contact the boutique to plan your visit.">See it in person.</Heading><Link to="/contact" className={`${primary} mt-6`}>Visit the Boutique <Icon name="arrow" size={17} /></Link></Split></section>
  </>
}

function Collections({ initial }: { initial: string }) {
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState({ category: categories.includes(initial) ? initial : '', occasion: '', color: '', availability: '' })
  const specs = [
    ['occasion', 'Occasion', ['Bridal', 'Engagement', 'Celebration']],
    ['color', 'Colour', designs.map(item => item.color)],
    ['availability', 'Availability', ['Made to order', 'Enquire to view']],
  ] as const
  const results = designs.filter(item => (!filters.category || categories[item.group] === filters.category) && (!filters.occasion || item.occasion === filters.occasion) && (!filters.color || item.color === filters.color) && (!filters.availability || item.availability === filters.availability) && `${item.name} ${item.color} ${item.description} ${categories[item.group]}`.toLowerCase().includes(search.trim().toLowerCase()))
  const clear = () => { setFilters({ category: '', occasion: '', color: '', availability: '' }); setSearch('') }
  return <>
    <PageIntro label="THE PARIDHAN CATALOGUE" heading="The Collections" copy="Explore bridal classics, contemporary sarees and a seasonal edit of occasion wear. Enquire to discuss any design in more detail." />
    <section className={`${frame} py-10 sm:py-14`} aria-label="Catalogue">
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Outfit categories">{['', ...categories].map(category => <button type="button" key={category} aria-pressed={category === filters.category} className={`min-h-11 border px-3 text-sm font-semibold transition-colors ${category === filters.category ? 'border-wine bg-wine text-ivory' : 'border-line text-wine hover:bg-blush'}`} onClick={() => setFilters({ ...filters, category })}>{category || 'All Designs'}</button>)}</div>
      <div className="grid grid-cols-2 gap-3 border-y border-line py-5 md:grid-cols-5">
        <label className="col-span-2 grid gap-1.5 text-sm font-semibold">Search designs<span className="relative"><span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-wine"><Icon name="search" size={17} /></span><input type="search" placeholder="Try ‘crimson’ or ‘saree’" value={search} onChange={e => setSearch(e.target.value)} className={`${field} pl-10`} /></span></label>
        {specs.map(([key, label, values]) => <label key={key} className="grid content-start gap-1.5 text-sm font-semibold">{label}<select className={field} value={filters[key]} onChange={e => setFilters({ ...filters, [key]: e.target.value })}><option value="">All {label.toLowerCase()}</option>{values.map(value => <option key={value}>{value}</option>)}</select></label>)}
      </div>
      <div className="my-5 flex min-h-11 items-center justify-between gap-2"><p className="text-sm text-muted" aria-live="polite">{results.length} {results.length === 1 ? 'design' : 'designs'}</p>{(search || Object.values(filters).some(Boolean)) && <button type="button" className={textLink} onClick={clear}>Clear filters</button>}</div>
      {results.length ? <ProductGrid items={results} /> : <div className="border border-line px-5 py-12 text-center"><h2 className="font-display text-4xl font-semibold">No designs found</h2><p className="my-3 text-muted">Try a different search or remove a filter.</p><button type="button" className={secondary} onClick={clear}>Reset filters</button></div>}
      <p className="mt-8 text-sm text-muted">Concept designs for browsing. Enquire with the boutique to confirm actual designs, availability and customization.</p>
    </section>
  </>
}

function Product({ item }: { item: Design }) {
  const [photo, setPhoto] = useState(0)
  const images = item.image === 'detail' ? [item.image] : [item.image, `${item.image}-alt`]
  return <div className={`${frame} py-7 sm:py-11`}>
    <Link to="/collections" className={textLink}>← Back to Collections</Link>
    <section className="mt-4 grid gap-8 md:grid-cols-2 lg:gap-16">
      <div className="grid items-start gap-3 sm:grid-cols-[64px_1fr]">
        <div className="order-2 flex gap-3 sm:order-1 sm:grid">{images.map((image, i) => <button type="button" key={image} aria-pressed={photo === i} aria-label={i === 0 ? 'Show full outfit' : 'Show alternate angle and embroidery'} onClick={() => setPhoto(i)} className={`size-16 overflow-hidden border-2 sm:h-20 ${photo === i ? 'border-wine' : 'border-transparent'}`}><Photo name={image} alt="" className="object-top" /></button>)}</div>
        <div className="aspect-[.85] overflow-hidden bg-blush sm:order-2"><Photo key={images[photo]} name={images[photo]} alt={`${item.name} — ${photo ? 'alternate angle and embroidery detail' : 'full outfit'}`} eager className="object-[50%_28%]" /></div>
      </div>
      <div className="self-center">
        <p className={`${eyebrow} mb-3 text-wine`}>{categories[item.group]}</p><h1 className={title}>{item.name}</h1><p className="mt-5 leading-7 text-muted">{item.description}</p>
        <div className="mt-5 border-y border-line py-4"><p className="flex items-center gap-2 text-sm font-semibold"><span aria-hidden="true" className="size-4 rounded-full border border-black/20" style={{ backgroundColor: ({ Crimson: '#641e32', Plum: '#4d3148', Blush: '#d9a79a', Emerald: '#173c32', Champagne: '#c5a46d' } as Record<string,string>)[item.color] }} /> Pictured colour: {item.color}</p><p className="mt-2 text-sm text-muted">Ask us about alternate colours and availability.</p></div>
        <h2 className="mt-5 font-display text-3xl font-semibold">Make it yours</h2><p className="mt-1 leading-7 text-muted">Discuss changes to the silhouette, embroidery, colour and fit during a personal consultation.</p>
        <div className="mt-6 flex flex-wrap gap-3"><Link to={`/contact?design=${encodeURIComponent(item.name)}&intent=enquiry`}>Enquire About This Design <Icon name="arrow" size={17} /></Link><Link to={`/booking?type=Outfit%20Fitting&design=${encodeURIComponent(item.name)}`} className={secondary}>Book a Fitting</Link></div>
      </div>
    </section>
    <section className="mt-14 border-t border-line pt-10"><div className="mb-7"><Heading label="CONTINUE EXPLORING">Similar Designs</Heading></div><ProductGrid items={designs.filter(other => other.id !== item.id)} /></section>
  </div>
}

const appointmentTypes = ['Bridal Consultation', 'Custom Design', 'Outfit Fitting', 'General Enquiry']
const localDate = () => { const now = new Date(); return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}` }

function FormField({ label, children, wide }: { label: string; children: ReactNode; wide?: boolean }) {
  return <label className={`grid content-start gap-1.5 text-sm font-semibold ${wide ? 'sm:col-span-2' : ''}`}>{label}{children}</label>
}

function RequestForm({ mode, design = '', initialType = '' }: { mode: 'appointment' | 'custom' | 'contact'; design?: string; initialType?: string }) {
  const [confirmation, setConfirmation] = useState<{ name: string; type: string; date: string; time: string }>()
  const [error, setError] = useState('')
  const [file, setFile] = useState('')
  const result = useRef<HTMLDivElement>(null)
  const appointment = mode === 'appointment'
  const custom = mode === 'custom'
  useEffect(() => { if (confirmation) result.current?.focus() }, [confirmation])
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const get = (key: string) => String(data.get(key) || '').trim()
    if (!get('name') || get('phone').replace(/\D/g, '').length < 7 || (!appointment && !get('message'))) { setError('Please enter your name, a valid phone number and any required details.'); return }
    if (appointment && get('date') < localDate()) { setError('Please select today or a future date.'); return }
    setError('')
    setConfirmation({ name: get('name'), type: get('type'), date: get('date'), time: get('time') })
  }
  if (confirmation) return <div ref={result} tabIndex={-1} role="status" className="border border-line bg-[#fffdf9] p-6 sm:p-9">
    <div className="mb-4 grid size-11 place-items-center bg-blush text-wine"><Icon name="check" /></div>
    <h2 className="font-display text-4xl font-semibold">{appointment ? 'Appointment request preview' : 'Enquiry preview complete'}</h2>
    <p className="mt-3 leading-7 text-muted">Thank you, {confirmation.name}. {appointment ? `Your preferred ${confirmation.type.toLowerCase()} is ${new Date(`${confirmation.date}T${confirmation.time}`).toLocaleString(undefined, { dateStyle: 'long', timeStyle: 'short' })}.` : design ? `Your enquiry is about ${design}.` : 'Your details were validated.'} Nothing was sent or booked. Contact Paridhan directly to continue.</p>
    <div className="mt-5 flex flex-wrap gap-3"><a href={instagram} target="_blank" rel="noreferrer" className={primary}>Message on Instagram</a><button type="button" onClick={() => { setFile(''); setConfirmation(undefined) }} className={secondary}>Start another request</button></div>
  </div>
  return <form onSubmit={submit} className="border border-line bg-[#fffdf9] p-5 sm:p-8">
    <h2 className="font-display text-[2.45rem] font-semibold leading-none">{appointment ? 'Request an appointment' : custom ? 'Tell us what you’re imagining' : design ? 'Enquire About This Design' : 'Send an enquiry'}</h2>
    {design && <p className="mt-3 text-sm font-semibold text-wine">Design: {design}</p>}
    <p className="mb-6 mt-3 text-sm leading-6 text-muted">Preview only. Details aren’t sent or saved. Fields marked optional can be left blank.</p>
    <div className="grid gap-4 sm:grid-cols-2">
      <FormField label="Full Name"><input required name="name" className={field} autoComplete="name" /></FormField>
      <FormField label="Phone Number"><input required name="phone" type="tel" className={field} autoComplete="tel" placeholder="+977" /></FormField>
      <FormField label="Email (optional)" wide={!appointment}><input name="email" type="email" className={field} autoComplete="email" /></FormField>
      {appointment && <>
        <FormField label="Appointment Type"><select required name="type" defaultValue={appointmentTypes.includes(initialType) ? initialType : appointmentTypes[0]} className={field}>{appointmentTypes.map(type => <option key={type}>{type}</option>)}</select></FormField>
        <FormField label="Preferred Date"><input type="date" min={localDate()} required name="date" className={field} /></FormField>
        <FormField label="Preferred Time"><input type="time" required name="time" className={field} /></FormField>
      </>}
      <FormField label={appointment ? 'Additional Requirements (optional)' : custom ? 'Your design ideas' : 'Message'} wide><textarea name="message" required={!appointment} defaultValue={design ? `${appointment ? 'Fitting request for' : 'I’d like to enquire about'} ${design}.` : ''} rows={4} className={field} /></FormField>
      {custom && <FormField label="Inspiration image (optional)" wide><input type="file" accept="image/*" name="inspiration" className={`${field} file:mr-3 file:cursor-pointer file:text-wine`} onChange={e => { const chosen = e.target.files?.[0]; if (chosen && !chosen.type.startsWith('image/')) { setError('Select an image file.'); e.currentTarget.value = ''; setFile('') } else { setFile(chosen?.name || ''); setError('') } }} /><span className="font-normal text-muted">{file ? `Selected for this preview: ${file}` : 'Image selection is local; nothing is uploaded.'}</span></FormField>}
    </div>
    {error && <p role="alert" className="mt-4 text-sm font-semibold text-wine">{error}</p>}
    <button type="submit" className={`${primary} mt-6`}>{appointment ? 'Preview Appointment Request' : 'Preview Enquiry'} <Icon name="arrow" size={17} /></button>
  </form>
}

function Booking({ design, type }: { design: string; type: string }) {
  return <><PageIntro label="A PERSONAL APPOINTMENT" heading="Time, just for you." copy="Plan a visit to discuss bridal wear, create a bespoke outfit or refine the fit of a design you love." /><section className={`${frame} grid items-start gap-8 py-10 sm:py-15 lg:grid-cols-[1.4fr_1fr]`}>
    <RequestForm mode="appointment" design={design} initialType={type} />
    <aside className="overflow-hidden border border-line bg-[#f3eae2]"><div className="relative h-56"><Photo name="atelier" alt="Concept image of the atelier" className="absolute inset-0 object-[50%_42%]" /></div><div className="p-6"><p className={`${eyebrow} mb-2 text-wine`}>BEFORE YOU VISIT</p><h2 className="font-display text-4xl font-semibold">A little preparation</h2><p className="mt-3 leading-7 text-muted">Bring inspiration photos, your occasion date and any pieces you’d like to style together. Please confirm timing with the boutique before visiting.</p><Link to="/contact" className={textLink}>Contact the Boutique <Icon name="arrow" size={16} /></Link></div></aside>
  </section></>
}

function Custom() {
  return <><PageIntro label="BESPOKE AT PARIDHAN" heading="Your Vision. Our Craftsmanship." copy="Create a lehenga or sari that reflects your style, your story and the occasion you’re dressing for." />
    <section className={`${frame} py-12 sm:py-17`}><div className="mb-8"><Heading label="FROM IDEA TO FITTING">The Design Process</Heading></div><ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">{steps.map(([label, copy], i) => <li key={label} className="border-t border-[#b99a6f] pt-4"><span className="font-display text-4xl text-wine">0{i + 1}</span><h3 className="mt-1 font-display text-2xl font-bold">{label}</h3><p className="mt-1 text-sm leading-6 text-muted">{copy}</p></li>)}</ol></section>
    <Split image="custom-alt" alt="Blush custom lehenga with gold floral embroidery"><Heading label="THE FINER DETAILS" description="Personalize the neckline, sleeve length, skirt silhouette, drape, colours and embroidery. We’ll talk through the details together, including what suits your occasion and how you like an outfit to fit.">Distinctly yours.</Heading><Link to="/contact?intent=whatsapp" className={`${secondary} mt-5`}><Icon name="chat" /> WhatsApp Consultation</Link></Split>
    <section className={`${frame} py-12 sm:py-17`}><div className="mb-7"><Heading label="THE MOODBOARD">Design Inspiration</Heading></div><div className="grid grid-cols-3 gap-3 sm:gap-6">{['saree-alt', 'custom', 'detail'].map(image => <div key={image} className="aspect-[.8] overflow-hidden"><Photo name={image} alt="South Asian couture design inspiration" className="object-[50%_28%]" /></div>)}</div></section>
    <section className={`${frame} pb-14 sm:pb-20`}><RequestForm mode="custom" /></section>
  </>
}

function Story() {
  return <><PageIntro label="OUR STORY" heading="Crafting Elegance, One Outfit at a Time." copy="Paridhan is a Pokhara boutique for bridal wear, designer outfits and personal tailoring, with South Asian textile traditions at the heart of its approach." />
    <div className={`${frame} grid gap-8 py-12 sm:py-17`}>
      <Split image="atelier" alt="Editorial concept of the Paridhan atelier"><Heading label="THE BOUTIQUE" description="We believe choosing an outfit should feel as considered as wearing it. At Paridhan, you can explore the drape of a saree, the movement of a lehenga and the details that make a piece feel like your own.">A personal approach to occasion wear.</Heading></Split>
      <Split image="craft" alt="Artisan stitching gold work on burgundy fabric" reverse><Heading label="OUR PHILOSOPHY" description="We look to heritage for its embroidery, colour and drape, and to each client for the rest. Conversations about fit, comfort and personal style shape every bespoke design.">Rooted in tradition.<br /><em>Open to your ideas.</em></Heading><Link to="/custom" className={`${textLink} mt-4`}>Explore Custom Design <Icon name="arrow" size={17} /></Link></Split>
      <p className="text-sm text-muted">Atelier imagery is illustrative. Find real boutique photographs on <a className="font-semibold text-wine underline" href={facebook} target="_blank" rel="noreferrer">Facebook</a> and <a className="font-semibold text-wine underline" href={instagram} target="_blank" rel="noreferrer">Instagram</a>.</p>
    </div>
  </>
}

function Contact({ design, intent }: { design: string; intent: string }) {
  return <><PageIntro label="COME SAY NAMASTE" heading="Visit Paridhan" copy="Find us in Pokhara, Nepal. Reach out before you visit to discuss a design, arrange a fitting or plan a bridal consultation." />
    <section className={`${frame} grid items-start gap-7 py-10 sm:py-15 lg:grid-cols-2`}>
      <div className="grid gap-5">
        <div className="border border-line p-6"><h2 className="font-display text-4xl font-semibold">Boutique Information</h2><dl className="mt-4 grid gap-3 text-sm leading-6"><div><dt className="font-semibold text-wine">Location</dt><dd>Pokhara, Nepal</dd></div><div><dt className="font-semibold text-wine">Phone & WhatsApp</dt><dd>Verified contact number to be added.</dd></div><div><dt className="font-semibold text-wine">Business hours</dt><dd>Hours to be confirmed. Please message before visiting.</dd></div></dl>
          <div className="mt-4 flex flex-wrap gap-4"><a href={instagram} className={textLink} target="_blank" rel="noreferrer"><Icon name="insta" size={17} /> Instagram</a><a href={facebook} className={textLink} target="_blank" rel="noreferrer">Facebook <Icon name="arrow" size={16} /></a></div>
        </div>
        <div id="whatsapp" className={`scroll-mt-25 border p-6 ${intent === 'whatsapp' ? 'border-wine bg-blush' : 'border-line'}`}>
          <h2 className="flex items-center gap-3 font-display text-3xl font-semibold"><Icon name="chat" /> WhatsApp Enquiry</h2><p className="mt-2 text-sm leading-6 text-muted">WhatsApp isn’t connected in this preview. Use the enquiry form to preview your message, or contact Paridhan through its official Instagram page.</p><a className={textLink} href={instagram} target="_blank" rel="noreferrer">Message Paridhan <Icon name="arrow" size={16} /></a>
        </div>
        <div className="grid min-h-44 place-content-center justify-items-center gap-2 border border-line bg-[#efe5db] p-4 text-center"><Icon name="pin" size={28} /><p className="font-display text-3xl font-semibold">Pokhara, Nepal</p><p className="text-sm text-muted">Map placeholder · exact boutique pin to be confirmed</p><a className={textLink} href="https://www.google.com/maps/search/?api=1&query=Pokhara%2C%20Nepal" target="_blank" rel="noreferrer">View Pokhara on Google Maps <Icon name="arrow" size={15} /></a></div>
      </div>
      <div className={intent === 'enquiry' ? 'order-first lg:order-none' : ''}><RequestForm mode="contact" design={design} /></div>
    </section>
    <section className={`${frame} pb-14 sm:pb-20`}><div className="flex flex-col gap-4 border-y border-line bg-[#f3eae2] p-6 sm:flex-row sm:items-start sm:p-8"><div className="grid size-12 shrink-0 place-items-center border border-[#a98b62] text-wine"><Icon name="scan" size={26} /></div><div><p className={`${eyebrow} text-wine`}>IN-BOUTIQUE CONCEPT</p><h2 className="font-display text-4xl font-semibold">ChitraTap</h2><p className="mt-2 max-w-2xl leading-7 text-muted">A proposed QR and NFC stand for the boutique. Scan or tap to browse the catalogue, discover featured collections, enquire about a design, contact Paridhan or follow its social pages.</p><div className="mt-2 flex flex-wrap gap-x-5"><Link to="/collections" className={textLink}>Explore the Catalogue <Icon name="arrow" size={16} /></Link><Link to="/contact?intent=enquiry" className={textLink}>Design Enquiry <Icon name="arrow" size={16} /></Link></div></div></div></section>
  </>
}

function Footer() {
  return <footer className="bg-[#2d161c] text-ivory"><div className={`${frame} grid gap-9 py-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]`}>
    <div><Brand light /><p className="mt-4 max-w-xs text-sm leading-6 text-[#ecdbd6]">Bridal wear, designer sarees and bespoke tailoring, with a personal touch in Pokhara, Nepal.</p></div>
    <div><h2 className={`${eyebrow} mb-2 text-[#efd1a0]`}>EXPLORE</h2><nav aria-label="Footer navigation" className="flex max-w-sm flex-wrap gap-x-5">{nav.map(([label, to]) => <Link key={to} to={to} className="inline-flex min-h-11 items-center text-sm hover:underline">{label}</Link>)}</nav></div>
    <div><h2 className={`${eyebrow} mb-2 text-[#efd1a0]`}>FIND US</h2><p className="text-sm leading-7">Pokhara, Nepal · Visits by arrangement</p><div className="flex flex-wrap gap-x-5"><a className="inline-flex min-h-11 items-center text-sm hover:underline" href={instagram} target="_blank" rel="noreferrer">Instagram</a><a className="inline-flex min-h-11 items-center text-sm hover:underline" href={facebook} target="_blank" rel="noreferrer">Facebook</a></div></div>
  </div><div className="border-t border-[#60434b]"><div className={`${frame} flex flex-wrap justify-between gap-2 py-5 pr-22 text-sm text-[#ecdbd6] md:pr-[6.1%]`}><span>© {new Date().getFullYear()} Paridhan Boutique Pokhara</span><span>Bridal & Bespoke Couture</span></div></div></footer>
}

export default function App() {
  const [route, setRoute] = useState(window.location.hash.slice(1) || '/')
  const main = useRef<HTMLElement>(null)
  const previousRoute = useRef(route)
  const path = route.split('?')[0] || '/'
  const params = new URLSearchParams(route.split('?')[1])
  const design = params.get('design') || ''
  useEffect(() => {
    function changeRoute() { setRoute(window.location.hash.slice(1) || '/') }
    window.addEventListener('hashchange', changeRoute)
    return () => window.removeEventListener('hashchange', changeRoute)
  }, [])
  useEffect(() => {
    document.title = `${path === '/' ? 'Bridal & Bespoke Couture' : ({ '/collections': 'Collections', '/custom': 'Custom Design', '/booking': 'Appointments', '/story': 'Our Story', '/contact': 'Contact' } as Record<string,string>)[path] || designs.find(item => `/design/${item.id}` === path)?.name || 'Page not found'} | Paridhan Boutique Pokhara`
    window.scrollTo({ top: 0, behavior: 'instant' })
    if (previousRoute.current !== route) main.current?.focus({ preventScroll: true })
    previousRoute.current = route
  }, [path, route])
  const product = designs.find(item => path === `/design/${item.id}`)
  const view = path === '/' ? <Home /> : path === '/collections' ? <Collections initial={params.get('category') || ''} /> : path === '/custom' ? <Custom /> : path === '/booking' ? <Booking design={design} type={params.get('type') || ''} /> : path === '/story' ? <Story /> : path === '/contact' ? <Contact design={design} intent={params.get('intent') || ''} /> : product ? <Product item={product} /> : <><PageIntro label="PARIDHAN BOUTIQUE" heading="Page not found" copy="This page is no longer here. Explore the collection to find your next inspiration." /><div className={`${frame} py-8 text-center`}><Link to="/collections">Explore Collections</Link></div></>
  return <>
    <button type="button" className="fixed left-3 top-3 z-50 -translate-y-24 bg-wine px-4 py-3 text-white focus:translate-y-0" onClick={() => main.current?.focus()}>Skip to content</button>
    <Header path={path} route={route} />
    <main ref={main} tabIndex={-1} className="focus:outline-none"><Fragment key={route}>{view}</Fragment></main>
    <Footer />
    <Link to="/contact?intent=whatsapp" className="fixed bottom-4 right-4 z-30 inline-flex size-12 items-center justify-center rounded-full border border-[#f1dbc4] bg-wine text-ivory shadow-md hover:bg-[#471124] sm:bottom-6 sm:right-6 md:hidden"><Icon name="chat" size={22} /><span className="sr-only">WhatsApp enquiry information</span></Link>
  </>
}
