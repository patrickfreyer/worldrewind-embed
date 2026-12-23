---
name: worldrewind-atlas
description: Show history on the WorldRewind globe, story cards and maps by year. Use when someone asks what happened in a place or period, wants to see borders or a map of a past year, is studying world history, or is getting to know a place before a trip.
---

# Using the WorldRewind atlas

WorldRewind is a free atlas of world history. Its connector has four tools:

- `show_globe`: the world in a given year, with the borders of the time and a stamp for each story. Pass `year`, and `lat`, `lon` and `place` to turn the globe toward a place. Pass `story_id` to open a story on the globe, and `zoom` (2 for a continent, 4 for a country) to start closer in.
- `search_stories`: find stories by words and years. Returns ids.
- `show_story`: one story with its article, pictures, film and sources.
- `show_map`: a large labelled map by year (regions, countries, empires, wars or the world), with a blank version for study.

## How to use them well

1. When someone asks about a place and time, call `show_globe` first so they can see it, then answer in your own words. Use what the globe returns (the stories near the place) to point them to a story.
2. When a story fits the question, `show_story` it rather than retelling it. Add context it does not cover.
3. For "map of X in year Y", call `show_map` with the region or the map's own name (such as `balkans` or `partition of india`). If there is no plate for that region, use `show_globe` for that year turned toward the region.
4. When you mention a picture, keep its credit and licence as given.
5. Where the app shows interactive views, the reader already sees the globe and stories. Where it only shows text, end with the
   worldrewind.com link from the result, so they can open it. Do not repeat the whole article back; summarise and add what they asked for.
6. For study help, suggest the blank map from `show_map` for a self-test, and offer a short quiz on the story.
