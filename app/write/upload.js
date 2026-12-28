const WIDEST = 1600; // pixels, enough for a sharp picture on the page

/** Phone photos are huge. Drawing them again also drops the place they were taken. */
async function shrink(file) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, WIDEST / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const size = { width: canvas.width, height: canvas.height };
  if (file.type === "image/gif") return { picture: file, size }; // would stop moving

  const ctx = canvas.getContext("2d");
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const encode = (type) => new Promise((done) => canvas.toBlob(done, type, 0.82));
  const webp = await encode("image/webp");
  if (webp.type === "image/webp") return { picture: webp, size };
  // Safari can not write WebP, and JPEG has no transparency
  ctx.globalCompositeOperation = "destination-over";
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  return { picture: await encode("image/jpeg"), size };
}

/** Stores a picture and gives what the document needs to show it. */
export async function upload(file) {
  const { picture, size } = await shrink(file);
  const res = await fetch("/api/pictures", { method: "POST", headers: { "Content-Type": picture.type }, body: picture });
  if (!res.ok) throw new Error(res.status < 500 ? (await res.json()).error : "The picture did not arrive. Try again.");
  return { src: (await res.json()).url, ...size };
}
