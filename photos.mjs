import sharp from "sharp";
for (const width of [256, 640]) {
  await sharp("client_assets/ip_profile.jpeg")
    .rotate()
    .resize(width, width)
    .webp({ quality: 90 })
    .toFile("assets/profile" + (width === 256 ? "-sm" : "") + ".webp");
}
for (const [file, name, w, h, y] of [
  ["client1_bp.jpeg", "office", 864, 928, 46],
  ["client1_bp2.jpeg", "team", 820, 790, 45],
]) {
  for (const width of [w, 520])
    await sharp("client_assets/" + file)
      .extract({ left: (960 - w) / 2, top: y, width: w, height: h })
      .resize(width)
      .webp({ quality: 86 })
      .toFile("assets/" + name + (width === 520 ? "-sm" : "") + ".webp");
}
