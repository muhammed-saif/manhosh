import { Link } from 'react-router-dom';
import { Instagram, Facebook, Youtube, ArrowUpRight, Mail } from 'lucide-react';
import Brand from './Brand.jsx';

const socials = [
  { label: 'YouTube', href: 'https://youtube.com/', icon: Youtube },
  { label: 'Instagram', href: 'https://www.instagram.com/manhosh_03_00/', icon: Instagram },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61597694464362https://facebook.com/', icon: Facebook },
  { label: 'Email', href: 'official@manhosh.band', icon: Mail },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070707]">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr] lg:px-12 lg:py-16">
        <div>
          <Brand />
          <p className="mt-5 max-w-sm text-sm leading-7 text-muted">A little noise, a little truth. Manhosh is a band built on stories, riffs and the moments that stay with us.</p>
        </div>
        <div>
          <p className="eyebrow mb-5">EXPLORE</p>
          <div className="flex flex-col items-start gap-3 text-sm text-white/70">
            <Link className="footer-link" to="/albums">Discography</Link>
            <Link className="footer-link" to="/about">About the band</Link>
            <Link className="footer-link" to="/contact">Contact & bookings</Link>
          </div>
        </div>
        <div>
          <p className="eyebrow mb-5">FOLLOW THE SOUND</p>
          <div className="flex flex-wrap gap-2">
            {socials.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="social-icon"><Icon size={17} /></a>
            ))}
          </div>
          <a href="official@manhosh.band" className="mt-5 inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-copper">official@manhosh.band<ArrowUpRight size={14} /></a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-5 py-5 text-[11px] uppercase tracking-[0.16em] text-white/35 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
          <span>© {new Date().getFullYear()} Manhosh. All sounds reserved.</span>
          <span>Made of noise & memories.</span>
        </div>
      </div>
    </footer>
  );
}
