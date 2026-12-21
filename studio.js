const q = (s) => document.querySelector(s);
const fmt = (n, d = 2) =>
  n == null ? "—" : n.toLocaleString("en-US", { maximumFractionDigits: d });
const pct = (n, t) => (t ? fmt((100 * n) / t, 1) + "%" : "—");
const labels = [
  "Views",
  "Watch hours",
  "Subscriber change",
  "Impressions",
  "CTR",
];
const options = [...labels, "Subs / 1k views", "Duration (s)"];
const sum = (rows, i) => rows.reduce((a, r) => a + (r.m[i] ?? 0), 0);
const card = (title, text) =>
  "<div><h3>" + title + "</h3><p>" + text + "</p></div>";
const cells = (values, tag = "td") =>
  "<tr>" +
  values.map((v) => "<" + tag + ">" + v + "</" + tag + ">").join("") +
  "</tr>";
const rank = (v, i) =>
  i === 5
    ? v.m[0] && v.m[2] != null
      ? (1000 * v.m[2]) / v.m[0]
      : null
    : i === 6
      ? v.length
      : v.m[i];
let current, points;
function chart(mode) {
  const series = new Map();
  for (const [day, views] of Object.entries(current.days)) {
    const key =
      mode === "Daily"
        ? day
        : mode === "Monthly"
          ? day.slice(0, 7)
          : day.slice(0, 4) + " Q" + Math.ceil(Number(day.slice(5, 7)) / 3);
    series.set(key, (series.get(key) ?? 0) + views);
  }
  points = [...series];
  const peak = Math.max(...series.values());
  q("#scale").textContent = "Scale · 0 to " + fmt(peak) + " views";
  const coordinates = points.map(([, v], i) => [
    (1000 * i) / (points.length - 1),
    200 - (200 * v) / Math.max(1, peak),
  ]);
  const path = coordinates.map((x) => x.join(",")).join(" ");
  q("#plot").innerHTML =
    `<svg aria-hidden="true" viewBox="0 0 1000 200" preserveAspectRatio="none"><polygon points="0,200 ${path} 1000,200" /><polyline points="${path}" /></svg><div class="pointMarker"></div>`;
  q("#trend").innerHTML =
    cells(["Period", "Views"], "th") +
    points.map(([k, v]) => cells([k, fmt(v)])).join("");
  q(".axes").innerHTML =
    "<span>" + points[0][0] + "</span><span>" + points.at(-1)[0] + "</span>";
  const cursor = q("#cursor");
  cursor.max = points.length - 1;
  cursor.value = points.findIndex((x) => x[1] === peak);
  cursor.oninput = () => {
    const [period, views] = points[cursor.value];
    q("#readout").textContent = period + " · " + fmt(views) + " views";
    cursor.setAttribute("aria-valuetext", q("#readout").textContent);
    const [x, y] = coordinates[Number(cursor.value)];
    const marker = q(".pointMarker");
    marker.style.left = x / 10 + "%";
    marker.style.top = y / 2 + "%";
  };
  cursor.oninput();
  q("#plot").onpointermove = (e) => {
    const rect = q("#plot").getBoundingClientRect();
    cursor.value = Math.floor(
      ((e.clientX - rect.left) * points.length) / rect.width,
    );
    cursor.oninput();
  };
  q("#grain")
    .querySelectorAll("button")
    .forEach((b) => b.setAttribute("aria-pressed", b.textContent === mode));
}
function plotVideos(rows) {
  const videos = rows.filter((v) => v.m[0] != null && v.m[1] != null);
  const graph = q("#scatter"),
    label = q("#pointLabel");
  graph.replaceChildren();
  label.textContent = "No matching videos with reported views and hours.";
  delete graph.dataset.x;
  delete graph.dataset.y;
  if (!videos.length) return;
  const maxX = Math.max(1, ...videos.map((v) => v.m[0]));
  const maxY = Math.max(0.0001, ...videos.map((v) => v.m[1]));
  const scale = q("#scaling").value === "sqrt" ? Math.sqrt : (value) => value;
  graph.dataset.x = "0 – " + fmt(maxX) + " views";
  graph.dataset.y = "0 – " + fmt(maxY, 4) + " watch hours";
  const fraction = q("#scaling").value === "sqrt" ? 0.25 : 0.5;
  const tick = document.createElement("small");
  tick.className = "midpoint";
  tick.textContent = fmt(maxY * fraction, 3) + " h";
  graph.append(tick);
  const show = (v, point) => {
    graph.querySelector(".active")?.classList.remove("active");
    point.classList.add("active");
    label.textContent =
      v.name + " · " + fmt(v.m[0]) + " views · " + fmt(v.m[1], 4) + " hours";
  };
  for (const v of videos) {
    const point = document.createElement("span");
    point.style.left = 100 * scale(v.m[0] / maxX) + "%";
    point.style.bottom = 100 * scale(v.m[1] / maxY) + "%";
    point.onpointerenter = point.onclick = () => show(v, point);
    point.title = v.name;
    graph.append(point);
  }
  show(videos[0], graph.querySelector("span"));
}
function table() {
  const i = q("#sort").selectedIndex,
    segment = q("#segment").selectedIndex;
  const rows = current.records
    .filter(
      (v) =>
        v.name
          .toLowerCase()
          .includes(q("#search").value.trim().toLowerCase()) &&
        (!segment || segment === (v.length <= 60 ? 1 : 2)),
    )
    .sort((a, b) => (rank(b, i) ?? -Infinity) - (rank(a, i) ?? -Infinity));
  plotVideos(rows);
  const known = rows.filter((r) => r.m[1] != null);
  q("#count").textContent =
    rows.length +
    (rows.length === 1 ? " video · " : " videos · ") +
    known.length +
    " with watch time · " +
    (known.length
      ? fmt(sum(known, 1) / known.length) + " hours per reporting video"
      : "No watch data");
  const best = rows.filter((r) => rank(r, i) != null).slice(0, 5);
  const max = Math.max(1, ...best.map((r) => rank(r, i)));
  q("#topRows").innerHTML = best
    .map(
      (r) =>
        "<div><span>" +
        r.name +
        '</span><span><b style="width:' +
        (Math.max(0, rank(r, i)) / max) * 100 +
        '%"></b></span><span>' +
        fmt(rank(r, i)) +
        (i === 4 ? "%" : "") +
        "</span></div>",
    )
    .join("");
  q("#leaders").innerHTML =
    cells(["Video", ...options, "Published"], "th") +
    rows
      .map((v) =>
        cells([
          v.name,
          ...options.map(
            (_, j) =>
              fmt(rank(v, j), j === 1 ? 4 : 2) +
              (j === 4 && v.m[4] != null ? "%" : ""),
          ),
          v.published,
        ]),
      )
      .join("");
}
function reset() {
  q("#scaling").selectedIndex = 0;
  q("#search").value = "";
  q("#sort").selectedIndex = q("#segment").selectedIndex = 0;
  table();
}
function show(index) {
  current = snapshots[index];
  const { start, end, last, total, records, quality: a } = current;
  const [views, hours, subs, imp, ctr] = total;
  q("#windows")
    .querySelectorAll("button")
    .forEach((b, i) => b.setAttribute("aria-pressed", i === index));
  q("#dates").textContent =
    "Export " +
    start +
    " to " +
    end +
    " · Daily data through " +
    last +
    " · " +
    a.days +
    " days";
  q("#kpis").innerHTML = labels
    .map(
      (k, i) =>
        "<div>" +
        k +
        "<strong>" +
        fmt(total[i], i === 1 ? 4 : 2) +
        (i === 4 ? "%" : "") +
        "</strong></div>",
    )
    .join("");
  q("#grain").replaceChildren();
  for (const mode of index ? ["Daily"] : ["Monthly", "Quarterly"]) {
    const b = document.createElement("button");
    b.textContent = mode;
    b.onclick = () => chart(mode);
    q("#grain").append(b);
  }
  chart(index ? "Daily" : "Monthly");
  q("#caption").textContent =
    "Based on daily channel totals. Edge periods may be partial. Reported subscriber change is a period metric. The two windows overlap.";
  const top = (i) =>
    records.filter((r) => r.m[i] != null).sort((a, b) => b.m[i] - a.m[i]);
  const lead = top(1)[0],
    first = top(0)[0],
    five = sum(top(0).slice(0, 5), 0);
  const prior = Object.values(snapshots[0].days)
    .slice(-56, -28)
    .reduce((x, y) => x + y, 0);
  q("#insights").innerHTML =
    card(
      "Where time went",
      lead.name +
        " earned " +
        pct(lead.m[1], hours) +
        " of channel watch time from " +
        pct(lead.m[0], views) +
        " of views. " +
        (first === lead
          ? "It also led on views."
          : first.name + " led on views.") +
        " The five most viewed videos accounted for " +
        pct(five, views) +
        " of channel views.",
    ) +
    card(
      index ? "A matched comparison" : "Depth of viewing",
      (index
        ? fmt(views) +
          " views against " +
          fmt(prior) +
          " in the previous 28 days (" +
          pct(views - prior, prior) +
          " higher). "
        : "") +
        fmt((hours * 3600) / views, 1) +
        " seconds watched per view. Net subscriber change was " +
        fmt((subs * 1000) / views) +
        " per 1,000 views.",
    );
  q("#quality").textContent =
    a.rows +
    " records · " +
    fmt(a.sums[0]) +
    " known views vs " +
    fmt(views) +
    " channel views. " +
    a.missing[0] +
    " records lack views, hours and subscriber change. Studio’s chart CSV covers " +
    a.chartVideos +
    " videos and " +
    fmt(a.chartViews) +
    " views. Channel totals remain authoritative.";
  const cohorts = {};
  for (const r of records) {
    const key =
      r.published.slice(0, 4) + (r.length <= 60 ? " · ≤60s" : " · >60s");
    (cohorts[key] ??= []).push(r);
  }
  q("#cohorts").innerHTML =
    cells(
      ["Cohort", "Videos", "Videos with views data", "Views", "Hours"],
      "th",
    ) +
    Object.entries(cohorts)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([k, rows]) => {
        const known = rows.filter((r) => r.m[0] != null);
        return cells([
          k,
          rows.length,
          known.length,
          ...[0, 1].map((i) => (known.length ? fmt(sum(known, i), 4) : "—")),
        ]);
      })
      .join("");
  const short = records.filter((r) => r.length <= 60);
  q("#durationFinding").textContent =
    "Videos up to 60 seconds account for " +
    pct(sum(short, 0), a.sums[0]) +
    " of known video views and " +
    pct(sum(short, 1), a.sums[1]) +
    " of known watch hours. Duration alone cannot explain the difference. Topics and publication dates also vary.";
  const candidate = top(3).find(
    (v) => v.m[3] >= 10000 && v.m[4] != null && v.m[4] < ctr,
  );
  q("#experiments").innerHTML =
    card(
      "A discovery test",
      candidate
        ? candidate.name +
            " received " +
            fmt(candidate.m[3]) +
            " impressions at " +
            candidate.m[4] +
            "% CTR, below " +
            ctr +
            "% overall. Test a clearer thumbnail while monitoring watch time. Audience mix could explain the difference."
        : "No video reached the 10,000-impression screening threshold. Gather more exposure before testing small CTR differences.",
    ) +
    card(
      "A follow-up worth testing",
      index
        ? "Compare a campus follow-up with another upload of similar length. Track watch hours and subscriber change over matched first weeks. The small sample limits inference."
        : "Studio reported a net subscriber change of " +
            fmt(lead.m[2]) +
            " for " +
            lead.name +
            ". Test a related follow-up and compare change per 1,000 views with similar uploads over 28 days. Attribution is incomplete.",
    );
  reset();
}
options.forEach((k) => q("#sort").add(new Option("Rank by " + k)));
q("#windows")
  .querySelectorAll("button")
  .forEach((b, i) => (b.onclick = () => show(i)));
q("#search").oninput = q("#sort").onchange = q("#segment").onchange = table;
q("#scaling").onchange = table;
q("#reset").onclick = reset;
show(0);
