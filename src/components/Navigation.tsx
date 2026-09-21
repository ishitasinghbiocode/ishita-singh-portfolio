import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'INTRO', href: '#intro' },
  { label: 'ABOUT', href: '#about' },
  { label: 'EDUCATION', href: '#education' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'RESEARCH', href: '#research' },
  { label: 'VOLUNTEER', href: '#volunteer' },
  { label: 'SKILLS', href: '#skills' },
  { label: 'CONTACT', href: '#contact' },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('intro');
  const indicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);

      // Determine active section
      const sections = NAV_ITEMS.map((item) => {
        const el = document.querySelector(item.href);
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        return { id: item.href.slice(1), top: rect.top };
      }).filter(Boolean) as { id: string; top: number }[];

      const current = sections.find((s) => s.top > -100) ?? sections[sections.length - 1];
      if (current) setActiveSection(current.id);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
          scrolled
            ? 'bg-navy/85 backdrop-blur-xl border-b border-cyan-faint'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <nav className="mx-auto max-w-9xl px-6 lg:px-12 h-16 flex items-center justify-between">
          {/* Logo / monogram */}
          <a
            href="#intro"
            onClick={(e) => handleNavClick(e, '#intro')}
            className="font-display text-sm tracking-widest text-warm-white flex items-center gap-2 group"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 border border-cyan/30 rounded-sm text-cyan font-mono text-xs transition-smooth group-hover:border-cyan group-hover:bg-cyan/5">
              IS
            </span>
            <span className="hidden sm:inline text-warm-white-dim group-hover:text-warm-white transition-smooth">
              ISHITA SINGH
            </span>
          </a>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative px-3 py-2 font-mono text-[10px] tracking-wider transition-smooth ${
                    activeSection === item.href.slice(1)
                      ? 'text-cyan'
                      : 'text-warm-white-muted hover:text-warm-white'
                  }`}
                >
                  {item.label}
                  {activeSection === item.href.slice(1) && (
                    <span className="absolute bottom-0 left-3 right-3 h-px bg-cyan transition-smooth" />
                  )}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-warm-white p-2 -mr-2"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-smooth ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="absolute inset-0 bg-navy/95 backdrop-blur-xl" onClick={() => setMenuOpen(false)} />
        <nav className="relative flex flex-col items-center justify-center h-full gap-6 pt-16">
          {NAV_ITEMS.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className={`font-display text-2xl tracking-wide transition-smooth ${
                activeSection === item.href.slice(1) ? 'text-cyan' : 'text-warm-white-dim'
              }`}
              style={{
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? 'translateY(0)' : 'translateY(20px)',
                transition: `opacity 0.4s ease ${i * 60}ms, transform 0.4s ease ${i * 60}ms`,
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
}
