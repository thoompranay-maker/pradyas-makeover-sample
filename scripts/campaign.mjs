// Build optimized assets from the optional original campaign sheets. Outputs are already included.
import sharp from 'sharp'
import { join } from 'node:path'
const location = process.argv[2]
if (!location) throw Error('Supply the directory containing the campaign originals')
const target = 'public/images/'
const file = (name) => join(location, name + '.png')
const convert = (image, name, q = 90) =>
  image.webp({ quality: q, effort: 5 }).toFile(target + name + '.webp')
for (const id of ['hero', 'studio']) {
  await convert(sharp(file(id)), id, 92)
  await convert(sharp(file(id)).resize(1080), id + '-1080')
}
await convert(
  sharp(file('hero')).extract({ left: 800, top: 0, width: 872, height: 941 }),
  'bride-mobile',
)
await convert(
  sharp(file('hero')).extract({ left: 800, top: 0, width: 872, height: 941 }).resize(520),
  'bride-small',
)
const groups = {
  featured: ['bridal', 'party', 'hd', 'natural', 'airbrush', 'baby-shower'],
  weddings: ['muslim', 'christian', 'north-indian', 'bridesmaid', 'groom', 'haldi'],
  details: ['hair', 'saree', 'eye', 'lip'],
  finishes: ['classical', 'matte', 'glossy', 'waterproof', 'mature', 'vitiligo'],
  beauty: ['brush', 'silk', 'daylight', 'evening'],
  gallery: ['flowers', 'blossom', 'mist', 'braid'],
}
for (const [source, names] of Object.entries(groups)) {
  const { width, height } = await sharp(file(source)).metadata()
  const cols = names.length / 2
  for (const [i, name] of names.entries()) {
    const x = i % cols,
      y = Math.floor(i / cols)
    const p = sharp(file(source)).extract({
      left: Math.round((x * width) / cols) + 4,
      top: Math.round((y * height) / 2) + 4,
      width: Math.floor(width / cols) - 8,
      height: Math.floor(height / 2) - 8,
    })
    await convert(p, name)
  }
}
await convert(sharp(file('collection')).resize(1000), 'collection')
