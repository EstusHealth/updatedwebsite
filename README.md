# Estus Health website

Neuroaffirming occupational therapy. Perth, and telehealth Australia-wide.

**2027 rebuild.** One idea runs through the site: *we change the room, not the
person.* The Comfort button lets people change the site itself.

React 18 and Vite. Every page is written to static HTML at build time, then
React takes over in the browser.

## Run it

```bash
npm install
npm run dev      # work on it
npm run build    # full build, with checks, to dist/
npm run preview  # look at the built site
```

The build fails, on purpose, if a page renders empty, a route is missing from
the sitemap or llms.txt, or a redirect points nowhere.

## Where things live

| To change | Edit |
| --- | --- |
| Fee, funding, FAQ, team, Small Hinges | `src/lib/facts.js` |
| Intake status, form links, calendars, socials | `src/lib/site.js` |
| Webinars | `src/lib/webinars.js` |
| Colours, type, spacing, light and dim | `src/styles/tokens.css` |
| Comfort settings | `src/lib/comfort.js`, `src/components/Comfort.jsx` |
| Podcast episodes, on the media page and in the home page hero | `src/lib/episodes.js` |
| The page for one episode or webinar | `src/pages/talks/` (words) and `src/components/TalkPage.jsx` (design) |
| Instagram reels on the media page | `src/lib/reels.js` |
| Video chapters, for the search and index on the media page | `src/lib/chapters.js` |
| The "Where do I start?" finder | `src/components/Finder.jsx` |
| Pages and their URLs | `src/lib/pages.js` and `src/lib/routes.js` |
| Old URL redirects | `vercel.json` (the only place) |

## Linking to one video

`/events?watch=ep-14` opens the media page with that video playing. Add `&t=460` to start at that second.
Webinars use their slug, for example `/events?watch=boundary-setting`.

Each video also has its own page, for example `/events/gaming-and-kids`. Add `?t=466` to start the video at that second.
The "Read the best parts" words are edited for length and clarity. Never add anything that could point to a client, even without a name.

## Search engines and AI

Every page is plain HTML before any JavaScript runs. The build stops if a page has no text, more or less than one main heading, a title over 65 characters, a description over 165, or broken structured data.
- Titles and descriptions: the `<SEO>` tag at the top of each page file
- Facts about the practice (for Google and AI): the JSON block in `index.html`, `/ai` and `public/llms.txt`
- When a page changes in a real way, update its `lastmod` in `src/lib/routes.js`

## CommCard

The app is plain files in `public/commcard/`, with no build step. The phrases are the `<li>` lines in its `index.html`: edit, add or remove a line and the app follows.
**After any change in that folder, change the `CACHE` name at the top of `sw.js`**, or people who already have the app keep the old one.

## Give Way!

The driving game is plain files in `public/giveway/`.
- **Questions:** `js/scenarios.js`. Change the words and the game follows. The right answer is always first in the file; the game shuffles them. Keep the right answer from being the longest one.
- **When a new Drive Safe handbook comes out**, check the rules and page numbers in that file, and the date in `index.html`.
- **3D world:** the code is in `giveway3d/`. After changing it, run `npm run giveway` to rebuild `js/three-d.js`, and commit both.
- `js/scenes.js` works out the replays, and draws simple flat pictures for phones that cannot do 3D.
- **Post maker for the team:** open `/giveway/?studio` and start a round.

## The film

The slow motion panel on the home page is `src/components/Film.jsx`. The words and scene times are at the top of that file.
The footage is `public/clips/film-wide.mp4` (wide screens) and `film-tall.mp4` (phones), same timing, no sound.
To remove the panel, delete `<Film />` from `src/pages/Home.jsx`.

## Photos that move

`src/components/Live.jsx` puts a silent slow motion clip over a photo. It is used on the staff profiles (Team page and
home page), the gaming page and the home page driving block. Only one plays at a time, each has a pause button, and nothing plays
if someone has turned movement off.

- Staff clips are `public/clips/<nik|nam|liam>-live.mp4`, 720 x 900. Each opens and closes on that person's headshot, so
  if you change a headshot, remake the clip.
- The others (`gaming-*`, `lane`, `driving-launch`) have a `.webp` still that is the clip's first frame.
- To stop one moving, swap `LivePortrait` for `Portrait`, or take the `<Live>` wrapper off the image.

## Driving on the Spectrum

Two silent films, one per page, so nothing plays twice.
- **Home page:** `src/components/DrivingLaunch.jsx`, footage `public/clips/driving-launch.mp4`.
- **Driving OT page hero:** `src/components/DrivingHero.jsx`, footage `public/clips/driving-hero.mp4`. First half is Potential to
  drive, second half is Fitness to drive. The words and the time each half starts are at the top of the file.

When bookings open, change "Coming soon. Launching 2027." and the button in both.

## Clips and photos

- `public/clips/`: silent loops cut from the Shorts B-roll Library, 540 x 720,
  location data removed. Each is a `name.mp4` plus a `name.webp` still.
- Nothing plays until someone presses it. Keep it that way.
- Never use clips marked Internal only, or anything showing a child, a family
  calendar or a client.
- `public/img/`: photos as WebP, in two or three widths.

## House rules

Second person. Short sentences. Sentence case, no all caps. No em-dashes.
"Neuroaffirming". Plum is for buttons only.

## Deploy

Vercel builds from GitHub with no extra set-up. Unknown URLs get `404.html`
with a real 404 status.
