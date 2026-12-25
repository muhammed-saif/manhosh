import { Link } from 'react-router-dom';
import { ArrowUpRight, Music2 } from 'lucide-react';
import albums from '../data/albums.json';
import songs from '../data/songs.json';
import AlbumArtwork from '../components/AlbumArtwork.jsx';
import SectionHeading from '../components/SectionHeading.jsx';

export default function Albums() {
  return (
    <main className="page-shell">
      <section className="page-intro">
        <p className="eyebrow mb-4">EVERY RECORD HAS A STORY</p>
        <h1 className="page-title">The discography.</h1>
        <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base">A growing collection of sounds, moments and memories. Choose a record to explore its tracks and lyrics.</p>
      </section>
      <section className="section-wrap pt-4">
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-2 ">
          {albums.map((album) => {
            const count = songs.filter((song) => song.albumId === album.id).length;
            return (
              <article key={album.id} className="group">
                <Link to={`/album/${album.slug}`} className="block overflow-hidden"><div className="transition duration-500 group-hover:scale-[1.02]"><AlbumArtwork album={album} /></div></Link>
                <div className="flex items-start justify-between gap-4 pt-5">
                  <div><p className="eyebrow mb-2">{album.year} · {count} TRACKS</p><Link to={`/album/${album.slug}`} className="font-display text-xl text-white transition hover:text-copper">{album.title}</Link><p className="mt-2 text-sm leading-6 text-muted">{album.description}</p></div>
                  <Link to={`/album/${album.slug}`} aria-label={`Explore ${album.title}`} className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center border border-white/15 text-white transition hover:border-copper hover:text-copper"><ArrowUpRight size={18} /></Link>
                </div>
              </article>
            );
          })}
        </div>
        {albums.length === 0 && <div className="py-20 text-center text-muted"><Music2 className="mx-auto mb-4" />No albums yet. Add one to albums.json.</div>}
      </section>
    </main>
  );
}
