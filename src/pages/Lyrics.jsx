import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Disc3 } from 'lucide-react';
import albums from '../data/albums.json';
import songs from '../data/songs.json';
import NotFound from './NotFound.jsx';
import AudioPlayer from '../components/AudioPlayer.jsx';

export default function Lyrics() {
  const { slug } = useParams();
  const songIndex = songs.findIndex((item) => item.slug === slug);
  const song = songs[songIndex];
  if (!song) return <NotFound />;
  const album = albums.find((item) => item.id === song.albumId);
  const previous = songs[songIndex - 1];
  const next = songs[songIndex + 1];

  return (
    <main className="page-shell">
      <section className="mx-auto max-w-[1000px] px-5 pb-24 pt-32 sm:px-8 sm:pt-40 lg:px-12">
        <Link to={album ? `/album/${album.slug}` : '/albums'} className="back-link"><ArrowLeft size={14} /> {album?.title || 'ALL MUSIC'}</Link>
        <div className="mt-12 grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <aside className="md:sticky md:top-32 md:self-start">
            <div className="flex aspect-square max-w-[360px] items-center justify-center overflow-hidden border border-white/10 bg-[radial-gradient(circle_at_50%_40%,#493e36_0%,#1b1918_42%,#0a0a0a_75%)]">
              <div className="relative flex h-[68%] w-[68%] items-center justify-center rounded-full border border-white/20 bg-[#111] shadow-[0_0_80px_rgba(0,0,0,0.8)]">
                <div className="absolute inset-[10%] rounded-full border border-white/10" /><div className="absolute inset-[20%] rounded-full border border-white/10" />
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-copper/40 bg-black"><Disc3 size={35} className="text-copper" strokeWidth={0.8} /></div>
              </div>
              <span className="absolute" />
            </div>
            <p className="eyebrow mb-3 mt-7">{album?.title || 'MANHOSH'} · TRACK {song.trackNumber}</p>
            <h1 className="font-display text-3xl leading-tight text-white sm:text-4xl">{song.title}</h1>
            <p className="mt-3 text-xs uppercase tracking-[0.16em] text-muted">{song.mood}</p>
            <div className="mt-6 flex flex-wrap gap-5 border-t border-white/10 pt-5 text-[10px] uppercase tracking-[0.17em] text-white/40"><span>{song.duration}</span><span>{song.trackNumber} / {String(songs.filter((s) => s.albumId === song.albumId).length).padStart(2, '0')}</span></div>
            <div className="mt-6"><AudioPlayer song={song} /></div>
          </aside>

          <article className="lyrics-panel">
            <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-5"><span className="eyebrow">THE LYRICS</span><span className="text-[10px] uppercase tracking-[0.16em] text-white/30">MANHOSH</span></div>
            <div className="space-y-9">
              {song.lyrics.map((stanza, index) => (
                <p key={`${song.slug}-${index}`} className="whitespace-pre-line font-display text-lg leading-[2.1] text-white/85 sm:text-xl">{stanza}</p>
              ))}
            </div>
            <div className="mt-12 border-t border-white/10 pt-6 text-xs leading-6 text-white/35">These are sample lyrics for the website layout. Replace the text in <code className="text-copper">src/data/songs.json</code> with your official lyrics.</div>
            <div className="mt-10 grid grid-cols-2 gap-3">
              {previous ? <Link to={`/lyrics/${previous.slug}`} className="song-navigation"><ArrowLeft size={15} /><span><small>PREVIOUS TRACK</small><strong>{previous.title}</strong></span></Link> : <span />}
              {next ? <Link to={`/lyrics/${next.slug}`} className="song-navigation justify-end text-right"><span><small>NEXT TRACK</small><strong>{next.title}</strong></span><ArrowRight size={15} /></Link> : <span />}
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
