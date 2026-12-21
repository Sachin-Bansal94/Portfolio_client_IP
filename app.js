const $ = (selector) => document.querySelector(selector);
const theme = $("#theme");
function setTheme(dark) {
  document.body.classList.toggle("dark", dark);
  theme.setAttribute("aria-pressed", dark);
}
try {
  setTheme(localStorage.theme === "dark");
} catch {}
theme.onclick = () => {
  setTheme(!document.body.classList.contains("dark"));
  try {
    localStorage.theme = document.body.classList.contains("dark")
      ? "dark"
      : "light";
  } catch {}
};
const menu = $("#menu"),
  nav = $("nav");
function toggleMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
  if (open) nav.firstElementChild.focus();
}
menu.onclick = () => toggleMenu(!nav.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) toggleMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    toggleMenu(false);
    menu.focus();
  }
});
const paths = [...document.querySelectorAll(".paths button")];
const skills = [
  $("#skills").textContent,
  "SQL · Power BI · Excel · Tableau · Figma · Product metrics · User research",
  "Mineral and metallurgical engineering · Data validation · Inspection planning · Competitive analysis",
];
paths.forEach(
  (button, index) =>
    (button.onclick = () => {
      paths.forEach((item) =>
        item.setAttribute("aria-pressed", item === button),
      );
      $("#skills").textContent = skills[index];
      document.querySelectorAll("article").forEach((item, i) => {
        item.hidden = index !== 0 && Math.floor(i / 2) !== index - 1;
        item.classList.toggle("show", !item.hidden);
      });
    }),
);
document.querySelectorAll("dialog").forEach((dialog) => {
  const close = document.createElement("button");
  close.className = "close";
  close.setAttribute("aria-label", "Close");
  close.textContent = "×";
  close.onclick = () => dialog.close();
  dialog.prepend(close);
  const title = dialog.querySelector("h2,h3");
  title.id = dialog.id + "Title";
  dialog.setAttribute("aria-labelledby", title.id);
});
document.querySelectorAll("[data-open]").forEach(
  (button) =>
    (button.onclick = () => {
      if (nav.classList.contains("open")) menu.focus();
      $("#" + button.dataset.open).showModal();
    }),
);
const player = $("#player");
player.onclose = () => player.querySelector("iframe")?.remove();
document.querySelectorAll("[data-video]").forEach((button) => {
  const id = button.dataset.video,
    title = button.getAttribute("aria-label") || button.textContent;
  const frame = document.createElement("div"),
    img = new Image();
  img.loading = "lazy";
  img.alt = "";
  const base = "https://i.ytimg.com/vi/" + id + "/";
  const highRes = ["ujla3ecgerI", "EIfCKQojC-0"].includes(id);
  img.onerror = () => {
    if (img.src.endsWith("/maxresdefault.jpg"))
      img.src = base + "hqdefault.jpg";
    else img.remove();
  };
  img.src = base + (highRes ? "maxresdefault.jpg" : "hqdefault.jpg");
  frame.append(img);
  button.prepend(frame);
  button.onclick = () => {
    const video = document.createElement("iframe");
    video.title = title;
    video.allow = "autoplay; encrypted-media; picture-in-picture";
    video.allowFullscreen = true;
    video.src =
      "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&mute=1";
    player.querySelector("h3").textContent = title;
    player.querySelector("a").href = "https://youtu.be/" + id;
    player.querySelector("a").before(video);
    player.showModal();
  };
});

// The poster is the only play control. Selecting a chapter never starts audio.
const queue = [...document.querySelectorAll(".cue")];
const posters = [...document.querySelectorAll("#youtube .video")];
let selected = 0;
function selectClip(index) {
  selected = (index + queue.length) % queue.length;
  queue.forEach((btn, i) => {
    btn.setAttribute("aria-pressed", i === selected);
    posters[i].hidden = i !== selected;
  });
  const label = (n) => String(n).padStart(2, "0");
  $(".trackName").textContent =
    label(selected + 1) +
    " / " +
    label(queue.length) +
    " · " +
    queue[selected].dataset.name;
}
queue.forEach((btn, i) => (btn.onclick = () => selectClip(i)));
document
  .querySelectorAll(".transport button")
  .forEach(
    (btn, i) => (btn.onclick = () => selectClip(selected + (i ? 1 : -1))),
  );
document.querySelector(".deck").addEventListener("keydown", (event) => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  const inQueue = event.target.closest(".cue");
  selectClip(selected + (event.key === "ArrowRight" ? 1 : -1));
  if (inQueue) queue[selected].focus();
  else if (event.target.closest(".video")) posters[selected].focus();
});
const tier = $("#tier"),
  category = $("#category");
for (const select of [tier, category]) {
  for (const value of [...new Set(groups.map((row) => row[select.id]))].sort())
    select.add(new Option(value, value));
  select.onchange = renderSales;
}
function renderSales() {
  const outlets = new Map();
  let count = 0,
    sales = 0,
    ratings = 0;
  for (const row of groups) {
    if (
      (tier.value && tier.value !== row.tier) ||
      (category.value && category.value !== row.category)
    )
      continue;
    count += row.count;
    ratings += row.ratings;
    sales += row.sales;
    outlets.set(row.outlet, (outlets.get(row.outlet) || 0) + row.sales);
  }
  const money = (value) =>
    "$" + value.toLocaleString("en-US", { maximumFractionDigits: 0 });
  const ranking = $("#ranking");
  ranking.replaceChildren();
  const summary = $("#summary");
  summary.replaceChildren();
  if (!count) {
    summary.textContent = "No matching records";
    return;
  }
  for (const [label, value] of [
    ["Sales", money(sales)],
    ["Per outlet", money(sales / outlets.size)],
    ["Records", count.toLocaleString("en-US")],
    ["Avg. rating", (ratings / count).toFixed(2)],
  ]) {
    const metric = document.createElement("div");
    const number = document.createElement("strong");
    number.textContent = value;
    metric.append(label, number);
    summary.append(metric);
  }
  const peak = Math.max(...outlets.values());
  for (const [id, total] of [...outlets].sort((a, b) => b[1] - a[1])) {
    const line = document.createElement("div");
    const bar = document.createElement("span");
    bar.style.width = (100 * total) / peak + "%";
    line.append(id, bar, money(total));
    ranking.append(line);
  }
}
renderSales();

const dimensions = [...document.querySelectorAll(".facetsNav button")];
const routes = [
  [
    "How does outlet count change the sales story?",
    "Explore analysis ↘",
    "#work",
  ],
  [
    "What makes an engineering record useful?",
    "Visit bp & Mining 360 ↘",
    "#journey",
  ],
  [
    "From sharing JEE advice to studying audience behaviour.",
    "Watch my talk ↘",
    "#beyond",
  ],
];
dimensions.forEach(
  (button, i) =>
    (button.onclick = () => {
      dimensions.forEach((b) => b.setAttribute("aria-pressed", b === button));
      const [question, label, url] = routes[i];
      $(".route span").textContent = question;
      $(".route a").textContent = label;
      $(".route a").href = url;
      paths[[1, 2, 0][i]].click();
    }),
);
