import { useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock3,
  ExternalLink,
  Facebook,
  Instagram,
  MapPin,
  Menu as MenuIcon,
  MessageCircle,
  Phone,
  Star,
  X,
} from 'lucide-react';

const ZOMATO_URL = 'https://www.zomato.com/ahmedabad/the-soraa-a-rooftop-restro-cafe-nikol';
const WHATSAPP_URL = 'https://wa.me/918401531539';
const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=502%2C+5th+Floor%2C+Akshar+Arcade%2C+Nikol%2C+Ahmedabad';
const INSTAGRAM_URL = 'https://www.instagram.com/';
const PHOTO_URL = 'https://b.zmtcdn.com/data/pictures/1/21589581/37f46eeba25045a9dfbab23613ba2e39.jpg';

const galleryItems = [
  { id: 1, category: 'Rooftop Views', label: 'Under the open Ahmedabad sky', position: 'center center', tone: 'warm' },
  { id: 2, category: 'Day & Night Ambience', label: 'A table for golden hour', position: '64% center', tone: 'amber' },
  { id: 3, category: 'Seating & Interiors', label: 'White lines, warm wood', position: '27% center', tone: 'cool' },
  { id: 4, category: 'Food', label: 'Made for the table', position: 'center 60%', tone: 'soft' },
  { id: 5, category: 'Drinks', label: 'Something to sip on', position: '72% center', tone: 'rose' },
  { id: 6, category: 'Rooftop Views', label: 'The city, from above', position: '42% 30%', tone: 'green' },
  { id: 7, category: 'Day & Night Ambience', label: 'When the lights come on', position: 'center bottom', tone: 'night' },
  { id: 8, category: 'Seating & Interiors', label: 'Find your favourite corner', position: '82% center', tone: 'neutral' },
];

const menuGroups = [
  { name: 'North Indian', detail: 'Familiar comfort, served for sharing', category: 'Food' },
  { name: 'Chinese', detail: 'Wok-tossed favourites and easy plates', category: 'Food' },
  { name: 'Italian', detail: 'Casual plates for unhurried evenings', category: 'Food' },
  { name: 'Biryani', detail: 'A fragrant centrepiece for the table', category: 'Food' },
  { name: 'Shakes', detail: 'Cold, creamy and made for long lunches', category: 'Beverages' },
  { name: 'Coffee', detail: 'A little lift, whenever you need it', category: 'Beverages' },
  { name: 'Beverages', detail: 'Easy sips for every kind of plan', category: 'Beverages' },
];

function isRestaurantOpen() {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  return currentMinutes >= 11 * 60 && currentMinutes < 23 * 60 + 30;
}

function Brand() {
  return (
    <a className="soraa-brand" href="#top" aria-label="The Soraa home">
      <span className="brand-sun" aria-hidden="true" />
      <span><b>THE</b><strong>SORAA</strong></span>
    </a>
  );
}

function ActionLink({ href, children, variant = 'solid', icon }: { href: string; children: ReactNode; variant?: 'solid' | 'ghost' | 'light'; icon?: ReactNode }) {
  return (
    <a className={`action-link action-${variant}`} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined}>
      {children}
      {icon}
    </a>
  );
}

function Photo({ item, className = '' }: { item: (typeof galleryItems)[number]; className?: string }) {
  return (
    <div className={`restaurant-photo photo-${item.tone} ${className}`}>
      <img src={PHOTO_URL} alt={item.label} style={{ objectPosition: item.position }} />
      <span className="photo-wash" />
    </div>
  );
}

function SectionHeading({ eyebrow, title, copy, light = false }: { eyebrow: string; title: string; copy?: string; light?: boolean }) {
  return (
    <div className={`section-heading ${light ? 'heading-light' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {copy && <p className="heading-copy">{copy}</p>}
    </div>
  );
}

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [galleryFilter, setGalleryFilter] = useState('All Photos');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [menuFilter, setMenuFilter] = useState('All');
  const [open, setOpen] = useState(isRestaurantOpen);
  const galleryFilters = ['All Photos', 'Rooftop Views', 'Day & Night Ambience', 'Seating & Interiors', 'Food', 'Drinks'];
  const filteredGallery = useMemo(() => galleryFilter === 'All Photos' ? galleryItems : galleryItems.filter((item) => item.category === galleryFilter), [galleryFilter]);
  const filteredMenu = useMemo(() => menuFilter === 'All' ? menuGroups : menuGroups.filter((group) => group.category === menuFilter), [menuFilter]);

  useEffect(() => {
    const timer = window.setInterval(() => setOpen(isRestaurantOpen()), 60000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxIndex(null);
      if (lightboxIndex === null) return;
      if (event.key === 'ArrowRight') setLightboxIndex((index) => index === null ? null : (index + 1) % filteredGallery.length);
      if (event.key === 'ArrowLeft') setLightboxIndex((index) => index === null ? null : (index - 1 + filteredGallery.length) % filteredGallery.length);
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = lightboxIndex !== null ? 'hidden' : '';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [filteredGallery.length, lightboxIndex]);

  const activePhoto = lightboxIndex === null ? null : filteredGallery[lightboxIndex];
  const moveLightbox = (direction: number) => setLightboxIndex((index) => index === null ? null : (index + direction + filteredGallery.length) % filteredGallery.length);

  const closeMobileNav = () => setMobileOpen(false);

  return (
    <div id="top" className="soraa-site">
      <header className="soraa-header">
        <div className="soraa-container nav-inner">
          <Brand />
          <button className="nav-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle navigation">{mobileOpen ? <X size={22} /> : <MenuIcon size={22} />}</button>
          <nav className={`soraa-nav ${mobileOpen ? 'nav-open' : ''}`}>
            <a href="#story" onClick={closeMobileNav}>Our story</a>
            <a href="#menu" onClick={closeMobileNav}>Menu</a>
            <a href="#gallery" onClick={closeMobileNav}>Gallery</a>
            <a href="#visit" onClick={closeMobileNav}>Visit us</a>
            <ActionLink href={ZOMATO_URL} icon={<ArrowRight size={15} />}>Order online</ActionLink>
          </nav>
        </div>
      </header>

      <main>
        <section className="soraa-hero">
          <div className="hero-photo"><img src={PHOTO_URL} alt="The Soraa rooftop restaurant in Ahmedabad" /><span className="hero-photo-caption">Actual space / Nikol, Ahmedabad</span></div>
          <div className="hero-panel soraa-container">
            <div className="hero-kicker"><span className={open ? 'open-dot' : 'open-dot closed'} /> {open ? 'Open today · 11:00 am — 11:30 pm' : 'Closed now · Opens at 11:00 am'}</div>
            <p className="hero-overline">The Soraa <span>—</span> rooftop restro cafe</p>
            <h1>Above the city,<br /><em>under the sky.</em></h1>
            <p className="hero-description">A bright, open-air dining room in Nikol, Ahmedabad. Come for the view, stay for the easy kind of evening.</p>
            <div className="hero-actions"><ActionLink href="#menu" icon={<ArrowRight size={16} />}>Explore menu</ActionLink><ActionLink href="#gallery" variant="light" icon={<ArrowRight size={16} />}>Discover our space</ActionLink></div>
            <div className="hero-location"><MapPin size={15} /><span>Akshar Arcade · 5th floor · Nikol</span></div>
          </div>
          <span className="hero-index">01 / 09</span>
        </section>

        <section id="story" className="story-section soraa-container soraa-section">
          <div className="story-intro"><p className="eyebrow">A different kind of dining room</p><h2>Space to pause.<br /><em>Room to linger.</em></h2></div>
          <div className="story-copy"><p>There is something about being up here. The day feels lighter, the city feels farther away, and every table becomes an invitation to stay a little longer.</p><p>The Soraa brings together bright rooftop architecture, good food, and the warm ease of a place that is ready for any plan — from a late lunch to a long dinner under the lights.</p><a className="inline-link" href="#visit">Plan your visit <ArrowRight size={15} /></a></div>
          <div className="story-rule"><span>Designed for daylight</span><span className="rule-line" /><span>Made for evenings</span></div>
        </section>

        <section className="experience-section">
          <div className="soraa-container experience-grid">
            <div className="experience-image"><Photo item={galleryItems[2]} /><span className="image-note">01 <i>geometric shade / soft light</i></span></div>
            <div className="experience-copy"><p className="eyebrow">The rooftop experience</p><h2>White walls.<br />Green corners.<br /><em>Pink in bloom.</em></h2><p>Our rooftop is built around the things that make a good evening feel effortless: open air, natural wood, white chairs, and a little bougainvillea spilling into the frame.</p><div className="experience-stats"><div><strong>5th</strong><span>floor views</span></div><div><strong>Open</strong><span>air dining</span></div><div><strong>All day</strong><span>easy plans</span></div></div></div>
          </div>
        </section>

        <section className="food-section soraa-container soraa-section">
          <div className="food-heading"><SectionHeading eyebrow="At the table" title="Come hungry." copy="A broad, easy-going menu for different appetites and longer conversations. Explore the current selection on Zomato." /><ActionLink href={ZOMATO_URL} variant="ghost" icon={<ExternalLink size={14} />}>View menu on Zomato</ActionLink></div>
          <div className="food-editorial">
            <div className="food-feature"><Photo item={galleryItems[3]} /><div className="food-feature-label"><span>Food</span><strong>Made for sharing.</strong></div></div>
            <div className="food-list"><p className="food-list-note">What you will find</p>{['North Indian', 'Chinese', 'Italian', 'Biryani', 'Shakes & coffee'].map((item, index) => <div className="food-list-row" key={item}><span>0{index + 1}</span><strong>{item}</strong><ArrowRight size={16} /></div>)}</div>
          </div>
        </section>

        <section id="gallery" className="gallery-section soraa-section">
          <div className="soraa-container"><SectionHeading eyebrow="The Soraa in frames" title="Look around." copy="A rooftop made for changing light, open skies, and the kind of details you notice when you are not in a hurry." /><div className="gallery-filters" role="tablist" aria-label="Gallery categories">{galleryFilters.map((filter) => <button key={filter} className={galleryFilter === filter ? 'filter-active' : ''} onClick={() => { setGalleryFilter(filter); setLightboxIndex(null); }} role="tab" aria-selected={galleryFilter === filter}>{filter}</button>)}</div><div className="gallery-editorial">{filteredGallery.map((item, index) => <button key={item.id} className={`gallery-card gallery-card-${index + 1}`} onClick={() => setLightboxIndex(index)} aria-label={`Open ${item.label}`}><Photo item={item} /><span className="gallery-label"><small>{item.category}</small>{item.label}</span></button>)}</div></div>
        </section>

        <section id="menu" className="menu-section soraa-container soraa-section">
          <div className="menu-heading"><SectionHeading eyebrow="The menu" title="Choose your mood." copy="Food and beverages across familiar favourites and easy-going crowd pleasers. For the latest menu, availability and pricing, visit our Zomato listing." /><ActionLink href={ZOMATO_URL} icon={<ArrowRight size={15} />}>See current menu</ActionLink></div>
          <div className="menu-tabs" role="tablist" aria-label="Menu type"><button className={menuFilter === 'All' ? 'menu-tab-active' : ''} onClick={() => setMenuFilter('All')}>Everything</button><button className={menuFilter === 'Food' ? 'menu-tab-active' : ''} onClick={() => setMenuFilter('Food')}>Food</button><button className={menuFilter === 'Beverages' ? 'menu-tab-active' : ''} onClick={() => setMenuFilter('Beverages')}>Beverages</button></div>
          <div className="menu-directory">{filteredMenu.map((group) => <div className="menu-directory-row" key={group.name}><span className="menu-index">—</span><div><h3>{group.name}</h3><p>{group.detail}</p></div><span className="menu-type">{group.category}</span><ArrowRight size={17} /></div>)}</div>
        </section>

        <section className="quote-section"><div className="soraa-container quote-inner"><span className="quote-symbol">“</span><blockquote>A rooftop that makes an ordinary plan feel like a good one.</blockquote><div className="quote-meta"><span className="stars"><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /></span><span>For the view, the atmosphere, and the unhurried pace.</span></div></div></section>

        <section id="visit" className="visit-section soraa-container soraa-section"><div className="visit-copy"><SectionHeading eyebrow="Come up" title="See you on the 5th floor." copy="Find The Soraa at Akshar Arcade, opposite Shyam Villa 2 in Nikol. There is a table with your name on it — or at least a good view waiting." /><div className="visit-actions"><ActionLink href={MAPS_URL} variant="ghost" icon={<ArrowRight size={15} />}>Get directions</ActionLink><ActionLink href={WHATSAPP_URL} variant="solid" icon={<MessageCircle size={16} />}>WhatsApp us</ActionLink></div></div><div className="visit-card"><div className="visit-card-top"><span className={open ? 'open-dot' : 'open-dot closed'} /> <strong>{open ? 'Open now' : 'Closed now'}</strong><span>{open ? 'until 11:30 pm' : 'opens at 11:00 am'}</span></div><div className="visit-detail"><MapPin size={18} /><div><strong>502, 5th Floor, Akshar Arcade</strong><span>Opposite Shyam Villa 2, Nikol,<br />Ahmedabad, Gujarat</span></div></div><div className="visit-detail"><Clock3 size={18} /><div><strong>Every day</strong><span>11:00 am — 11:30 pm</span></div></div><div className="visit-detail"><Phone size={18} /><div><strong>+91 84015 31539</strong><span>Call for reservations & enquiries</span></div></div><a className="map-link" href={MAPS_URL} target="_blank" rel="noreferrer">Open in Google Maps <ArrowRight size={15} /></a></div></section>
      </main>

      <footer className="soraa-footer"><div className="soraa-container footer-main"><div><Brand /><p>Open-air dining,<br />above the everyday.</p></div><div className="footer-column"><span>Explore</span><a href="#story">Our story</a><a href="#menu">Menu</a><a href="#gallery">Gallery</a><a href="#visit">Visit us</a></div><div className="footer-column"><span>Connect</span><a href={ZOMATO_URL} target="_blank" rel="noreferrer">Zomato <ExternalLink size={12} /></a><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram <Instagram size={12} /></a><a href={WHATSAPP_URL} target="_blank" rel="noreferrer">WhatsApp <MessageCircle size={12} /></a></div><div className="footer-book"><p>Planning a table?</p><ActionLink href={ZOMATO_URL} variant="light" icon={<CalendarDays size={15} />}>Book / order online</ActionLink></div></div><div className="soraa-container footer-bottom"><span>© 2024 The Soraa, Ahmedabad</span><span>Good food. Open skies.</span><div><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={16} /></a><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={16} /></a></div></div></footer>

      <a className="floating-whatsapp" href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="WhatsApp The Soraa"><MessageCircle size={21} /></a>

      {activePhoto && <div className="soraa-lightbox" role="dialog" aria-modal="true" aria-label={activePhoto.label} onClick={() => setLightboxIndex(null)}><button className="lightbox-close" onClick={() => setLightboxIndex(null)} aria-label="Close gallery"><X size={23} /></button><button className="lightbox-control lightbox-prev" onClick={(event) => { event.stopPropagation(); moveLightbox(-1); }} aria-label="Previous photo"><ChevronLeft size={25} /></button><div className="lightbox-frame" onClick={(event) => event.stopPropagation()}><Photo item={activePhoto} /><div className="lightbox-caption"><small>{activePhoto.category} / {String((lightboxIndex ?? 0) + 1).padStart(2, '0')} of {String(filteredGallery.length).padStart(2, '0')}</small><h2>{activePhoto.label}</h2></div></div><button className="lightbox-control lightbox-next" onClick={(event) => { event.stopPropagation(); moveLightbox(1); }} aria-label="Next photo"><ChevronRight size={25} /></button></div>}
    </div>
  );
}

export default App;
