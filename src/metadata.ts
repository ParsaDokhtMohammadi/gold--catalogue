import { collections, products } from './data'
import { number, site } from './site'

const gallery = 'گالری طلای ' + site.brand
const pages: Record<string, [string, string, string, string]> = {
  '/': [
    gallery + ' | زیورآلات طلای ۱۸ عیار',
    'انگشتر، گردنبند، دستبند، گوشواره و نیم‌ست طلای ۱۸ عیار را ببینید و ارزش تقریبی هر قطعه را با نرخ روز طلا بررسی کنید.',
    'hero',
    'گوشواره طلای شیاردار',
  ],
  '/catalog': [
    'گالری محصولات',
    'طرح‌های طلای ۱۸ عیار را بر اساس وزن، دسته‌بندی و کالکشن جست‌وجو کنید و جزئیات و ارزش تقریبی هر قطعه را ببینید.',
    'hand',
    'انگشترهای طلایی روی دست',
  ],
  '/collections': [
    'کالکشن‌های طلا',
    'مجموعه‌های موج، سپیده و چکاد را ببینید و از میان زیورآلات ظریف روزمره و طرح‌های برجسته برای مهمانی انتخاب کنید.',
    'neck',
    'آویز طلا روی لباس تیره',
  ],
  '/about': [
    'درباره ' + site.brand,
    'با نگاه طراحان ' +
      site.brand +
      ' به فرم، حرکت و بازتاب نور، از شکل دادن رشته‌های طلا تا پرداخت نهایی، آشنا شوید.',
    'craft',
    'پرداخت انگشتر در کارگاه',
  ],
  '/contact': [
    'ارتباط با گالری',
    'برای مشاوره در انتخاب زیورآلات، بررسی موجودی و استعلام قیمت نهایی طرح دلخواه خود با ' +
      gallery +
      ' در ارتباط باشید.',
    'cuff',
    'دستبند طلایی روی سنگ',
  ],
}
export const paths = [
  ...Object.keys(pages),
  ...products.map((p) => '/product/' + p.slug),
  ...collections.map((c) => '/collections/' + c.slug),
]
export function metadata(pathname: string) {
  const path = pathname.replace(/\/+$/, '') || '/'
  const product = products.find((p) => path === '/product/' + p.slug)
  const collection = collections.find((c) => path === '/collections/' + c.slug)
  const valid = paths.includes(path)
  let [name, description, photo, alt] = (valid && pages[path]) || [
    'صفحه پیدا نشد',
    'برای یافتن طرح مورد نظر به گالری محصولات بروید.',
    'hero',
    gallery,
  ]
  if (product) {
    name = product.name + ' طلای ' + number(product.karat) + ' عیار'
    description =
      product.description +
      '، با وزن تقریبی ' +
      number(product.weight) +
      ' گرم. تصاویر، مشخصات و ارزش تقریبی طلای این قطعه را در ' +
      gallery +
      ' ببینید.'
    photo = String(product.id)
    alt = product.images[0].alt
  } else if (collection) {
    name = 'کالکشن ' + collection.name
    description =
      collection.story + ' مدل‌ها، وزن و ارزش تقریبی طلای هر قطعه را ببینید.'
    photo = collection.photo
    alt = name + ' از ' + gallery
  }
  const title = path === '/' ? name : name + ' | ' + gallery
  const url = site.origin + path
  const preview =
    '/previews' + (!valid || path === '/' ? '/home' : path) + '.jpg'
  const image =
    site.origin + (import.meta.env.DEV ? '/images/' + photo + '.webp' : preview)
  const schema = valid
    ? {
        '@context': 'https://schema.org',
        '@type': product
          ? 'ItemPage'
          : path === '/about'
            ? 'AboutPage'
            : path === '/contact'
              ? 'ContactPage'
              : path === '/'
                ? 'WebSite'
                : 'CollectionPage',
        name,
        description,
        url,
        image,
        inLanguage: 'fa-IR',
        ...(product && {
          mainEntity: {
            '@type': 'Product',
            name: product.name,
            description: product.description,
            image: site.origin + product.images[0].src,
            sku: product.sku,
            category: product.label,
            material: 'طلای ۱۸ عیار',
            weight: {
              '@type': 'QuantitativeValue',
              value: product.weight,
              unitCode: 'GRM',
            },
          },
        }),
      }
    : null
  return {
    valid,
    title,
    description,
    photo,
    alt,
    url,
    preview,
    image,
    schema,
    gallery,
  }
}
