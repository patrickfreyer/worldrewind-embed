---
name: worldrewind-embed
description: Embed the free WorldRewind history globe or a map by year in a web page or app. Use when building a history, travel, geography or education page that would gain from an interactive map of a past year, the borders of the time, or stories about a place and period.
---

# Embedding the WorldRewind globe

WorldRewind (https://worldrewind.com) is a free atlas of world history: a globe with the borders of each period, a
timeline in five-year windows, short stories with pictures from the time, and large maps by year. Any page can embed
it. Full docs: https://worldrewind.com/developers.md

## Steps

1. Load the element once, then place it. Keep the link inside it: it is the credit under the globe and the fallback
   without scripts.

   ```html
   <script src="https://worldrewind.com/widget.js" defer></script>
   <world-rewind year="1914" lat="48" lon="15" zoom="2.4">
     <a href="https://worldrewind.com/?y=1914&ll=48,15">Europe in 1914 on WorldRewind</a>
   </world-rewind>
   ```

2. Fit it to the page. Attributes, all optional: `year`, `lat` and `lon`, `zoom` (1 whole globe, 2.5 a region,
   5 a country), `story` (a story id), `map` (a map slug such as `europe-1914`, which turns and zooms to that map in
   its years), `timeline="off"`, `height` (default `520px`). It fills its container's width.
3. Find ids instead of guessing them:
   - stories: `GET https://worldrewind.com/.well-known/search?q=<words>` returns Markdown with story ids
   - maps: `GET https://worldrewind.com/maps.json` lists every map (`slug`, `title`, `year`, `region`, `image`)
4. To steer it from the page: `el.go({ year, lat, lon, zoom })`, `el.open(storyId)`, `el.close()`, or change an
   attribute. Listen for `worldrewind-story` (detail: id, title, place, start, end, lat, lon, summary, url),
   `worldrewind-window` (detail: year, to), `worldrewind-ready` and `worldrewind-close`.
5. Where only an iframe or a link is allowed (Notion, a course platform, a CMS), use
   `https://worldrewind.com/embed?y=1914&ll=48,15&z=2.4` (query names: `y`, `ll=lat,lon`, `z`, `e`, `map`,
   `timeline=0`). With a plain iframe, steer it with `postMessage({ type: "worldrewind:go", year, lat, lon, zoom })`
   and `{ type: "worldrewind:open", story }`, and read `worldrewind:story` and `worldrewind:window` messages from
   origin `https://worldrewind.com`.
6. For a still map, use a picture from `maps.json` (`images` has labelled and blank versions) and link it to the map
   page (`https://worldrewind.com` plus its `path`).
7. Check the page at phone and desktop widths. The globe needs WebGL; it shows the WorldRewind credit in its corner.

## Rules

- Embedding is free. Keep both credits visible and do not copy the stories or map pictures into the site: embed or
  link them, so the picture credits stay with them.
- Do not add tracking parameters to WorldRewind links.
- New places are researched on worldrewind.com itself: inside an embed, a place with no story offers a link there.
