# WorldRewind history globe embed

Put an interactive history globe on any web page with one line. Pick a year and a place, and readers can turn the
globe, move the timeline through five-year windows, see the borders of the time and open short stories with
pictures and film from the period. Free, no API key, no sign-up.

![The WorldRewind globe turning through the years, from 1775 to 1989, with the borders and stories of each period](docs/globe-through-the-years.gif)

Live demo and full docs: **https://worldrewind.com/developers** (Markdown for AI tools:
https://worldrewind.com/developers.md)

## Quick start

```html
<script src="https://worldrewind.com/widget.js" defer></script>
<world-rewind year="1914" lat="48" lon="15" zoom="2.4">
  <a href="https://worldrewind.com/?y=1914&ll=48,15">Europe in 1914 on WorldRewind</a>
</world-rewind>
```

The link inside the element is shown under the globe as its credit, and is what readers see without scripts.
The element fills its container's width; set `height` to change the height (default `520px`).

Only an iframe allowed (Notion, a course platform, a CMS)? Use the embed address:

```html
<iframe src="https://worldrewind.com/embed?y=1914&ll=48,15&z=2.4" title="Europe in 1914, WorldRewind history globe"
  width="100%" height="520" style="border:0" loading="lazy" allow="fullscreen; clipboard-write"></iframe>
<a href="https://worldrewind.com/?y=1914&ll=48,15">Europe in 1914 on WorldRewind</a>
```

## Options

| Attribute | `/embed` query | What it does |
| --- | --- | --- |
| `year` | `y` | Any year on the timeline. The globe shows the five years around it, with the borders of the time |
| `lat`, `lon` | `ll=lat,lon` | Turns the globe to this place |
| `zoom` | `z` | 1 shows the whole globe, 2.5 a region like Europe, 5 a country |
| `story` | `e` | Opens one story by its id, such as `somme-1916` |
| `map` | `map` | Shows a map by year on the globe, such as `europe-1914` |
| `timeline` | `timeline=0` | `off` hides the timeline and keeps one moment |
| `height` | | CSS height of the element, such as `600px` or `70vh` |

Find ids instead of guessing them:

- Stories: `https://worldrewind.com/search.md?q=berlin+wall` (Markdown, with story ids)
- Maps by year: `https://worldrewind.com/maps.json` (`slug`, `title`, `year`, `region`, `image`, `images`)

## Maps by year on the globe

![The map of Europe in 1914 drawn on the globe, with the empires and capitals of the time](docs/globe-europe-1914.png)

Set `map="europe-1914"` (any slug from `maps.json`) and the globe turns and zooms to that map in its own years.

## Steer it from your page

```js
const globe = document.querySelector("world-rewind");
globe.go({ year: 1945, lat: 52.5, lon: 13.4, zoom: 3 });
globe.open("berlin-1989");
globe.close();
globe.setAttribute("year", "1989"); // moves without reloading

globe.addEventListener("worldrewind-story", e => console.log(e.detail.title, e.detail.url));
globe.addEventListener("worldrewind-window", e => console.log(e.detail.year, "to", e.detail.to));
```

| Event | postMessage `type` | When |
| --- | --- | --- |
| `worldrewind-ready` | `worldrewind:ready` | The globe has loaded |
| `worldrewind-story` | `worldrewind:story` | A reader opened a story (id, title, place, start, end, lat, lon, summary, url) |
| `worldrewind-window` | `worldrewind:window` | The timeline moved (year, to) |
| `worldrewind-close` | `worldrewind:close` | The story card was closed |

With a plain iframe, send `{ type: "worldrewind:go", year, lat, lon, zoom }`, `{ type: "worldrewind:open", story }` or
`{ type: "worldrewind:close" }` with `postMessage`, and read messages from origin `https://worldrewind.com`.

## Examples

- [examples/basic.html](examples/basic.html): one globe on a page
- [examples/map-by-year.html](examples/map-by-year.html): a map by year on the globe, and as a picture
- [examples/scrolly.html](examples/scrolly.html): the globe follows a story as the reader scrolls
- [examples/react.jsx](examples/react.jsx): React (the element works in any framework)

## For coding agents

- [AGENTS.md](AGENTS.md) and [skills/worldrewind-embed/SKILL.md](skills/worldrewind-embed/SKILL.md): step by step
- https://worldrewind.com/llms.txt: the whole site in short
- MCP server for AI assistants: https://worldrewind.com/mcp (see https://worldrewind.com/claude)

## The history globe and maps in Claude

[claude-plugin/](claude-plugin/) is a plugin for Claude: the WorldRewind connector (free, read only, no sign-in) and two
skills. In Claude Code:

```
/plugin marketplace add patrickfreyer/worldrewind-embed
/plugin install worldrewind@worldrewind
```

In Claude, ChatGPT and other apps that take remote MCP servers, add `https://worldrewind.com/mcp`.

## Use and credit

Embedding is free. Keep the credit link under the globe and the small credit inside it. Please embed or link the
stories and maps rather than copying them, so readers get the latest version and every picture keeps its credit.
Pictures come from Wikimedia Commons, each with its own author and licence, shown in the story card. WorldRewind is
independent and not affiliated with Wikipedia or the Wikimedia Foundation.

Borders: [historical-basemaps](https://github.com/aourednik/historical-basemaps) (GPL-3.0). Coastlines: Natural Earth.

The code in this repository (the element and the examples) is MIT licensed. The globe, stories and maps it shows are
served by worldrewind.com and are not part of this licence.

Questions: hello@worldrewind.com
