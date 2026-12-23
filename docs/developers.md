# Embed the WorldRewind history globe

> One line of code puts the WorldRewind globe on any page. Pick a year and a place, and readers can turn the globe, move the timeline and open the stories, with pictures and film from the time.

WorldRewind (https://worldrewind.com) is a free interactive atlas of world history: a globe with the borders of each period, a timeline
in five-year windows, short original stories with credited pictures from the time, and large maps by year.
Embedding is free. Keep the WorldRewind credit link visible.

## Quick start

Add the script once, then place the element. The link inside the element is shown under the globe as its credit
and is what readers see without scripts. It sizes to the width of its container; set `height` to change the height.

```html
<script src="https://worldrewind.com/widget.js" defer></script>
<world-rewind year="1914" lat="48" lon="15" zoom="2.4">
  <a href="https://worldrewind.com/?y=1914&ll=48,15">Europe in 1914 on WorldRewind</a>
</world-rewind>
```

Or a plain iframe (for platforms that only take an iframe or a link, such as Notion or a course platform, use the
`/embed` address alone):

```html
<iframe src="https://worldrewind.com/embed?y=1914&ll=48,15&z=2.4"
  title="Europe in 1914, WorldRewind history globe"
  width="100%" height="520" style="border:0" loading="lazy" allow="fullscreen; clipboard-write"></iframe>
<a href="https://worldrewind.com/?y=1914&ll=48,15">Europe in 1914 on WorldRewind</a>
```

## Options

Every option is optional. With none, the globe opens on the busiest part of the atlas.

| Element attribute | `/embed` query | What it does |
| --- | --- | --- |
| `year` | `y` | Any year on the timeline. The globe shows the five years around it, with the borders of the time |
| `lat, lon` | `ll=lat,lon` | Turns the globe to this place |
| `zoom` | `z` | How close to come: 1 shows the whole globe, 2.5 a region like Europe, 5 a country |
| `story` | `e` | Opens one story by its id, such as somme-1916 (find ids in the search below) |
| `map` | `map` | Shows a map by year on the globe, by the name in its address, such as europe-1914 |
| `timeline` | `timeline=0` | Write off (or 0 on the address) to hide the timeline and keep one moment |
| `height` |  | Height of the globe on the element, such as 600px or 70vh. The default is 520px |

Clicking a place with no story inside an embed offers to research it on WorldRewind in a new tab (live research
only runs on worldrewind.com itself).

## Maps by year

Every map is listed in https://worldrewind.com/maps.json (`slug`, `title`, `year`, `region`, `image`, `images`, `w`, `h`, `path`).
Show one on the globe, which turns and zooms to it in its own years:

```html
<world-rewind map="europe-1914">
  <a href="https://worldrewind.com/map/europe-1914">Map of Europe in 1914 on WorldRewind</a>
</world-rewind>
```

Or place the picture itself (labelled and blank versions are in `images`), linked to its page:

```html
<a href="https://worldrewind.com/map/europe-1914">
  <img src="https://worldrewind.com/map/img/map-of-europe-1914-labelled.webp" width="1600" alt="Map of Europe in 1914" loading="lazy">
</a>
<p>Map: <a href="https://worldrewind.com/map/europe-1914">WorldRewind</a></p>
```

## Steer it from your page

```js
const globe = document.querySelector("world-rewind");

// move the globe from your own buttons, a quiz or a scroll story
globe.go({ year: 1945, lat: 52.5, lon: 13.4, zoom: 3 });
globe.open("berlin-1989");      // open a story by its id
globe.close();

// or change an attribute: the globe moves without reloading
globe.setAttribute("year", "1989");

// hear what readers do
globe.addEventListener("worldrewind-story", e => console.log(e.detail.title, e.detail.url));
globe.addEventListener("worldrewind-window", e => console.log(e.detail.year, "to", e.detail.to));
```

```js
// with a plain iframe, talk to it with postMessage
const frame = document.querySelector("iframe").contentWindow;
frame.postMessage({ type: "worldrewind:go", year: 1945, lat: 52.5, lon: 13.4, zoom: 3 }, "https://worldrewind.com");
frame.postMessage({ type: "worldrewind:open", story: "berlin-1989" }, "https://worldrewind.com");
addEventListener("message", e => {
  if (e.origin === "https://worldrewind.com" && e.data.type === "worldrewind:story") console.log(e.data.story);
});
```

| Element event | Message `type` | When |
| --- | --- | --- |
| `worldrewind-ready` | `worldrewind:ready` | The globe has loaded |
| `worldrewind-story` | `worldrewind:story` | A reader opened a story: id, title, place, start, end, lat, lon, summary and its link |
| `worldrewind-window` | `worldrewind:window` | The timeline moved: year and to, the five years on screen |
| `worldrewind-close` | `worldrewind:close` | The story card was closed |

## Finding stories and places

- Search: https://worldrewind.com/search.md?q=berlin+wall returns matching stories (with their ids) and maps as Markdown
- Every story with its own page is listed in https://worldrewind.com/llms.txt; the full text of each is in https://worldrewind.com/llms-full.txt
- A story on the full globe: https://worldrewind.com/?e=<story id>. A year turned to a place: https://worldrewind.com/?y=<year>&ll=<lat>,<lon>
- Source and examples on GitHub: https://github.com/patrickfreyer/worldrewind-embed
- MCP server for AI assistants: https://worldrewind.com/mcp (see https://worldrewind.com/claude)

## Questions

### Is it free

Yes. Embed it on as many pages as you like. Keep the WorldRewind credit under the globe (the link inside the element) and the small credit inside the globe visible.

### Does it work with React, Vue, WordPress or Notion

Yes. The element is a standard web component, so it works in any framework or plain HTML. In WordPress, paste the code into a Custom HTML block. In Notion, Squarespace or a course platform that only takes a link, paste an embed address such as https://worldrewind.com/embed?y=1914&ll=48,15&z=2.4.

### What happens when a reader clicks a place with no story

Inside an embed, the card offers to research it on WorldRewind, which opens in a new tab. The new story is added to the atlas and shows in every embed after that.

### How do I find a story id or a map name

Search the stories at https://worldrewind.com/search.md?q=your+words (plain text results, story ids included). Every map by year is listed in https://worldrewind.com/maps.json with its name, year and pictures.

### Can I copy the stories or maps into my site

Please embed or link them instead, so readers always get the latest version and the credits stay with each picture. The pictures come from Wikimedia Commons, each with its own author and licence, shown in the story card.

### Can I see what readers do in the globe

Yes, through the events above. WorldRewind itself keeps only daily totals of stories and years opened, with no cookies and nothing about who the reader is.

Contact: hello@worldrewind.com
