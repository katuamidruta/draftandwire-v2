import sharp from "sharp"
import { join, dirname } from "path"
import { fileURLToPath } from "url"

const __dirname = dirname(fileURLToPath(import.meta.url))
const pub = join(__dirname, "..", "public")

async function removeBg(inputPath) {
  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })

  const { width, height } = info

  // Sample bg color from 4 corners
  const px = (i) => ({ r: data[i * 4], g: data[i * 4 + 1], b: data[i * 4 + 2] })
  const corners = [px(0), px(width - 1), px((height - 1) * width), px(height * width - 1)]
  const bgR = Math.round(corners.reduce((s, c) => s + c.r, 0) / 4)
  const bgG = Math.round(corners.reduce((s, c) => s + c.g, 0) / 4)
  const bgB = Math.round(corners.reduce((s, c) => s + c.b, 0) / 4)
  console.log(`  bg sampled: rgb(${bgR}, ${bgG}, ${bgB})`)

  const out = Buffer.alloc(width * height * 4)
  for (let i = 0; i < width * height; i++) {
    const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2]
    const dist = Math.sqrt((r - bgR) ** 2 + (g - bgG) ** 2 + (b - bgB) ** 2)
    // smooth falloff: <18 → transparent, 18-55 → blend, >55 → opaque
    let alpha = dist < 18 ? 0 : dist < 55 ? Math.round(((dist - 18) / 37) * 255) : 255
    out[i * 4] = r; out[i * 4 + 1] = g; out[i * 4 + 2] = b; out[i * 4 + 3] = alpha
  }
  return { buffer: out, width, height }
}

async function main() {
  console.log("Processing logo...")

  // 1. Remove background → logo-transparent.png (black logo, transparent bg, trimmed)
  const { buffer, width, height } = await removeBg(join(pub, "logo.png"))
  await sharp(buffer, { raw: { width, height, channels: 4 } })
    .trim({ threshold: 10 })
    .png({ compressionLevel: 9 })
    .toFile(join(pub, "logo-transparent.png"))
  console.log("✓ logo-transparent.png (trimmed)")

  // 2. Create white version (invert RGB, keep alpha) for dark backgrounds
  const whiteRaw = Buffer.alloc(width * height * 4)
  for (let i = 0; i < width * height; i++) {
    whiteRaw[i * 4]     = 255 - buffer[i * 4]
    whiteRaw[i * 4 + 1] = 255 - buffer[i * 4 + 1]
    whiteRaw[i * 4 + 2] = 255 - buffer[i * 4 + 2]
    whiteRaw[i * 4 + 3] = buffer[i * 4 + 3]
  }
  const whitePng = await sharp(whiteRaw, { raw: { width, height, channels: 4 } }).png().toBuffer()
  console.log("✓ white logo (in memory)")

  // 3. Generate OG image 1200×630
  const logoSize = 320
  const logoResized = await sharp(whitePng)
    .resize(logoSize, logoSize, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer()

  const logoLeft = Math.round((1200 - logoSize) / 2)
  const logoTop  = Math.round((630 - logoSize) / 2) - 20 // slightly above center

  const textSvg = Buffer.from(
    `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <text x="600" y="596"
        fill="rgba(255,255,255,0.30)"
        font-family="Arial, Helvetica, sans-serif"
        font-size="15"
        font-weight="300"
        letter-spacing="4"
        text-anchor="middle">draftandwire.com</text>
    </svg>`
  )

  await sharp({ create: { width: 1200, height: 630, channels: 3, background: { r: 10, g: 10, b: 10 } } })
    .composite([
      { input: logoResized, top: logoTop, left: logoLeft },
      { input: textSvg, top: 0, left: 0 },
    ])
    .png()
    .toFile(join(pub, "og.png"))
  console.log("✓ og.png (1200×630)")

  // Report sizes
  const { statSync } = await import("fs")
  const sizes = ["logo-transparent.png", "og.png"].map((f) => {
    const s = statSync(join(pub, f)).size
    return `  ${f}: ${(s / 1024).toFixed(1)} KB`
  })
  console.log("\nFile sizes:\n" + sizes.join("\n"))
  console.log("\nDone!")
}

main().catch(console.error)
