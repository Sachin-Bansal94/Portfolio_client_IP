import fs from "node:fs";
const destination = "qa/review";
fs.cpSync("dist", destination, { recursive: true });
const read = (f) => fs.readFileSync(f, "utf8");
const snapshots = JSON.parse(read("qa/snapshots.json"));
const content = read("studio.html") + '<script src="private.js"></script>';
fs.writeFileSync(
  destination + "/lab.html",
  read("dist/lab.html")
    .replace("<!--REVIEW-->", content)
    .replace("<head>", '<head><meta name="robots" content="noindex,nofollow">'),
);
fs.writeFileSync(
  destination + "/private.js",
  "const snapshots=" + JSON.stringify(snapshots) + ";" + read("studio.js"),
);
