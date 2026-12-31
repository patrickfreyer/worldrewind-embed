# WorldRewind for Claude

Rewind any place to any decade, right inside Claude. This plugin connects Claude to [WorldRewind](https://worldrewind.com), a free interactive atlas of world history:

- **The globe:** the world as it was in any year, with the borders of the time, drawn in ink and wash. Turn it, move the timeline and click a stamp to read a story
- **Stories:** short original articles with pictures and film from the time, each credited, and their sources
- **Maps by year:** large labelled maps such as Europe in 1914, with a blank version for study

The views are MCP Apps, so they appear as interactive cards in Claude on the web and on desktop. Other MCP clients get the same answers as text.

## Add it

**In Claude (web, desktop):** Settings, Connectors, Add custom connector, then paste `https://worldrewind.com/mcp`. No account or key is needed.

**In Claude Code:**

```
/plugin marketplace add patrickfreyer/worldrewind-embed
/plugin install worldrewind@worldrewind
```

or add only the connector: `claude mcp add --transport http worldrewind https://worldrewind.com/mcp`

## Try

- "Show me the world in 1848"
- "What was happening around Petrograd in 1917?"
- "Map of Europe in 1914, and walk me through the alliances"
- "Find stories about revolutions in the 1900s"

## Privacy

The connector only reads public WorldRewind data and needs no sign-in. Claude sends WorldRewind the tool arguments, such as a year or a place, never your conversation. WorldRewind does not save them: it counts, as daily totals, which tool was called and which kind of app connected.

What the plugin runs and fetches: it contains no code that runs on your computer. It adds one remote MCP server, `https://worldrewind.com/mcp`, and two skills, one that tells Claude when to use it and one for putting the globe on a web page. The interactive views load from worldrewind.com, and the pictures in them come from Wikimedia Commons (`upload.wikimedia.org`). When Claude blocks a picture from another site, the view asks worldrewind.com to fetch that picture and pass it back. Nothing else is sent anywhere.

Full privacy notice: [worldrewind.com/privacy](https://worldrewind.com/privacy)

## Licence

The plugin files are under the MIT licence (see `LICENSE`). Stories and maps belong to WorldRewind, and each picture keeps its own Commons licence and credit.
