import { Link } from 'react-router-dom';
import { ArrowUpRight, AudioLines, Guitar, Mic2, RadioTower } from 'lucide-react';
import members from '../data/members.json';
import MemberCard from '../components/MemberCard.jsx';
import SectionHeading from '../components/SectionHeading.jsx';

const principles = [
  { icon: AudioLines, title: 'Honest sound', text: 'We start with a feeling and let the music find its own shape.' },
  { icon: Guitar, title: 'No fixed rules', text: 'Alternative rock is our home, but curiosity keeps the doors open.' },
  { icon: RadioTower, title: 'Made together', text: 'Every riff, rhythm and lyric carries a little piece of all of us.' },
];

export default function About() {
  return (
    <main className="page-shell">
      <section className="page-intro">
        <p className="eyebrow mb-4">WHO WE ARE</p>
        <h1 className="page-title">Four souls.<br /><span className="text-copper">One frequency.</span></h1>
        <p className="mt-5 max-w-2xl text-sm leading-7 text-muted sm:text-base">Manhosh is an independent band built around the belief that music can hold the things words sometimes cannot.</p>
      </section>
      <section className="mx-auto grid max-w-[1160px] gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1fr_1fr] md:items-center md:py-20 lg:px-12">
        <div className="relative aspect-[5/4] overflow-hidden border border-white/10 bg-[#151515]">
          <img src="/images/manhosh-hero.webp" alt="Manhosh band artwork on a brick wall" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-black/20" />
        </div>
        <div>
          <p className="eyebrow mb-4">OUR STORY</p>
          <h2 className="font-display text-3xl leading-tight text-white sm:text-4xl">We turn moments<br />into music.</h2>
          <p className="mt-6 text-sm leading-8 text-muted">Somewhere between late-night conversations, old records and the first loud chord, Manhosh found its sound. Our songs move between energy and introspection — sometimes rough around the edges, always personal.</p>
          <p className="mt-4 text-sm leading-8 text-muted">This site is our growing archive: the records we make, the lyrics behind them and the people who bring them to life. The names and details currently shown are placeholders, ready for your band's real information.</p>
          <Link to="/albums" className="text-link mt-7">Explore our music <ArrowUpRight size={16} /></Link>
        </div>
      </section>
      <section className="border-y border-white/10 bg-[#0d0d0d]">
        <div className="section-wrap">
          <SectionHeading eyebrow="WHAT GUIDES US" title="The things we believe." description="The small principles behind every rehearsal, recording and release." />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {principles.map(({ icon: Icon, title, text }, index) => <div key={title} className="border border-white/10 bg-[#111] p-7"><span className="mb-8 flex h-11 w-11 items-center justify-center border border-copper/30 text-copper"><Icon size={20} /></span><p className="eyebrow mb-3">0{index + 1}</p><h3 className="font-display text-xl text-white">{title}</h3><p className="mt-3 text-sm leading-7 text-muted">{text}</p></div>)}
          </div>
        </div>
      </section>
      <section id="members" className="section-wrap">
        <div className="mb-10"><SectionHeading eyebrow="THE LINE-UP" title="Meet the people." description="Update the sample names, portraits and roles in src/data/members.json." /></div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">{members.map((member) => <MemberCard key={member.id} member={member} />)}</div>
      </section>
    </main>
  );
}
