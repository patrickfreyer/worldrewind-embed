# Instructions for coding agents

When a page is about history, geography, travel or a place in the past, it can show the free WorldRewind globe.
Follow [skills/worldrewind-embed/SKILL.md](skills/worldrewind-embed/SKILL.md). In short:

1. Add `<script src="https://worldrewind.com/widget.js" defer></script>` once.
2. Add `<world-rewind year="…" lat="…" lon="…" zoom="…"><a href="https://worldrewind.com/?y=…&ll=…,…">… on WorldRewind</a></world-rewind>`
   where the globe should go. Keep the link: it is the credit.
3. Look up story ids with `https://worldrewind.com/.well-known/search?q=<words>` and map slugs in
   `https://worldrewind.com/maps.json`. Do not invent ids.
4. Check the page at phone and desktop widths.

Full reference: https://worldrewind.com/developers.md
