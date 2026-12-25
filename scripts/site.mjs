import fs from 'node:fs'
import assert from 'node:assert/strict'
import { products, collections, categories } from '../src/data.ts'
import sharp from 'sharp'
import { dirname } from 'node:path'
import {
  render,
  metadata,
  paths,
  site,
} from '../node_modules/.tmp/seo/prerender.js'
for (const field of ['slug', 'id', 'sku'])
  assert.equal(new Set(products.map((p) => p[field])).size, products.length)
assert.equal(new Set(collections.map((c) => c.slug)).size, collections.length)
for (const product of products) {
  assert(categories.some(([slug]) => slug === product.category))
  assert(collections.some((c) => c.slug === product.collection))
  for (const img of product.images)
    assert(fs.existsSync('dist' + img.src), img.src)
}
for (const c of collections)
  assert(fs.existsSync('dist/images/' + c.photo + '.webp'))

const template = fs.readFileSync('dist/index.html', 'utf8')
const headMarker = /<meta name="seo-placeholder"\s*\/>/
assert(headMarker.test(template))
assert.equal(new Set(paths).size, paths.length)
const generated = new Map()
async function preview(photo, destination) {
  fs.mkdirSync(dirname(destination), { recursive: true })
  if (generated.has(photo)) {
    fs.copyFileSync(generated.get(photo), destination)
    return
  }
  const source = 'dist/images/' + photo + '.webp'
  let image = sharp(source)
  if (/^\d+$/.test(photo)) {
    // Preserve the entire piece in the central square, including long chains.
    const center = await image.resize(630, 630).png().toBuffer()
    image = sharp(center).extend({
      left: 285,
      right: 285,
      top: 0,
      bottom: 0,
      extendWith: 'copy',
    })
  } else {
    image = image.resize(1200, 630, { position: 'centre' })
  }
  await image.jpeg({ quality: 86, mozjpeg: true }).toFile(destination)
  generated.set(photo, destination)
}
for (const path of [...paths, '/404']) {
  const { head, body } = render(path)
  const { photo, preview: src, valid } = metadata(path)
  if (valid) await preview(photo, 'dist' + src)
  const tags = head.replace(/<(meta|link|title|script)\b/g, '<$1 data-initial')
  const html = template
    .replace(headMarker, () => tags)
    .replace('<div id="root"></div>', () => '<div id="root">' + body + '</div>')
  const destination = path === '/' ? 'dist/index.html' : 'dist' + path + '.html'
  fs.mkdirSync(dirname(destination), { recursive: true })
  fs.writeFileSync(destination, html)
}
if (site.origin) {
  const links = paths.map(
    (path) => '<url><loc>' + site.origin + path + '</loc></url>',
  )
  fs.writeFileSync(
    'dist/sitemap.xml',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      links.join('') +
      '</urlset>',
  )
}
fs.writeFileSync(
  'dist/robots.txt',
  'User-agent: *\nAllow: /\n' +
    (site.index ? 'Sitemap: ' + site.origin + '/sitemap.xml\n' : ''),
)
