import { ArrowUpRight, Facebook, Instagram, Mail, Youtube, Send } from 'lucide-react';
import members from '../data/members.json';
import SectionHeading from '../components/SectionHeading.jsx';

const channels = [
  { name: 'YouTube', handle: '@manhoshband', detail: 'Music videos & live sessions', href: 'https://youtube.com/', icon: Youtube },
  { name: 'Facebook', handle: 'Manhosh', detail: 'News, updates & announcements', href: 'https://www.facebook.com/profile.php?id=61597694464362https://facebook.com/', icon: Facebook },
  { name: 'Instagram', handle: '@manhosh.band', detail: 'Behind the scenes & moments', href: 'https://www.instagram.com/manhosh_03_00/', icon: Instagram },
  { name: 'Email', handle: 'official@manhosh.band', detail: 'Bookings, press & collaborations', href: 'official@manhosh.band', icon: Mail },
];

export default function Contact() {
  return (
    <main className="page-shell">
      <section className="page-intro">
        <p className="eyebrow mb-4">LET'S START A CONVERSATION</p>
        <h1 className="page-title">Say hello.<br /><span className="text-copper">We are listening.</span></h1>
        <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base">For bookings, collaborations, press enquiries or just a note about a song — find us through any of these channels.</p>
      </section>
      <section className="section-wrap pt-4">
        <SectionHeading eyebrow="FIND US OUT THERE" title="Connect with Manhosh." description="The social handles and email below are demo details. Replace them with your official links before publishing." />
        <div className="mt-9 grid gap-3 sm:grid-cols-2">
          {channels.map(({ name, handle, detail, href, icon: Icon }) => (
            <a key={name} href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer" className="contact-channel group">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/10 bg-white/[0.03] text-copper transition group-hover:border-copper/50"><Icon size={21} /></span>
              <span className="min-w-0 flex-1"><strong>{name}</strong><small>{handle}</small><em>{detail}</em></span>
              <ArrowUpRight size={18} className="shrink-0 text-white/35 transition group-hover:text-copper" />
            </a>
          ))}
        </div>
      </section>
      <section className="border-y border-white/10 bg-[#0d0d0d]">
        <div className="section-wrap">
          <SectionHeading eyebrow="DIRECT LINE" title="Reach the members." description="For a specific enquiry, you can contact a band member directly." />
          <div className="mt-9 divide-y divide-white/10 border-y border-white/10">
            {members.map((member) => (
              <div key={member.id} className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
                <div><h3 className="font-display text-lg text-white">{member.name}</h3><p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-copper">{member.role}</p></div>
                <a href={`mailto:${member.email}`} className="inline-flex items-center gap-2 text-sm text-white/60 transition hover:text-copper"><Mail size={15} /> {member.email} <ArrowUpRight size={14} /></a>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-col gap-4 border border-copper/20 bg-copper/[0.05] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div><p className="eyebrow mb-2">BOOKINGS & COLLABORATIONS</p><h3 className="font-display text-xl text-white">Have something in mind?</h3></div>
            <a href="mailto:hello@manhosh.band?subject=Manhosh%20enquiry" className="btn-primary self-start sm:self-auto">Write to us <Send size={15} /></a>
          </div>
        </div>
      </section>
    </main>
  );
}
