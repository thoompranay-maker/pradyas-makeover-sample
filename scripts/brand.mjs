import fs from 'node:fs'
import sharp from 'sharp'
const master = 'public/brand/Pradyas-Makeover-Master.svg'
const svg = fs.readFileSync(master, 'utf8')
const emblem =
  svg
    .slice(0, svg.indexOf('<g id="layer_03_'))
    .replace('0 0 4096 4096', '1338 375 1640 1640')
    .replace(/<title.*?<\/title>/, '<title id="brand-title">Pradya’s Makeover</title>') + '</svg>'
await sharp(Buffer.from(emblem)).resize(192).png().toFile('public/brand/emblem.png')
await sharp(master).resize(1600).png().toFile('public/brand/master.png')
const mark = await sharp(master).resize(540).png().toBuffer()
await sharp('public/images/hero.webp')
  .resize(1200, 630)
  .composite([{ input: mark, top: 50, left: 60 }])
  .jpeg({ quality: 92 })
  .toFile('public/brand/share.jpg')
