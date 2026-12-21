const groups = [{"tier":"Tier 1","outlet":"OUT019","category":"Baking Goods","count":43,"sales":5418.7856,"ratings":168.8},{"tier":"Tier 1","outlet":"OUT019","category":"Breads","count":16,"sales":2199.9716,"ratings":64.6},{"tier":"Tier 1","outlet":"OUT019","category":"Breakfast","count":10,"sales":1282.5862,"ratings":35.3},{"tier":"Tier 1","outlet":"OUT019","category":"Canned","count":38,"sales":5528.6794,"ratings":145.10000000000002},{"tier":"Tier 1","outlet":"OUT019","category":"Dairy","count":49,"sales":6831.4816,"ratings":191.9},{"tier":"Tier 1","outlet":"OUT019","category":"Frozen Foods","count":49,"sales":6390.6536,"ratings":196.7},{"tier":"Tier 1","outlet":"OUT019","category":"Fruits and Vegetables","count":73,"sales":10633.7312,"ratings":293},{"tier":"Tier 1","outlet":"OUT019","category":"Hard Drinks","count":8,"sales":770.799,"ratings":30.7},{"tier":"Tier 1","outlet":"OUT019","category":"Health and Hygiene","count":30,"sales":3970.8918,"ratings":125.49999999999999},{"tier":"Tier 1","outlet":"OUT019","category":"Household","count":52,"sales":8260.0252,"ratings":213.99999999999997},{"tier":"Tier 1","outlet":"OUT019","category":"Meat","count":32,"sales":4456.8414,"ratings":126.7},{"tier":"Tier 1","outlet":"OUT019","category":"Others","count":17,"sales":2225.6088,"ratings":69.5},{"tier":"Tier 1","outlet":"OUT019","category":"Seafood","count":6,"sales":812.1076,"ratings":25.1},{"tier":"Tier 1","outlet":"OUT019","category":"Snack Foods","count":75,"sales":10678.0848,"ratings":302.09999999999997},{"tier":"Tier 1","outlet":"OUT019","category":"Soft Drinks","count":26,"sales":3670.3818,"ratings":102.39999999999999},{"tier":"Tier 1","outlet":"OUT019","category":"Starchy Foods","count":4,"sales":676.9528,"ratings":18},{"tier":"Tier 1","outlet":"OUT046","category":"Baking Goods","count":76,"sales":9460.9916,"ratings":297.1},{"tier":"Tier 1","outlet":"OUT046","category":"Breads","count":26,"sales":3948.9966,"ratings":100.60000000000001},{"tier":"Tier 1","outlet":"OUT046","category":"Breakfast","count":10,"sales":1195.1556,"ratings":39.099999999999994},{"tier":"Tier 1","outlet":"OUT046","category":"Canned","count":72,"sales":10025.006,"ratings":290},{"tier":"Tier 1","outlet":"OUT046","category":"Dairy","count":78,"sales":11265.7966,"ratings":311.20000000000005},{"tier":"Tier 1","outlet":"OUT046","category":"Frozen Foods","count":108,"sales":14682.9476,"ratings":425.5},{"tier":"Tier 1","outlet":"OUT046","category":"Fruits and Vegetables","count":126,"sales":19713.7224,"ratings":490.19999999999993},{"tier":"Tier 1","outlet":"OUT046","category":"Hard Drinks","count":20,"sales":2751.2696,"ratings":79.7},{"tier":"Tier 1","outlet":"OUT046","category":"Health and Hygiene","count":56,"sales":7360.2402,"ratings":226.20000000000005},{"tier":"Tier 1","outlet":"OUT046","category":"Household","count":103,"sales":15436.031,"ratings":421.1},{"tier":"Tier 1","outlet":"OUT046","category":"Meat","count":44,"sales":6436.1938,"ratings":173.60000000000002},{"tier":"Tier 1","outlet":"OUT046","category":"Others","count":22,"sales":3121.902,"ratings":79.9},{"tier":"Tier 1","outlet":"OUT046","category":"Seafood","count":6,"sales":1054.9904,"ratings":26},{"tier":"Tier 1","outlet":"OUT046","category":"Snack Foods","count":120,"sales":17242.5776,"ratings":480.49999999999983},{"tier":"Tier 1","outlet":"OUT046","category":"Soft Drinks","count":48,"sales":6215.8902,"ratings":184.3},{"tier":"Tier 1","outlet":"OUT046","category":"Starchy Foods","count":15,"sales":2201.6586,"ratings":56.3},{"tier":"Tier 1","outlet":"OUT049","category":"Baking Goods","count":66,"sales":8132.2102,"ratings":263.19999999999993},{"tier":"Tier 1","outlet":"OUT049","category":"Breads","count":25,"sales":3636.0996,"ratings":103},{"tier":"Tier 1","outlet":"OUT049","category":"Breakfast","count":13,"sales":1672.8134,"ratings":53.5},{"tier":"Tier 1","outlet":"OUT049","category":"Canned","count":67,"sales":8995.574,"ratings":263},{"tier":"Tier 1","outlet":"OUT049","category":"Dairy","count":78,"sales":11818.2262,"ratings":313},{"tier":"Tier 1","outlet":"OUT049","category":"Frozen Foods","count":93,"sales":13052.5588,"ratings":371.89999999999986},{"tier":"Tier 1","outlet":"OUT049","category":"Fruits and Vegetables","count":138,"sales":19778.5388,"ratings":552.3999999999999},{"tier":"Tier 1","outlet":"OUT049","category":"Hard Drinks","count":30,"sales":3801.4496,"ratings":119.69999999999999},{"tier":"Tier 1","outlet":"OUT049","category":"Health and Hygiene","count":52,"sales":6868.2482,"ratings":205.29999999999998},{"tier":"Tier 1","outlet":"OUT049","category":"Household","count":95,"sales":13937.5676,"ratings":386.29999999999995},{"tier":"Tier 1","outlet":"OUT049","category":"Meat","count":47,"sales":6127.3942,"ratings":188.4},{"tier":"Tier 1","outlet":"OUT049","category":"Others","count":17,"sales":2489.5288,"ratings":69.1},{"tier":"Tier 1","outlet":"OUT049","category":"Seafood","count":7,"sales":999.8264,"ratings":27.7},{"tier":"Tier 1","outlet":"OUT049","category":"Snack Foods","count":139,"sales":20891.9616,"ratings":543.4999999999998},{"tier":"Tier 1","outlet":"OUT049","category":"Soft Drinks","count":46,"sales":5734.2012,"ratings":183.09999999999997},{"tier":"Tier 1","outlet":"OUT049","category":"Starchy Foods","count":17,"sales":2540.6612,"ratings":63.39999999999999},{"tier":"Tier 2","outlet":"OUT017","category":"Baking Goods","count":73,"sales":8848.1344,"ratings":292.1},{"tier":"Tier 2","outlet":"OUT017","category":"Breads","count":22,"sales":3051.2562,"ratings":81.7},{"tier":"Tier 2","outlet":"OUT017","category":"Breakfast","count":12,"sales":1840.1764,"ratings":45.8},{"tier":"Tier 2","outlet":"OUT017","category":"Canned","count":69,"sales":9527.2348,"ratings":272.69999999999993},{"tier":"Tier 2","outlet":"OUT017","category":"Dairy","count":74,"sales":10934.7598,"ratings":296.4},{"tier":"Tier 2","outlet":"OUT017","category":"Frozen Foods","count":106,"sales":14238.4854,"ratings":418.49999999999994},{"tier":"Tier 2","outlet":"OUT017","category":"Fruits and Vegetables","count":127,"sales":18456.7652,"ratings":508.09999999999985},{"tier":"Tier 2","outlet":"OUT017","category":"Hard Drinks","count":22,"sales":3171.8312,"ratings":91.80000000000001},{"tier":"Tier 2","outlet":"OUT017","category":"Health and Hygiene","count":61,"sales":7989.1896,"ratings":246.19999999999996},{"tier":"Tier 2","outlet":"OUT017","category":"Household","count":95,"sales":14096.0674,"ratings":362.90000000000003},{"tier":"Tier 2","outlet":"OUT017","category":"Meat","count":44,"sales":5923.5304,"ratings":185.29999999999998},{"tier":"Tier 2","outlet":"OUT017","category":"Others","count":16,"sales":2320.2892,"ratings":66.9},{"tier":"Tier 2","outlet":"OUT017","category":"Seafood","count":5,"sales":721.4956,"ratings":20.3},{"tier":"Tier 2","outlet":"OUT017","category":"Snack Foods","count":128,"sales":18102.8072,"ratings":513.3},{"tier":"Tier 2","outlet":"OUT017","category":"Soft Drinks","count":54,"sales":7280.3596,"ratings":213.1},{"tier":"Tier 2","outlet":"OUT017","category":"Starchy Foods","count":18,"sales":2601.578,"ratings":71.89999999999999},{"tier":"Tier 2","outlet":"OUT035","category":"Baking Goods","count":68,"sales":8535.1218,"ratings":267.20000000000005},{"tier":"Tier 2","outlet":"OUT035","category":"Breads","count":29,"sales":4183.211,"ratings":110.1},{"tier":"Tier 2","outlet":"OUT035","category":"Breakfast","count":10,"sales":1439.299,"ratings":33.5},{"tier":"Tier 2","outlet":"OUT035","category":"Canned","count":79,"sales":11340.1506,"ratings":321.1},{"tier":"Tier 2","outlet":"OUT035","category":"Dairy","count":71,"sales":10799.2578,"ratings":278.1},{"tier":"Tier 2","outlet":"OUT035","category":"Frozen Foods","count":92,"sales":13248.1962,"ratings":365.39999999999986},{"tier":"Tier 2","outlet":"OUT035","category":"Fruits and Vegetables","count":129,"sales":18299.3316,"ratings":509.69999999999965},{"tier":"Tier 2","outlet":"OUT035","category":"Hard Drinks","count":22,"sales":2965.8706,"ratings":81.5},{"tier":"Tier 2","outlet":"OUT035","category":"Health and Hygiene","count":50,"sales":6597.9568,"ratings":200.99999999999994},{"tier":"Tier 2","outlet":"OUT035","category":"Household","count":102,"sales":15873.0616,"ratings":411.20000000000005},{"tier":"Tier 2","outlet":"OUT035","category":"Meat","count":43,"sales":6445.1756,"ratings":175.8},{"tier":"Tier 2","outlet":"OUT035","category":"Others","count":16,"sales":2236.3958,"ratings":65},{"tier":"Tier 2","outlet":"OUT035","category":"Seafood","count":8,"sales":1018.5372,"ratings":31.499999999999996},{"tier":"Tier 2","outlet":"OUT035","category":"Snack Foods","count":140,"sales":20437.2228,"ratings":547.9999999999999},{"tier":"Tier 2","outlet":"OUT035","category":"Soft Drinks","count":52,"sales":6853.4634,"ratings":196.5},{"tier":"Tier 2","outlet":"OUT035","category":"Starchy Foods","count":19,"sales":2831.6552,"ratings":72.79999999999998},{"tier":"Tier 2","outlet":"OUT045","category":"Baking Goods","count":70,"sales":9257.2542,"ratings":282.30000000000007},{"tier":"Tier 2","outlet":"OUT045","category":"Breads","count":33,"sales":4327.271,"ratings":130.09999999999997},{"tier":"Tier 2","outlet":"OUT045","category":"Breakfast","count":10,"sales":1567.8248,"ratings":41.1},{"tier":"Tier 2","outlet":"OUT045","category":"Canned","count":74,"sales":10957.568,"ratings":303},{"tier":"Tier 2","outlet":"OUT045","category":"Dairy","count":69,"sales":10080.9198,"ratings":270.7},{"tier":"Tier 2","outlet":"OUT045","category":"Frozen Foods","count":81,"sales":11537.898,"ratings":318.79999999999995},{"tier":"Tier 2","outlet":"OUT045","category":"Fruits and Vegetables","count":143,"sales":20512.2824,"ratings":557.1999999999997},{"tier":"Tier 2","outlet":"OUT045","category":"Hard Drinks","count":28,"sales":3656.0026,"ratings":105.4},{"tier":"Tier 2","outlet":"OUT045","category":"Health and Hygiene","count":55,"sales":6993.342,"ratings":220.70000000000005},{"tier":"Tier 2","outlet":"OUT045","category":"Household","count":99,"sales":14649.6368,"ratings":399.4},{"tier":"Tier 2","outlet":"OUT045","category":"Meat","count":38,"sales":5610.4282,"ratings":153.00000000000003},{"tier":"Tier 2","outlet":"OUT045","category":"Others","count":20,"sales":2537.3322,"ratings":78.1},{"tier":"Tier 2","outlet":"OUT045","category":"Seafood","count":9,"sales":1212.3534,"ratings":30.5},{"tier":"Tier 2","outlet":"OUT045","category":"Snack Foods","count":133,"sales":19390.6772,"ratings":523.9000000000001},{"tier":"Tier 2","outlet":"OUT045","category":"Soft Drinks","count":51,"sales":6461.9734,"ratings":201.30000000000004},{"tier":"Tier 2","outlet":"OUT045","category":"Starchy Foods","count":16,"sales":2190.0162,"ratings":63.3},{"tier":"Tier 3","outlet":"OUT010","category":"Baking Goods","count":42,"sales":5328.4502,"ratings":170},{"tier":"Tier 3","outlet":"OUT010","category":"Breads","count":17,"sales":2632.9732,"ratings":67.6},{"tier":"Tier 3","outlet":"OUT010","category":"Breakfast","count":9,"sales":1510.9266,"ratings":34.3},{"tier":"Tier 3","outlet":"OUT010","category":"Canned","count":35,"sales":4551.2196,"ratings":138.8},{"tier":"Tier 3","outlet":"OUT010","category":"Dairy","count":43,"sales":6707.8582,"ratings":171.80000000000004},{"tier":"Tier 3","outlet":"OUT010","category":"Frozen Foods","count":54,"sales":7359.7874,"ratings":217.89999999999998},{"tier":"Tier 3","outlet":"OUT010","category":"Fruits and Vegetables","count":79,"sales":10789.6834,"ratings":313.59999999999997},{"tier":"Tier 3","outlet":"OUT010","category":"Hard Drinks","count":16,"sales":2041.7454,"ratings":65.5},{"tier":"Tier 3","outlet":"OUT010","category":"Health and Hygiene","count":37,"sales":4993.1316,"ratings":145.6},{"tier":"Tier 3","outlet":"OUT010","category":"Household","count":67,"sales":9822.0842,"ratings":261},{"tier":"Tier 3","outlet":"OUT010","category":"Meat","count":34,"sales":4624.2074,"ratings":136.40000000000003},{"tier":"Tier 3","outlet":"OUT010","category":"Others","count":10,"sales":1241.6564,"ratings":36},{"tier":"Tier 3","outlet":"OUT010","category":"Seafood","count":4,"sales":626.0546,"ratings":16.1},{"tier":"Tier 3","outlet":"OUT010","category":"Snack Foods","count":71,"sales":10649.7554,"ratings":288.4000000000001},{"tier":"Tier 3","outlet":"OUT010","category":"Soft Drinks","count":28,"sales":4002.987,"ratings":110.39999999999999},{"tier":"Tier 3","outlet":"OUT010","category":"Starchy Foods","count":9,"sales":1249.046,"ratings":33.89999999999999},{"tier":"Tier 3","outlet":"OUT013","category":"Baking Goods","count":73,"sales":9431.7492,"ratings":293.30000000000007},{"tier":"Tier 3","outlet":"OUT013","category":"Breads","count":25,"sales":3343.974,"ratings":96.30000000000001},{"tier":"Tier 3","outlet":"OUT013","category":"Breakfast","count":13,"sales":1917.3776,"ratings":53.79999999999999},{"tier":"Tier 3","outlet":"OUT013","category":"Canned","count":65,"sales":8803.776,"ratings":259.4},{"tier":"Tier 3","outlet":"OUT013","category":"Dairy","count":80,"sales":12280.7338,"ratings":313},{"tier":"Tier 3","outlet":"OUT013","category":"Frozen Foods","count":92,"sales":12588.291,"ratings":370.4},{"tier":"Tier 3","outlet":"OUT013","category":"Fruits and Vegetables","count":142,"sales":20671.3476,"ratings":557.0999999999998},{"tier":"Tier 3","outlet":"OUT013","category":"Hard Drinks","count":23,"sales":3264.333,"ratings":90.6},{"tier":"Tier 3","outlet":"OUT013","category":"Health and Hygiene","count":61,"sales":8241.7698,"ratings":240.79999999999993},{"tier":"Tier 3","outlet":"OUT013","category":"Household","count":103,"sales":15151.0448,"ratings":410.8999999999999},{"tier":"Tier 3","outlet":"OUT013","category":"Meat","count":41,"sales":5627.0364,"ratings":161.5},{"tier":"Tier 3","outlet":"OUT013","category":"Others","count":16,"sales":2121.2258,"ratings":62.199999999999996},{"tier":"Tier 3","outlet":"OUT013","category":"Seafood","count":5,"sales":674.3212,"ratings":20.1},{"tier":"Tier 3","outlet":"OUT013","category":"Snack Foods","count":125,"sales":18230.8858,"ratings":483.7},{"tier":"Tier 3","outlet":"OUT013","category":"Soft Drinks","count":49,"sales":6456.1652,"ratings":192.1},{"tier":"Tier 3","outlet":"OUT013","category":"Starchy Foods","count":19,"sales":3004.9844,"ratings":75.80000000000001},{"tier":"Tier 3","outlet":"OUT018","category":"Baking Goods","count":68,"sales":8594.2014,"ratings":268.4},{"tier":"Tier 3","outlet":"OUT018","category":"Breads","count":27,"sales":3539.4032,"ratings":105.1},{"tier":"Tier 3","outlet":"OUT018","category":"Breakfast","count":12,"sales":1552.614,"ratings":49.5},{"tier":"Tier 3","outlet":"OUT018","category":"Canned","count":78,"sales":10852.471,"ratings":309.79999999999995},{"tier":"Tier 3","outlet":"OUT018","category":"Dairy","count":73,"sales":10638.9446,"ratings":294.20000000000005},{"tier":"Tier 3","outlet":"OUT018","category":"Frozen Foods","count":92,"sales":13253.7174,"ratings":361.5},{"tier":"Tier 3","outlet":"OUT018","category":"Fruits and Vegetables","count":135,"sales":18967.2918,"ratings":537.0999999999997},{"tier":"Tier 3","outlet":"OUT018","category":"Hard Drinks","count":22,"sales":3609.1194,"ratings":88.6},{"tier":"Tier 3","outlet":"OUT018","category":"Health and Hygiene","count":58,"sales":7339.9238,"ratings":225.99999999999994},{"tier":"Tier 3","outlet":"OUT018","category":"Household","count":95,"sales":14244.6486,"ratings":376.59999999999997},{"tier":"Tier 3","outlet":"OUT018","category":"Meat","count":46,"sales":6365.935,"ratings":184},{"tier":"Tier 3","outlet":"OUT018","category":"Others","count":20,"sales":2556.2668,"ratings":78.8},{"tier":"Tier 3","outlet":"OUT018","category":"Seafood","count":7,"sales":1089.9856,"ratings":28.4},{"tier":"Tier 3","outlet":"OUT018","category":"Snack Foods","count":132,"sales":20003.2424,"ratings":530.8},{"tier":"Tier 3","outlet":"OUT018","category":"Soft Drinks","count":46,"sales":6289.6338,"ratings":179.5},{"tier":"Tier 3","outlet":"OUT018","category":"Starchy Foods","count":17,"sales":2580.3776,"ratings":67},{"tier":"Tier 3","outlet":"OUT027","category":"Baking Goods","count":69,"sales":8887.8378,"ratings":278.6},{"tier":"Tier 3","outlet":"OUT027","category":"Breads","count":31,"sales":4515.9634,"ratings":115.1},{"tier":"Tier 3","outlet":"OUT027","category":"Breakfast","count":11,"sales":1617.923,"ratings":46.699999999999996},{"tier":"Tier 3","outlet":"OUT027","category":"Canned","count":72,"sales":10125.0496,"ratings":289.40000000000003},{"tier":"Tier 3","outlet":"OUT027","category":"Dairy","count":67,"sales":9918.4832,"ratings":264.4},{"tier":"Tier 3","outlet":"OUT027","category":"Frozen Foods","count":89,"sales":12206.346,"ratings":352.7},{"tier":"Tier 3","outlet":"OUT027","category":"Fruits and Vegetables","count":140,"sales":20301.3866,"ratings":555.5999999999999},{"tier":"Tier 3","outlet":"OUT027","category":"Hard Drinks","count":23,"sales":3302.2602,"ratings":82.7},{"tier":"Tier 3","outlet":"OUT027","category":"Health and Hygiene","count":60,"sales":7671.145,"ratings":235.50000000000003},{"tier":"Tier 3","outlet":"OUT027","category":"Household","count":99,"sales":14506.3582,"ratings":395.4},{"tier":"Tier 3","outlet":"OUT027","category":"Meat","count":56,"sales":7833.1214,"ratings":225.1},{"tier":"Tier 3","outlet":"OUT027","category":"Others","count":15,"sales":1601.6858,"ratings":62.8},{"tier":"Tier 3","outlet":"OUT027","category":"Seafood","count":7,"sales":868.198,"ratings":27.7},{"tier":"Tier 3","outlet":"OUT027","category":"Snack Foods","count":137,"sales":19806.7076,"ratings":524.5},{"tier":"Tier 3","outlet":"OUT027","category":"Soft Drinks","count":45,"sales":5549.1114,"ratings":182},{"tier":"Tier 3","outlet":"OUT027","category":"Starchy Foods","count":14,"sales":2003.0974,"ratings":57.800000000000004}];const $ = (selector) => document.querySelector(selector);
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
