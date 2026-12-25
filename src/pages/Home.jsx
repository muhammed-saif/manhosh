import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown, Disc3, Play } from 'lucide-react';
import albums from '../data/albums.json';
import songs from '../data/songs.json';
import members from '../data/members.json';
import SectionHeading from '../components/SectionHeading.jsx';
import AlbumArtwork from '../components/AlbumArtwork.jsx';
import MemberCard from '../components/MemberCard.jsx';
import AudioPlayer from '../components/AudioPlayer.jsx';


export default function Home() {
  const [expandedAlbum, setExpandedAlbum] = useState(albums[0]?.id ?? null);

  return (
    <main>
      {/* Hero Section */}
      <section className="hero-section" aria-label="Manhosh band hero">
        <div className="hero-shade" />
        <div className="hero-grain" />
        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-end px-5 pb-12 pt-28 sm:px-8 sm:pb-16 lg:px-12 lg:pb-20">
          <div className="max-w-xl">
            <p className="mb-5 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.34em] text-white/65 sm:text-xs"><span className="h-px w-9 bg-copper" /> MUSIC BEYOND TIME</p>
            <h1 className="font-display text-3xl font-semibold uppercase leading-[1.18] tracking-[0.06em] text-white drop-shadow-lg sm:text-5xl lg:text-[58px]">Every scar<br />has a sound.</h1>
            <p className="mt-5 max-w-md text-sm leading-7 text-white/65 sm:text-base">A band. A thousand stories. One sound that stays long after the last note.</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/albums" className="btn-primary">Explore discography <ArrowUpRight size={16} /></Link>
              <a href="#story" className="btn-ghost">Discover Manhosh <ArrowDown size={15} /></a>
            </div>
          </div>
          <div className="mt-14 flex items-end justify-between border-t border-white/20 pt-5 text-[9px] uppercase tracking-[0.24em] text-white/45 sm:mt-20 sm:text-[10px]">
            <span>Independent sound · Since 2024</span>
            <span className="hidden items-center gap-2 sm:flex"><span className="h-1.5 w-1.5 rounded-full bg-copper" /> Scroll to explore</span>
            <span>01 — 04</span>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section id="story" className="section-wrap grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <p className="eyebrow mb-5">A SOUND OF OUR OWN</p>
          <h2 className="font-display text-3xl leading-tight text-white sm:text-4xl lg:text-5xl">Not made to fit in.<br /><span className="text-copper">Made to be felt.</span></h2>
        </div>
        <div className="max-w-2xl lg:justify-self-end">
          <p className="text-base leading-8 text-white/75">Manhosh lives somewhere between heavy riffs and quiet thoughts. We write about the things that stay with us — the people, the places, the noise and the silence.</p>
          <p className="mt-4 text-sm leading-7 text-muted">This is our corner of the world. Come in, turn it up, and find a line that feels like yours.</p>
          <Link to="/about" className="text-link mt-7">More about the band <ArrowUpRight size={16} /></Link>
        </div>
      </section>

      {/* Members Section */}
      <section id="members" className="border-y border-white/10 bg-[#0d0d0d]">
        <div className="section-wrap">
          <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="THE PEOPLE BEHIND THE NOISE" title="Meet the band." description="Four different energies. One shared frequency." />
            <Link to="/about" className="text-link md:mb-1">Our story <ArrowUpRight size={16} /></Link>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {members.map((member) => <MemberCard key={member.id} member={member} />)}
          </div>
        </div>
      </section>

      {/* Albums Section */}
      <section id="albums" className="section-wrap">
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="THE MANHOSH ARCHIVE" title="Albums & songs." description="Open a record, find a track, and stay with the words for a while." />
          <Link to="/albums" className="text-link md:mb-1">Full discography <ArrowUpRight size={16} /></Link>
        </div>

        <div className="space-y-4">
          {albums.map((album) => {
            const albumSongs = songs.filter((song) => song.albumId === album.id).sort((a, b) => a.trackNumber.localeCompare(b.trackNumber));
            const isOpen = expandedAlbum === album.id;
            return (
              <article key={album.id} className={`overflow-hidden border transition-colors ${isOpen ? 'border-copper/45 bg-[#111]' : 'border-white/10 bg-[#0d0d0d] hover:border-white/25'}`}>
                <div className="grid md:grid-cols-[250px_1fr]">
                  <Link to={`/album/${album.slug}`} className="block">
                    <AlbumArtwork album={album} compact />
                  </Link>
                  <div className="flex min-w-0 flex-col justify-center p-5 sm:p-7 lg:p-9">
                    <div className="font-display mb-5 text-[9px] tracking-[0.28em] text-white/70">MANHOSH / {album.number}</div>
                    <div className="flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-muted"><span>{album.eyebrow}</span><span className="h-px w-5 bg-white/20" /><span>{album.year}</span></div>
                    <div className="mt-3 flex items-center justify-between gap-4">
                      <div>
                        <Link to={`/album/${album.slug}`} className="font-display text-2xl text-white transition hover:text-copper sm:text-3xl">{album.title}</Link>
                        <p className="mt-2 max-w-xl text-sm leading-6 text-muted">{album.description}</p>
                      </div>
                      <button type="button" onClick={() => setExpandedAlbum(isOpen ? null : album.id)} aria-expanded={isOpen} aria-label={`${isOpen ? 'Hide' : 'Show'} ${album.title} songs`} className={`accordion-trigger ${isOpen ? 'rotate-180 border-copper text-copper' : ''}`}><ChevronDown size={21} /></button>
                    </div>
                    <div className="mt-5 flex items-center gap-4 text-[10px] uppercase tracking-[0.18em] text-white/45"><span>{String(albumSongs.length).padStart(2, '0')} tracks</span><span className="h-px w-7 bg-white/15" /><Link to={`/album/${album.slug}`} className="inline-flex items-center gap-1 text-copper hover:text-white">Album details <ArrowUpRight size={13} /></Link></div>
                  </div>
                </div>
                {isOpen && (
                  <div className="border-t border-white/10 px-5 py-2 sm:px-7 lg:px-9">
                    {albumSongs.map((song) => (
                      <div key={song.slug} className="song-row song-row-with-audio">
                        <Link to={`/lyrics/${song.slug}`} className="song-row-link group">
                          <span className="w-8 text-xs tabular-nums text-white/35">{song.trackNumber}</span>
                          <span className="min-w-0 flex-1"><span className="block truncate text-sm text-white transition group-hover:text-copper">{song.title}</span><span className="mt-1 block text-[10px] uppercase tracking-[0.13em] text-white/35">{song.mood}</span></span>
                          <span className="hidden text-xs tabular-nums text-white/35 sm:block">{song.duration}</span>
                          <span className="ml-2 flex h-8 w-8 items-center justify-center border border-white/10 text-white/50 transition group-hover:border-copper group-hover:text-copper"><Play size={12} fill="currentColor" /></span>
                        </Link>
                        <AudioPlayer song={song} compact />
                      </div>
                    ))}
                    {albumSongs.length === 0 && <p className="py-6 text-sm text-muted">No songs have been added to this album yet.</p>}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-white/10 bg-[#111]">
        <div className="absolute -right-20 -top-36 h-[420px] w-[420px] rounded-full border border-white/[0.06] sm:h-[600px] sm:w-[600px]" />
        <div className="absolute -right-5 -top-20 h-[300px] w-[300px] rounded-full border border-white/[0.06] sm:h-[450px] sm:w-[450px]" />
        <div className="section-wrap relative z-10 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl"><p className="eyebrow mb-4">KEEP THE FREQUENCY ALIVE</p><h2 className="font-display text-3xl leading-tight text-white sm:text-4xl">Good music is better<br className="hidden sm:block" /> when it finds its people.</h2><p className="mt-4 text-sm leading-7 text-muted">For shows, collaborations or just to say hello — our inbox is open.</p></div>
          <Link to="/contact" className="btn-primary self-start md:self-center">Get in touch <ArrowRight size={16} /></Link>
        </div>
      </section>
    </main>
  );
}
