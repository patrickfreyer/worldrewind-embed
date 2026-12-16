/* WorldRewind history globe for any web page. Docs: https://worldrewind.com/developers
 *
 *   <script src="https://worldrewind.com/widget.js" defer></script>
 *   <world-rewind year="1914" lat="50" lon="15" zoom="2.5">
 *     <a href="https://worldrewind.com/?y=1914&ll=50,15">Europe in 1914 on WorldRewind</a>
 *   </world-rewind>
 *
 * Attributes: year, lat, lon, zoom (1 is the whole globe), story (a story id), map (a map by year slug),
 * timeline="off", height (CSS length, default 520px). Changing year, lat, lon, zoom or story moves the globe
 * without reloading it. Methods: go({ year, lat, lon, zoom }), open(storyId), close().
 * Events (on the element): worldrewind-ready, worldrewind-story (detail: the story), worldrewind-window
 * (detail: { year, to }), worldrewind-close.
 * The link inside the element is shown under the globe as its credit, and is what readers without scripts see.
 */
(() => {
  if (!window.customElements || customElements.get("world-rewind")) return;
  const me = document.currentScript && document.currentScript.src;
  const ORIGIN = me ? new URL(me).origin : "https://worldrewind.com";
  const VIEW = ["year", "lat", "lon", "zoom", "story"];

  class WorldRewind extends HTMLElement {
    static get observedAttributes() { return VIEW.concat(["map", "timeline", "height"]); }

    src() {
      const a = n => this.getAttribute(n), q = new URLSearchParams();
      if (a("year")) q.set("y", a("year"));
      if (a("lat") && a("lon")) q.set("ll", `${a("lat")},${a("lon")}`);
      if (a("zoom")) q.set("z", a("zoom"));
      if (a("story")) q.set("e", a("story"));
      if (a("map")) q.set("map", a("map"));
      if (a("timeline") === "off" || a("timeline") === "0" || a("timeline") === "false") q.set("timeline", "0");
      const s = q.toString();
      return `${ORIGIN}/embed${s ? "?" + s : ""}`;
    }

    connectedCallback() {
      if (this.frame) return;
      this.style.display = this.style.display || "block";
      const f = this.frame = document.createElement("iframe");
      f.src = this.src();
      f.title = this.getAttribute("title") || "WorldRewind history globe";
      f.loading = "lazy";
      f.allow = "fullscreen; clipboard-write";
      f.referrerPolicy = "strict-origin-when-cross-origin";
      f.style.cssText = `display:block;width:100%;height:${this.getAttribute("height") || "520px"};border:0;background:#efe6d2`;
      // the developer's own link becomes the credit line under the globe; without one, write a plain credit
      let credit = this.querySelector("a[href*='worldrewind.com']");
      if (!credit) {
        credit = document.createElement("a");
        credit.href = ORIGIN + "/";
        credit.textContent = "History globe by WorldRewind";
        this.appendChild(credit);
      }
      credit.style.cssText += ";display:inline-block;margin-top:6px;font-size:13px;color:inherit;opacity:.75";
      this.insertBefore(f, this.firstChild);
      this._msg = ev => {
        if (ev.source !== f.contentWindow || ev.origin !== ORIGIN) return;
        const d = ev.data;
        if (!d || typeof d.type !== "string" || !d.type.startsWith("worldrewind:")) return;
        const name = d.type.slice(12);
        if (name === "ready") this.ready = true;
        const detail = name === "story" ? d.story : name === "window" ? { year: d.year, to: d.to } : {};
        this.dispatchEvent(new CustomEvent("worldrewind-" + name, { detail, bubbles: true }));
      };
      window.addEventListener("message", this._msg);
    }

    disconnectedCallback() { if (this._msg) window.removeEventListener("message", this._msg); }

    attributeChangedCallback(name, was, now) {
      if (!this.frame || was === now) return;
      if (name === "height") { this.frame.style.height = now || "520px"; return; }
      if (!this.ready || !VIEW.includes(name)) { this.frame.src = this.src(); return; }
      const a = n => (this.getAttribute(n) === null ? undefined : +this.getAttribute(n));
      if (name === "story") return now ? this.open(now) : this.close();
      this.go({ year: a("year"), lat: a("lat"), lon: a("lon"), zoom: a("zoom") });
    }

    post(m) { if (this.frame && this.frame.contentWindow) this.frame.contentWindow.postMessage(m, ORIGIN); }
    go(view) { this.post(Object.assign({ type: "worldrewind:go" }, view)); }
    open(story) { this.post({ type: "worldrewind:open", story }); }
    close() { this.post({ type: "worldrewind:close" }); }
  }
  customElements.define("world-rewind", WorldRewind);
})();
