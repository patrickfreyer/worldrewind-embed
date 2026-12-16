// WorldRewind globe in React. Load the element once, for example in index.html:
//   <script src="https://worldrewind.com/widget.js" defer></script>
// React 19 passes props to custom elements as attributes or properties and supports their events.
import { useEffect, useRef } from "react";

export function HistoryGlobe({ year, lat, lon, zoom = 2.5, story, onStory }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !onStory) return;
    const handler = e => onStory(e.detail);
    el.addEventListener("worldrewind-story", handler);
    return () => el.removeEventListener("worldrewind-story", handler);
  }, [onStory]);
  return (
    <world-rewind ref={ref} year={year} lat={lat} lon={lon} zoom={zoom} story={story}>
      <a href={`https://worldrewind.com/?y=${year}&ll=${lat},${lon}`}>History globe by WorldRewind</a>
    </world-rewind>
  );
}
