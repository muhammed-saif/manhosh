import { Disc3 } from 'lucide-react';

export default function AlbumArtwork({ album, compact = false }) {
  return (
    <div className={`album-art relative isolate overflow-hidden ${compact ? 'aspect-[1/1]' : 'aspect-[1/1]'}`}>
      <img src={album.albumCover} alt={album.albumCover} className="absolute top-0 left-0 h-full w-full object-cover opacity-75" />
    </div>
  );
}


    // <div className={`album-art relative isolate overflow-hidden ${compact ? 'aspect-[1.35/1]' : 'aspect-[1.18/1]'}`} style={{ '--album-tone': album.color || '#655044' }}>
    //   <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_26%,rgba(255,255,255,0.18),transparent_34%),linear-gradient(145deg,rgba(255,255,255,0.08),transparent_52%,rgba(0,0,0,0.7))]" />
    //   <div className="album-art-ring" />
    //   <div className="album-art-disc"><Disc3 className="h-12 w-12 text-white/65" strokeWidth={0.8} /></div>
    //   <div className="absolute left-5 top-5 z-10 font-display text-[11px] tracking-[0.28em] text-white/70">MANHOSH / {album.number}</div>
    //   <div className="absolute bottom-5 left-5 right-5 z-10">
    //     <div className="mb-2 text-[9px] font-semibold tracking-[0.24em] text-white/55">{album.eyebrow}</div>
    //     <div className="font-display text-xl font-semibold uppercase leading-tight tracking-[0.06em] text-white sm:text-2xl">{album.title}</div>
    //     <div className="mt-2 text-xs tracking-[0.2em] text-white/55">{album.year}</div>
    //   </div>
    //   <div className="absolute right-5 top-1/2 z-10 -translate-y-1/2 font-display text-6xl font-bold text-white/[0.07] sm:text-7xl">{album.number}</div>
    // </div>