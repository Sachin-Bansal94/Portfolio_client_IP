// Public channel listing only. Counts keep the precision shown on YouTube.
const channel = "https://www.youtube.com/@indupatelvlogs4734/videos";
const snapshot = "21 Dec 2026";
const films = [
  {
    id: "Z1D6tPSXeGw",
    title: "The final month",
    topic: "JEE preparation",
    views: "1.1K",
    duration: "6:57",
  },
  {
    id: "EIfCKQojC-0",
    title: "First semester done",
    topic: "Campus diary",
    views: "2.7K",
    duration: "0:29",
  },
  {
    id: "ujla3ecgerI",
    title: "The last ride",
    topic: "Farewell 2025",
    views: "553",
    duration: "14:47",
  },
];
const playlist = [...films].reverse();
const number = (i) => String(i + 1).padStart(2, "0");
function seconds(film) {
  const [min, sec] = film.duration.split(":").map(Number);
  return min * 60 + sec;
}
function views(film) {
  return film.views.endsWith("K")
    ? Math.round(Number(film.views.slice(0, -1)) * 1000)
    : Number(film.views);
}
const duration = films.reduce((sum, f) => sum + seconds(f), 0);
const source = `<a class="sourceDate" href="${channel}">Public YouTube figures · ${snapshot} ↗</a>`;
const thumbnail = (f) =>
  `<img loading="lazy" src="https://i.ytimg.com/vi/${f.id}/hqdefault.jpg" alt="" width="480" height="360">`;
export function studio() {
  return `<section class="wrap" id="youtube" aria-labelledby="studio-heading">
 <div class="studioHead"><h3 id="studio-heading">YouTube channel</h3><span>934 subscribers · 241 videos</span>${source}</div>
 <div class="deck">
 <div class="screen">
 ${playlist.map((f, i) => `<button class="video" data-video="${f.id}" ${i ? "hidden" : ""} aria-label="Play · ${f.duration} ${f.title}"><div><img alt="" loading="lazy" src="https://i.ytimg.com/vi/${f.id}/${f.id === "Z1D6tPSXeGw" ? "hqdefault" : "maxresdefault"}.jpg"></div><span class="playText">Play · ${f.duration}</span><span class="filmTitle">${f.title}</span></button>`).join("")}
 <div class="transport"><div aria-live="polite" class="trackName">01 / ${number(playlist.length - 1)} · ${playlist[0].title}</div><button aria-label="Previous video">←</button><button aria-label="Next video">→</button></div>
 </div>
 <div class="queue"><div class="queueHead">Selected uploads <span>${Math.floor(duration / 60)} min ${duration % 60} sec</span></div>
 ${playlist.map((f, i) => `<button class="cue" aria-pressed="${i === 0}" data-name="${f.title}"><span class="cueNum">${number(i)}</span><span class="still">${thumbnail(f)}</span><span class="cueText">${f.title}<span>${f.topic} · ${f.duration}</span></span><span class="cueViews">${f.views}<span>views</span></span></button>`).join("")}
 <a class="channelLink" href="${channel}">View channel ↗</a></div>
 </div>
 </section>`;
}
export function labFigure() {
  const peak = Math.max(...films.map(views));
  return `<div class="labFigure"><small>Public views / 3 selected videos</small>${films.map((f) => `<div>${f.title}<strong>${f.views}</strong><span style="width:${(100 * views(f)) / peak}%"></span></div>`).join("")}${source}</div>`;
}
export function comparison() {
  const maxViews = Math.max(...films.map(views)),
    maxTime = Math.max(...films.map(seconds));
  return `<section id="compare" aria-labelledby="compare-title">
<div class="label">Public sample · YouTube</div>
<h2 id="compare-title">Content comparison</h2>
<fieldset class="comparison"><legend class="sr">Compare the featured videos by</legend>
<input type="radio" name="measure" id="byViews" checked><label for="byViews">Views</label>
<input type="radio" name="measure" id="byTime"><label for="byTime">Runtime</label>
<div class="chartRows">
${films.map((f) => `<a href="https://youtu.be/${f.id}" class="chartRow"><span class="still">${thumbnail(f)}</span><span class="chartTitleText">${f.title} ↗</span><span class="barTrack" style="--views:${views(f) / maxViews};--time:${seconds(f) / maxTime}"></span><span class="values"><span class="viewMeasure">${f.views}</span><span class="timeMeasure">${f.duration}</span></span></a>`).join("")}
</div>
<p class="viewMeasure"><strong>29 seconds, 2.7K views.</strong> The shortest clip attracted the most views of these three. Would a short campus clip help people discover a longer story?</p>
<p class="timeMeasure"><strong>14:47 from start to finish.</strong> The farewell ride is the longest video. Runtime tells us how much there is to watch. We need watch time to learn how long people stayed.</p>
</fieldset>
<div class="chartFoot">${source}<span>Views as displayed, rounded by YouTube. Runtime in minutes and seconds.</span></div>
</section>`;
}
