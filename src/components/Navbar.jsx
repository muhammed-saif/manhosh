import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ChevronDown, ArrowUpRight } from 'lucide-react';
import Brand from './Brand.jsx';

const links = [
  { label: 'Home', to: '/' },
  { label: 'Albums', to: '/albums' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenus = () => { setMobileOpen(false); setMenuOpen(false); };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/65 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Brand onClick={closeMenus} />

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}>
              {link.label}
            </NavLink>
          ))}
          <div className="relative">
            <button type="button" onClick={() => setMenuOpen((value) => !value)} className={`nav-link inline-flex items-center gap-2 ${menuOpen ? 'text-copper' : ''}`} aria-expanded={menuOpen}>
              Menu <ChevronDown size={14} className={`transition-transform ${menuOpen ? 'rotate-180' : ''}`} />
            </button>
            {menuOpen && (
              <div className="absolute right-0 top-10 w-56 border border-white/10 bg-[#111] p-2 shadow-2xl">
                <Link onClick={closeMenus} to="/#members" className="menu-item">Meet the band <ArrowUpRight size={14} /></Link>
                <Link onClick={closeMenus} to="/albums" className="menu-item">Discography <ArrowUpRight size={14} /></Link>
                <Link onClick={closeMenus} to="/contact" className="menu-item">Work with us <ArrowUpRight size={14} /></Link>
              </div>
            )}
          </div>
        </nav>

        <button type="button" className="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-white md:hidden" onClick={() => setMobileOpen((value) => !value)} aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen}>
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {mobileOpen && (
        <nav className="border-t border-white/10 bg-[#090909] px-5 py-4 md:hidden" aria-label="Mobile navigation">
          <div className="mx-auto flex max-w-[1440px] flex-col">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.to === '/'} onClick={closeMenus} className={({ isActive }) => `mobile-nav-link ${isActive ? 'text-copper' : ''}`}>
                {link.label}
              </NavLink>
            ))}
            <Link to="/#members" onClick={closeMenus} className="mobile-nav-link text-muted">Meet the band</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
