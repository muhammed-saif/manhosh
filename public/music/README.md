# MANHOSH music files

Place the band's audio files in this folder (MP3 is recommended). Example:

- `stone-and-sky.mp3`
- `midnight-radio.mp3`

Then open `src/data/songs.json` and set the matching song's `audio` field to the filename:

```json
{
  "slug": "stone-and-sky",
  "title": "Stone & Sky",
  "audio": "stone-and-sky.mp3"
}
```

The player loads it from `/music/stone-and-sky.mp3`. Do not put the `public` part in the JSON path.
