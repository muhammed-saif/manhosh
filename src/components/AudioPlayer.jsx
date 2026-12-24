import { Music2 } from 'lucide-react';

/**
 * Plays the audio file assigned to a song in src/data/songs.json.
 * Put files in public/music/ and set song.audio to the filename,
 * for example: "stone-and-sky.mp3".
 */
export default function AudioPlayer({ song, compact = false }) {
  const audioValue = typeof song.audio === 'string' ? song.audio.trim() : '';
  const source = audioValue
    ? (audioValue.startsWith('/') ? audioValue : `/music/${audioValue}`)
    : '';

  if (!source) {
    return (
      <div className={`audio-unavailable ${compact ? 'audio-unavailable-compact' : ''}`}>
        <Music2 size={14} />
        <span>
          <strong>Audio not added</strong>
          {!compact && <small>Add <code>public/music/{song.slug}.mp3</code> and set its filename in songs.json.</small>}
        </span>
      </div>
    );
  }

  return (
    <div className={`audio-player-wrap ${compact ? 'audio-player-wrap-compact' : ''}`}>
      <audio
        className="audio-player"
        controls
        preload="none"
        aria-label={`Play ${song.title}`}
        src={source}
      >
        Your browser does not support HTML audio.
      </audio>
    </div>
  );
}
