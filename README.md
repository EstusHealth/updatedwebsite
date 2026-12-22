# Estus Health website

Neuroaffirming occupational therapy. Perth, and telehealth Australia-wide.

**2027 rebuild.** One idea runs through the site: *we change the room, not the
person.* The home page is a room you can change, and the Comfort button lets
people change the site itself.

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
| The rooms on the home page: words | `src/components/room/scenarios.js` |
| The rooms on the home page: drawings | `src/components/room/scenes.jsx` |
| The "Where do I start?" finder | `src/components/Finder.jsx` |
| Pages and their URLs | `src/lib/pages.js` and `src/lib/routes.js` |
| Old URL redirects | `vercel.json` (the only place) |

## Linking to one room

Use these for ads and shorts, so people land on the problem the video was about:
`/?room=sleep`, `/?room=mornings`, `/?room=homework`, `/?room=switching-off`

## The film

The slow motion panel on the home page is `src/components/Film.jsx`. The words and scene times are at the top of that file.
The footage is `public/clips/film-wide.mp4` (wide screens) and `film-tall.mp4` (phones), same timing, no sound.
To remove the panel, delete `<Film />` from `src/pages/Home.jsx`.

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
