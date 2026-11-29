import { useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Clock3,
  Coffee,
  ExternalLink,
  Facebook,
  Flame,
  Instagram,
  Leaf,
  MapPin,
  Menu as MenuIcon,
  MessageCircle,
  Phone,
  Plus,
  Star,
  X,
} from 'lucide-react';

const ORDER_URL = 'https://www.swiggy.com/';
const WHATSAPP_URL = 'https://wa.me/919876543210';
const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Chai+Kothi+Bengaluru';
const INSTAGRAM_URL = 'https://www.instagram.com/';

const menuItems = [
  { name: 'Masala Chai', category: 'Chai', description: 'Assam tea, ginger, cardamom, house spices', price: '₹160', tag: 'Veg', spice: 2, art: 'chai' },
  { name: 'Cardamom Latte', category: 'Coffee', description: 'Double espresso, cardamom, steamed milk', price: '₹220', tag: 'Veg', spice: 0, art: 'latte' },
  { name: 'Saffron Kahwa', category: 'Chai', description: 'Kashmiri green tea, saffron, almond', price: '₹190', tag: 'Veg', spice: 1, art: 'kahwa' },
  { name: 'Paneer Kathi Roll', category: 'Mains', description: 'Charred paneer, roomali roti, mint chutney', price: '₹280', tag: 'Veg', spice: 2, art: 'roll' },
  { name: 'Irani Bun Maska', category: 'Snacks', description: 'Toasted milk bun, cultured butter, sea salt', price: '₹150', tag: 'Veg', spice: 0, art: 'bun' },
  { name: 'Gunpowder Fries', category: 'Snacks', description: 'Crisp fries, podi dust, curry leaf aioli', price: '₹210', tag: 'Veg', spice: 3, art: 'fries' },
  { name: 'Rose Falooda', category: 'Desserts', description: 'Rose milk, basil seeds, vermicelli, kulfi', price: '₹240', tag: 'Veg', spice: 0, art: 'falooda' },
  { name: 'Gur & Sea Salt Cake', category: 'Desserts', description: 'Jaggery sponge, caramel, whipped cream', price: '₹230', tag: 'Veg', spice: 0, art: 'cake' },
];

const galleryItems = [
  { label: 'The long table', type: 'interior', className: 'scene-table' },
  { label: 'Cardamom latte', type: 'food', className: 'scene-latte' },
  { label: 'A little afternoon', type: 'interior', className: 'scene-window' },
  { label: 'Masala chai', type: 'food', className: 'scene-masala' },
  { label: 'Fresh from the oven', type: 'food', className: 'scene-pastry' },
];

const instagramPosts = [
  { className: 'scene-instagram-1', label: 'Sunday slow mornings' },
  { className: 'scene-instagram-2', label: 'Chai for the table' },
  { className: 'scene-instagram-3', label: 'Our kind of comfort' },
  { className: 'scene-instagram-4', label: 'Fresh batch, always' },
  { className: 'scene-instagram-5', label: 'Meet me at Kothi' },
];

function isCafeOpen() {
  const hour = new Date().getHours();
  return hour >= 8 && hour < 22;
}

function Scene({ className, children }: { className: string; children?: ReactNode }) {
  return <div className={`scene ${className}`}>{children}</div>;
}

function Logo() {
  return (
    <a href="#top" className="brand" aria-label="Chai Kothi home">
      <span className="brand-mark"><Coffee size={17} strokeWidth={2.2} /></span>
      <span>chai <em>kothi</em></span>
    </a>
  );
}

function ButtonLink({ href, children, variant = 'primary', icon }: { href: string; children: ReactNode; variant?: 'primary' | 'outline'; icon?: ReactNode }) {
  return (
    <a className={`button ${variant === 'outline' ? 'button-outline' : ''}`} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined}>
      {children}
      {icon}
    </a>
  );
}

function SectionIntro({ eyebrow, title, copy, action }: { eyebrow: string; title: string; copy?: string; action?: ReactNode }) {
  return (
    <div className="section-intro">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {copy && <p className="section-copy">{copy}</p>}
      {action}
    </div>
  );
}

function SpiceLevel({ level }: { level: number }) {
  if (!level) return null;
  return <span className="spice" aria-label={`${level} out of 3 spice level`}><Flame size={12} fill="currentColor" /> {Array.from({ length: level }).map((_, index) => <span key={index}>•</span>)}</span>;
}

function MenuCard({ item }: { item: (typeof menuItems)[number] }) {
  return (
    <article className="menu-card">
      <Scene className={`menu-art scene-${item.art}`} />
      <div className="menu-card-content">
        <div className="menu-card-topline">
          <span className="menu-tag"><Leaf size={12} /> {item.tag}</span>
          <SpiceLevel level={item.spice} />
        </div>
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        <div className="menu-card-bottom">
          <strong>{item.price}</strong>
          <button aria-label={`Add ${item.name} to order`} className="add-button"><Plus size={15} /></button>
        </div>
      </div>
    </article>
  );
}

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('Chai');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [open, setOpen] = useState(isCafeOpen);
  const categories = ['Chai', 'Coffee', 'Snacks', 'Mains', 'Desserts'];
  const filteredMenu = useMemo(() => menuItems.filter((item) => item.category === activeCategory), [activeCategory]);

  useEffect(() => {
    const interval = window.setInterval(() => setOpen(isCafeOpen()), 60000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    document.body.style.overflow = lightboxIndex !== null ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [lightboxIndex]);

  const goToGalleryItem = (direction: number) => {
    setLightboxIndex((current) => {
      if (current === null) return null;
      return (current + direction + galleryItems.length) % galleryItems.length;
    });
  };

  return (
    <div id="top" className="site-shell">
      <header className="site-header">
        <div className="container nav-wrap">
          <Logo />
          <button className="mobile-nav-toggle" aria-label="Toggle navigation" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={22} /> : <MenuIcon size={22} />}
          </button>
          <nav className={`main-nav ${mobileMenuOpen ? 'is-open' : ''}`}>
            <a href="#menu" onClick={() => setMobileMenuOpen(false)}>Menu</a>
            <a href="#story" onClick={() => setMobileMenuOpen(false)}>Our story</a>
            <a href="#gallery" onClick={() => setMobileMenuOpen(false)}>Gallery</a>
            <a href="#visit" onClick={() => setMobileMenuOpen(false)}>Visit us</a>
            <ButtonLink href={ORDER_URL}>Order online <ArrowRight size={15} /></ButtonLink>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero container">
          <div className="hero-copy">
            <div className="status-pill"><span className={open ? 'status-dot' : 'status-dot closed'} /> {open ? 'Open today until 10 pm' : 'Closed right now · Opens at 8 am'}</div>
            <h1>Your daily cup <span>of comfort.</span></h1>
            <p className="hero-lead">A modern Indian cafe for slow mornings, long conversations and food that feels like home.</p>
            <div className="hero-actions">
              <ButtonLink href={ORDER_URL} icon={<ArrowRight size={16} />}>Order online</ButtonLink>
              <ButtonLink href={WHATSAPP_URL} variant="outline" icon={<MessageCircle size={17} />}>WhatsApp us</ButtonLink>
            </div>
            <div className="hero-note"><Star size={14} fill="currentColor" /> Loved by 2,000+ chai people in Bengaluru</div>
          </div>
          <div className="hero-visual-wrap">
            <div className="hero-visual">
              <Scene className="scene-hero" />
              <div className="hero-sticker"><span>Slow</span><span>down</span><span>&amp; sip</span></div>
              <div className="hero-caption"><span>01</span><span>Made with a little more time</span></div>
            </div>
            <div className="floating-note"><Coffee size={16} /><span>First things first.<br /><strong>Chai?</strong></span></div>
          </div>
        </section>

        <section className="marquee-band" aria-label="Cafe highlights">
          <div className="marquee-track"><span>chai & conversation</span><i>✦</i><span>small plates, big comfort</span><i>✦</i><span>made fresh every day</span><i>✦</i><span>chai & conversation</span><i>✦</i><span>small plates, big comfort</span></div>
        </section>

        <section id="story" className="story-section container section-pad">
          <div className="story-visual"><Scene className="scene-story"><span className="story-stamp">EST.<br />2021</span></Scene></div>
          <div className="story-copy">
            <p className="eyebrow">The Kothi way</p>
            <h2>A little bit of home, wherever you are.</h2>
            <p>Chai Kothi started with a simple idea: the best part of any day is the pause in between. We bring the warmth of Indian kitchens, the ease of a neighbourhood hangout, and a menu made for sharing.</p>
            <p>Come as you are. Stay for one more cup.</p>
            <a className="text-link" href="#visit">Our story <ArrowRight size={16} /></a>
          </div>
        </section>

        <section id="menu" className="menu-section section-pad">
          <div className="container">
            <SectionIntro eyebrow="Something for every mood" title="The good stuff." copy="From a familiar masala chai to plates with a little twist. Everything is made to order, and meant to be enjoyed slowly." action={<a href="#full-menu" className="text-link desktop-link">View full menu <ArrowRight size={16} /></a>} />
            <div className="category-tabs" role="tablist" aria-label="Menu categories">
              {categories.map((category) => <button key={category} className={activeCategory === category ? 'active' : ''} onClick={() => setActiveCategory(category)} role="tab" aria-selected={activeCategory === category}>{category}</button>)}
            </div>
            <div className="menu-grid">
              {filteredMenu.map((item) => <MenuCard key={item.name} item={item} />)}
            </div>
            <a href="#full-menu" className="text-link mobile-link">View full menu <ArrowRight size={16} /></a>
          </div>
        </section>

        <section id="full-menu" className="full-menu-section container section-pad">
          <div className="full-menu-header"><div><p className="eyebrow">The full menu</p><h2>Take your pick.</h2></div><span className="menu-annotation">Fresh from our kitchen<br />every single day</span></div>
          <div className="full-menu-list">
            {menuItems.map((item, index) => <div className="full-menu-row" key={item.name}><span className="row-number">0{index + 1}</span><div><h3>{item.name}</h3><p>{item.description}</p></div><span className="row-category">{item.category}</span><strong>{item.price}</strong></div>)}
          </div>
        </section>

        <section id="gallery" className="gallery-section section-pad">
          <div className="container">
            <SectionIntro eyebrow="A peek inside" title="Come for the chai. Stay for the feeling." action={<a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="text-link desktop-link">@chaikothi <ExternalLink size={14} /></a>} />
            <div className="gallery-grid">
              {galleryItems.map((item, index) => <button className={`gallery-tile ${index === 0 ? 'gallery-large' : ''}`} key={item.label} onClick={() => setLightboxIndex(index)} aria-label={`View ${item.label}`}><Scene className={item.className} /><span>{item.label}</span></button>)}
            </div>
          </div>
        </section>

        <section className="testimonial-section container section-pad">
          <div className="quote-mark">“</div>
          <blockquote>It feels like the kind of place you hope to find in every new city. The chai is excellent, but the warmth is what keeps me coming back.</blockquote>
          <div className="reviewer"><span className="review-avatar">A</span><span><strong>Ananya R.</strong><small>Regular since day one</small></span><span className="stars"><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /></span></div>
        </section>

        <section className="instagram-section">
          <div className="container instagram-heading"><div><p className="eyebrow">On the gram</p><h2>Pull up a chair.</h2></div><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="social-link"><Instagram size={16} /> Follow @chaikothi</a></div>
          <div className="instagram-grid">{instagramPosts.map((post) => <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" key={post.label} aria-label={post.label}><Scene className={post.className} /></a>)}</div>
        </section>

        <section id="visit" className="visit-section container section-pad">
          <div className="visit-copy"><p className="eyebrow">Find your way here</p><h2>Your table is waiting.</h2><p>Drop in for a morning chai, an after-work snack, or the long, unplanned evening that starts with “just one more.”</p><ButtonLink href={MAPS_URL} variant="outline" icon={<ArrowRight size={16} />}>Get directions</ButtonLink></div>
          <div className="visit-details"><div className="detail-block"><MapPin size={20} /><div><strong>12, 1st Cross, Indiranagar</strong><span>Bengaluru, Karnataka 560038</span></div></div><div className="detail-block"><Clock3 size={20} /><div><strong>Open every day</strong><span>8:00 am – 10:00 pm</span></div></div><div className="detail-block"><Phone size={20} /><div><strong>+91 98765 43210</strong><span>Call for reservations</span></div></div></div>
        </section>
      </main>

      <footer className="site-footer"><div className="container footer-top"><div><Logo /><p>Good chai. Good company.<br />Good reasons to stay a while.</p></div><div className="footer-links"><div><span>Explore</span><a href="#menu">Menu</a><a href="#story">Our story</a><a href="#gallery">Gallery</a></div><div><span>Say hello</span><a href={WHATSAPP_URL} target="_blank" rel="noreferrer">WhatsApp</a><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram</a><a href={MAPS_URL} target="_blank" rel="noreferrer">Find us</a></div></div><div className="footer-social"><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18} /></a><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={18} /></a></div></div><div className="container footer-bottom"><span>© 2024 Chai Kothi</span><span>Made for lingering.</span><span>Privacy · Terms</span></div></footer>

      <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="floating-whatsapp" aria-label="Chat with Chai Kothi on WhatsApp"><MessageCircle size={21} /></a>

      {lightboxIndex !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label={galleryItems[lightboxIndex].label} onClick={() => setLightboxIndex(null)}><button className="lightbox-close" onClick={() => setLightboxIndex(null)} aria-label="Close gallery"><X size={24} /></button><button className="lightbox-arrow left" onClick={(event) => { event.stopPropagation(); goToGalleryItem(-1); }} aria-label="Previous photo"><ChevronDown size={24} /></button><div className="lightbox-content" onClick={(event) => event.stopPropagation()}><Scene className={galleryItems[lightboxIndex].className} /><div><p className="eyebrow">Chai Kothi / 0{lightboxIndex + 1}</p><h2>{galleryItems[lightboxIndex].label}</h2></div></div><button className="lightbox-arrow right" onClick={(event) => { event.stopPropagation(); goToGalleryItem(1); }} aria-label="Next photo"><ChevronDown size={24} /></button></div>}
    </div>
  );
}

export default App;
