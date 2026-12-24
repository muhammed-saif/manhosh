import { ArrowUpRight, Instagram } from 'lucide-react';

export default function MemberCard({ member }) {
  return (
    <article className="member-card group">
      <div className="relative aspect-[4/4.7] overflow-hidden bg-[#171717]">
        <img src={member.image} alt={member.name} loading="lazy" className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-[35%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
        <a href={member.instagram} target="_blank" rel="noreferrer" aria-label={`${member.name} on Instagram`} className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center border border-white/25 bg-black/35 text-white backdrop-blur transition hover:border-copper hover:text-copper"><Instagram size={16} /></a>
        <div className="absolute bottom-5 left-5 right-5">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-copper">{member.role}</p>
          <h3 className="font-display text-xl text-white sm:text-2xl">{member.name}</h3>
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 border border-t-0 border-white/10 px-4 py-4">
        <p className="text-xs leading-5 text-muted">{member.note}</p>
        <a href={`mailto:${member.email}`} aria-label={`Email ${member.name}`} className="shrink-0 text-white/55 transition hover:text-copper"><ArrowUpRight size={18} /></a>
      </div>
    </article>
  );
}
