import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Play } from 'lucide-react';
import albums from '../data/albums.json';
import songs from '../data/songs.json';
import AlbumArtwork from '../components/AlbumArtwork.jsx';
import NotFound from './NotFound.jsx';
import AudioPlayer from '../components/AudioPlayer.jsx';

export default function Album() {
  const { slug } = useParams();
  const album = albums.find((item) => item.slug === slug);
  if (!album) return <NotFound />;
  const albumSongs = songs.filter((song) => song.albumId === album.id).sort((a, b) => a.trackNumber.localeCompare(b.trackNumber));

  return (
    <main className="page-shell">
      <section className="mx-auto grid max-w-[1160px] gap-9 px-5 pb-12 pt-32 sm:px-8 md:grid-cols-[minmax(260px,0.8fr)_1.2fr] md:items-center md:gap-14 md:pt-40 lg:px-12">
        <div className="mx-auto w-full max-w-[430px]"><AlbumArtwork album={album} /></div>
        <div>
          <Link to="/albums" className="back-link"><ArrowLeft size={14} /> ALL ALBUMS</Link>
          <p className="font-display mt-6 text-[11px] tracking-[0.28em] text-white/70">MANHOSH / {album.number}</p>
          <p className="eyebrow mb-4 mt-9">{album.eyebrow} · {album.year}</p>
          <h1 className="font-display text-4xl leading-tight text-white sm:text-5xl">{album.title}</h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base">{album.description}</p>
          <div className="mt-7 flex flex-wrap gap-6 text-[11px] uppercase tracking-[0.18em] text-white/45"><span>{String(albumSongs.length).padStart(2, '0')} songs</span><span>Manhosh archive</span></div>
        </div>
      </section>
      <section className="mx-auto max-w-[1160px] px-5 pb-24 sm:px-8 lg:px-12">
        <div className="mb-4 flex items-center justify-between border-b border-white/15 pb-4"><h2 className="font-display text-xl text-white">Tracklist</h2><span className="eyebrow">{albumSongs.length} TRACKS</span></div>
        <div>
          {albumSongs.map((song) => (
            <div key={song.slug} className="song-row song-row-with-audio">
              <Link to={`/lyrics/${song.slug}`} className="song-row-link group">
                <span className="w-9 text-xs tabular-nums text-white/35">{song.trackNumber}</span>
                <span className="min-w-0 flex-1"><span className="block text-base text-white transition group-hover:text-copper">{song.title}</span><span className="mt-1 block text-[10px] uppercase tracking-[0.14em] text-white/35">{song.mood}</span></span>
                <span className="hidden text-xs tabular-nums text-white/35 sm:block">{song.duration}</span>
                <span className="ml-2 flex h-9 w-9 items-center justify-center border border-white/10 text-white/45 transition group-hover:border-copper group-hover:text-copper"><Play size={12} fill="currentColor" /></span>
              </Link>
              <AudioPlayer song={song} compact />
            </div>
          ))}
          {albumSongs.length === 0 && <p className="py-10 text-sm text-muted">No tracks yet. Add songs to songs.json and set their albumId to “{album.id}”.</p>}
        </div>
        <div className="mt-12"><Link to="/albums" className="text-link"><ArrowLeft size={15} /> Back to all albums <ArrowUpRight size={14} /></Link></div>
      </section>
    </main>
  );
}
