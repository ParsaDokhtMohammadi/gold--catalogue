import { useEffect, useState, useRef } from 'react'
import { Button, CardLink, Stagger } from './Interactions'
import { ArrowDown, ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'
import {
  AnimatePresence,
  motion,
  useInView,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'motion/react'
import { Action, Grid } from './UI'
import { Rate, GoldValue } from './Rate'
import { categories, collections, arrivals, products } from './data'
import { site, number } from './site'

const slides = [
  [
    'hero',
    'گوشواره‌ی طلای شیاردار',
    'درخشش ماندگار',
    'منتخبی از زیورآلات طلای ۱۸ عیار، برای لحظه‌های شما',
    '/catalog',
    'مشاهده گالری',
  ],
  [
    'hand',
    'انگشترهای طلایی روی دست',
    'رقص نور و موج',
    collections[0].story,
    '/collections/wave',
    'کشف مجموعه موج',
  ],
  [
    'cuff',
    'دستبند طلا روی سنگ',
    'حجم‌های طلایی',
    collections[2].story,
    '/collections/stone',
    'کشف مجموعه چکاد',
  ],
]
function Hero() {
  const [index, set] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reading, setReading] = useState(false)
  const [photo, alt, title, desc, path, label] = slides[index]
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const visible = useInView(ref, { amount: 0.25 })
  const playing = visible && !reduced && !paused && !reading
  useEffect(() => {
    if (!playing) return
    let timer: number
    function schedule() {
      window.clearTimeout(timer)
      if (!document.hidden) {
        timer = window.setTimeout(() => set((index + 1) % slides.length), 8000)
      }
    }
    schedule()
    document.addEventListener('visibilitychange', schedule)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', schedule)
    }
  }, [index, playing])
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '10%'])
  return (
    <section ref={ref} className="hero">
      <AnimatePresence initial={false}>
        <motion.picture
          key={photo}
          style={{ y: reduced ? 0 : y }}
          initial={{ scale: 1.04, opacity: 0, x: '-4%' }}
          animate={{ scale: 1, opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: '4%' }}
          transition={{ duration: reduced ? 0 : 0.75 }}
        >
          {photo === 'hero' && (
            <source media="(max-width: 700px)" srcSet="/images/mobile.webp" />
          )}
          <img
            src={'/images/' + photo + '.webp'}
            fetchPriority="high"
            alt={alt}
          />
        </motion.picture>
      </AnimatePresence>
      <Stagger
        as="div"
        key={title}
        className="message"
        aria-live={playing ? 'off' : 'polite'}
      >
        <div className="eyebrow">گالری طلای {site.brand}</div>
        <h1>{title}</h1>
        <p>{desc}</p>
        <div
          className="actions"
          onMouseEnter={() => setReading(true)}
          onMouseLeave={(event) =>
            setReading(event.currentTarget.matches(':focus-within'))
          }
          onFocus={() => setReading(true)}
          onBlur={(event) => setReading(event.currentTarget.matches(':hover'))}
        >
          <Action to={path}>{label}</Action>
          <Action plain to="/collections">
            کالکشن‌ها
          </Action>
        </div>
      </Stagger>
      <div className="controls" dir="ltr">
        <Button
          aria-label="تصویر بعدی"
          onClick={() => set((index + 1) % slides.length)}
        >
          <ArrowLeft />
        </Button>
        <Button
          aria-label="تصویر قبلی"
          onClick={() => set((index + slides.length - 1) % slides.length)}
        >
          <ArrowRight />
        </Button>
        {!reduced && (
          <Button
            aria-label={paused ? 'پخش خودکار' : 'توقف پخش خودکار'}
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play /> : <Pause />}
          </Button>
        )}
        <span>۰{number(index + 1)}</span>
        <i>
          <b style={{ width: ((index + 1) / slides.length) * 100 + '%' }} />
        </i>
        ۰{number(slides.length)}
      </div>
      <a href="#categories" className="scroll">
        <ArrowDown size={16} /> کشف بیشتر
      </a>
    </section>
  )
}
export function Feature({
  photo,
  title,
  body,
  to,
  label,
  collection,
  weight,
}: {
  photo: string
  title: string
  body: string
  to: string
  collection?: string
  weight?: number
  label: string
}) {
  return (
    <Stagger className="feature">
      <img loading="lazy" src={'/images/' + photo + '.webp'} alt={title} />
      <Stagger as="div">
        <h2>{title}</h2>
        <p>{body}</p>
        {collection && <GoldValue collection={collection} />}
        {weight && <GoldValue weight={weight} />}
        <Action plain to={to}>
          {label}
        </Action>
      </Stagger>
    </Stagger>
  )
}
export default function Home() {
  const selected = products[17]
  return (
    <>
      <Hero />
      <Stagger id="categories" className="wrap section">
        <h2 className="center">دسته‌بندی زیورآلات</h2>
        <Stagger as="div" className="categories">
          {categories.map(([slug, name], i) => (
            <CardLink key={slug} to={'/catalog?category=' + slug}>
              <img
                loading="lazy"
                src={products[i * 6].images[0].src}
                alt={name}
              />
              {name}
              <ArrowLeft size={17} />
            </CardLink>
          ))}
        </Stagger>
      </Stagger>
      <Stagger className="wrap section">
        <div className="row">
          <h2>تازه‌های {site.brand}</h2>
          <Action plain to="/catalog">
            همه‌ی محصولات
          </Action>
        </div>
        <Grid items={arrivals} />
      </Stagger>
      <Feature
        photo="hand"
        collection="wave"
        title="کالکشن موج"
        body={collections[0].story}
        to="/collections/wave"
        label="دیدن کالکشن"
      />
      <Stagger className="market section">
        <Rate />
        <p>
          این نرخ بازار طلاست. قیمت نهایی هر قطعه به وزن، اجرت ساخت و هزینه‌های
          جانبی بستگی دارد.
        </p>
        <a href="https://arzdigital.com/">منبع نرخ طلا · ارزدیجیتال</a>
      </Stagger>
      <Feature
        photo="craft"
        title="از طرح تا پرداخت"
        body="از خم کردن نخستین رشته‌ی طلا تا صیقل آخر، هر مرحله بر نشستن قطعه روی پوست و بازتاب نور اثر می‌گذارد."
        to="/about"
        label={'داستان ' + site.brand}
      />
      <Stagger className="wrap section">
        <h2 className="center">برای هر سلیقه</h2>
        <Stagger as="div" className="looks">
          {collections.map((c, i) => (
            <CardLink to={'/collections/' + c.slug} key={c.slug}>
              <img
                loading="lazy"
                src={'/images/' + c.photo + '.webp'}
                alt={c.name}
              />
              {['فرم‌های سیال', 'ظرافت روزمره', 'انتخاب مهمانی'][i]}{' '}
              <ArrowLeft size={18} />
              <GoldValue collection={c.slug} />
            </CardLink>
          ))}
        </Stagger>
      </Stagger>
      <Feature
        photo={String(selected.id)}
        weight={selected.weight}
        title={'انتخاب گالری · ' + selected.name}
        body={
          selected.description +
          '، طلای ۱۸ عیار با وزن تقریبی ' +
          number(selected.weight) +
          ' گرم'
        }
        to={'/product/' + selected.slug}
        label="مشاهده جزئیات"
      />
      <Stagger className="section text-center">
        <h2>مشاوره‌ی انتخاب طلا</h2>
        <Action to="/contact">ارتباط با گالری</Action>
      </Stagger>
    </>
  )
}
