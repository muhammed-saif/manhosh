# MANHOSH — Band Website

A responsive dark-themed music website built with **React, Vite, Tailwind CSS and React Router**. The supplied Manhosh hero artwork is already installed as the full-screen home hero background.

## Run locally

1. Install Node.js (LTS).
2. Open this project folder in VS Code or a terminal.
3. Install the packages:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

Create an optimized production build with `npm run build`.

## Pages included

- `/` — Full-screen hero, band introduction, member cards and expandable album list.
- `/albums` — All albums.
- `/album/:slug` — A separate album page with its tracklist.
- `/lyrics/:slug` — A separate lyrics page for each song.
- `/about` — Band story and members.
- `/contact` — Social channels and direct member email links.

## Add a song (JSON-driven)

Open `src/data/songs.json` and add an object using the same structure as the examples:

```json
{
  "slug": "new-song-title",
  "title": "New Song Title",
  "albumId": "echoes-in-iron",
  "trackNumber": "04",
  "duration": "04:20",
  "mood": "Alternative Rock",
  "audio": "new-song-title.mp3",
  "lyrics": [
    "First stanza line one\nFirst stanza line two",
    "Second stanza line one\nSecond stanza line two"
  ]
}
```

- `slug` must be unique and URL-friendly. It becomes the song URL: `/lyrics/new-song-title`.
- `albumId` must exactly match an album's `id` in `src/data/albums.json`.
- Add each stanza as a separate string in the `lyrics` array. Use `\n` inside a stanza for line breaks.
- Keep valid JSON syntax and commas between array items.
- Put the matching MP3 file in `public/music/`. For example, `public/music/new-song-title.mp3`.
- Set `audio` to just the filename (`"new-song-title.mp3"`), not `public/music/...`. Set it to `null` until an audio file is available.
- The audio player appears in the home album accordion, the album tracklist and the individual lyrics page.

The home page accordion, album tracklist, track counts and lyrics route all read from this JSON file. With Vite, save the file and the dev server will reload the page. A production deployment needs a new build after JSON changes.

## Add music files

Put the band's MP3 files in `public/music/`. This folder includes a README with an example. The audio player reads each song's `audio` filename from `src/data/songs.json`, so no component code needs to change when you add another track.

## Add an album

Add an object to `src/data/albums.json`:

```json
{
  "id": "new-album-id",
  "slug": "new-album-id",
  "title": "New Album",
  "year": "2027",
  "eyebrow": "NEW RELEASE",
  "description": "A short description of this record.",
  "color": "#655044",
  "number": "04"
}
```

Use that exact `id` as `albumId` for its songs in `songs.json`. Album artwork is generated from the `color` field, so no cover image is required.

## Replace sample band details

- **Members:** edit `src/data/members.json` (names, roles, image paths, Instagram links and email addresses).
- **Member portraits:** put portrait files in `public/images/members/`, then set each member's `image` field to a root-relative path such as `"/images/members/arif.webp"`. The project includes four local SVG placeholder portraits: `arif.svg`, `nabil.svg`, `sami.svg` and `rahat.svg`. Replace those files or update the JSON paths with your own JPG, PNG, WebP or SVG files.
- **Social links:** edit `src/pages/Contact.jsx` and `src/components/Footer.jsx`.
- **General inbox:** replace `hello@manhosh.band` in the contact page and footer.
- **Hero image:** replace `public/images/manhosh-hero.webp` with your final hero artwork (keep the same filename, or update the CSS reference in `src/index.css`).
- **Navbar logo:** replace `public/images/manhosh-logo-navbar.webp` with your preferred logo (keep the same filename), or update the `src` in `src/components/Brand.jsx`. The cropped navbar-ready logo is based on the metallic logo you supplied.

The two original logo references you shared are also kept in `public/images/`.

## Notes

All song lyrics, member names, contact details, social handles and member portraits currently included in the project are demonstration placeholders. Replace them with your band's official content before publishing. Member portraits and the navbar logo are served locally from `public/images/`, so they do not require an external image service or internet connection.
