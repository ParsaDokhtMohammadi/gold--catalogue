import { Button, Stagger } from './Interactions'
import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { SlidersHorizontal } from 'lucide-react'
import { categories, collections, products } from './data'
import { number, site } from './site'
import { Grid, Drawer, Action, Contacts } from './UI'
import { Share } from './Share'
import { Feature } from './Home'
import { GoldValue } from './Rate'
import './pages.css'
const normalize = (text: string) =>
  text
    .toLowerCase()
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[\s‌-]/g, '')
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 1776))
export function Catalog() {
  const [params, set] = useSearchParams()
  const get = (key: string) => params.get(key) || ''
  function change(key: string, value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    set(next, { replace: ['q', 'min', 'max'].includes(key) })
  }
  const field = (key: string) => ({
    value: get(key),
    onChange: (e: { target: { value: string } }) => change(key, e.target.value),
  })
  const result = products.filter(
    (p) =>
      (!get('category') || p.category === get('category')) &&
      (!get('collection') || p.collection === get('collection')) &&
      normalize([p.name, p.sku, p.description].join(' ')).includes(
        normalize(get('q')),
      ) &&
      p.weight >= Number(get('min')) &&
      p.weight <= Number(get('max') || Infinity),
  )
  if (get('sort'))
    result.sort(
      (a, b) => (a.weight - b.weight) * (get('sort') === 'heavy' ? -1 : 1),
    )
  const filters = (
    <div className="filters">
      <label>
        دسته‌بندی
        <select {...field('category')}>
          <option value="">همه‌ی زیورآلات</option>
          {categories.map(([id, name]) => (
            <option value={id} key={id}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <label>
        کالکشن
        <select {...field('collection')}>
          <option value="">همه‌ی کالکشن‌ها</option>
          {collections.map((c) => (
            <option value={c.slug} key={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </label>
      {['min', 'max'].map((key, i) => (
        <label key={key}>
          {i ? 'حداکثر' : 'حداقل'} وزن (گرم)
          <input type="number" step=".1" min="0" {...field(key)} />
        </label>
      ))}
      <Button onClick={() => set({})}>پاک کردن فیلترها</Button>
    </div>
  )
  return (
    <Stagger className="wrap section catalog">
      <h1>گالری محصولات</h1>
      <div className="toolbar">
        <input
          aria-label="جست‌وجو"
          placeholder="نام یا کد محصول را جست‌وجو کنید"
          autoFocus={!!get('search')}
          {...field('q')}
        />
        <div className="mobile">
          <Drawer
            title="فیلترها"
            icon={
              <>
                <SlidersHorizontal size={16} /> فیلترها
              </>
            }
          >
            {filters}
            <Button className="btn" data-close>
              نمایش {number(result.length)} محصول
            </Button>
          </Drawer>
        </div>
        <select aria-label="مرتب‌سازی" {...field('sort')}>
          <option value="">چیدمان گالری</option>
          <option value="light">سبک‌ترین</option>
          <option value="heavy">سنگین‌ترین</option>
        </select>
      </div>
      <div className="desktop">{filters}</div>
      <p className="my-6">{number(result.length)} محصول</p>
      {result.length ? (
        <Grid items={result} />
      ) : (
        <div className="section text-center">
          <h2>محصولی با این مشخصات پیدا نشد</h2>
          <Action to="/catalog">نمایش همه</Action>
        </div>
      )}
    </Stagger>
  )
}
export function Details() {
  const { slug } = useParams()
  const p = products.find((item) => item.slug === slug)
  const [index, set] = useState(0)
  if (!p) return <Missing />
  return (
    <div className="section wrap">
      <Stagger as="div" className="detail">
        <div>
          <img className="mainImage" {...p.images[index]} />
          <div className="thumbs">
            {p.images.map((image, i) => (
              <Button key={i} aria-pressed={i === index} onClick={() => set(i)}>
                <img {...image} />
              </Button>
            ))}
          </div>
        </div>
        <div>
          <Link to={'/catalog?category=' + p.category}>گالری / {p.label}</Link>
          <h1>{p.name}</h1>
          <p>{p.description}</p>
          <dl>
            {[
              ['کد محصول', p.sku],
              ['عیار طلا', number(p.karat)],
              ['رنگ طلا', p.color],
              ['وزن تقریبی', number(p.weight) + ' گرم'],
            ].map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <GoldValue weight={p.weight} />
          <Action to={'/contact?product=' + p.slug}>
            مشاوره درباره‌ی این قطعه
          </Action>
          <Share />
          <p className="fine">
            قیمت نهایی پس از بررسی موجودی و
            بر اساس نرخ طلا، وزن دقیق، اجرت ساخت و هزینه‌های جانبی تعیین می‌شود.
          </p>
          <Action plain to={'/collections/' + p.collection}>
            دیدن کالکشن
          </Action>
        </div>
      </Stagger>
      <h2 className="mt-16">طرح‌های مشابه</h2>
      <Grid
        items={products
          .filter((x) => x.category === p.category && x !== p)
          .slice(0, 4)}
      />
    </div>
  )
}
export function Collections() {
  const { slug } = useParams()
  const c = collections.find((x) => x.slug === slug)
  if (slug && !c) return <Missing />
  return c ? (
    <>
      <Stagger className="story">
        <img src={'/images/' + c.photo + '.webp'} alt={c.name} />
        <div>
          <h1>کالکشن {c.name}</h1>
          <p>{c.story}</p>
          <Share />
          <GoldValue collection={c.slug} />
          <p className="fine">مبالغ بر اساس وزن تقریبی و نرخ طلای ۱۸ عیار محاسبه شده‌اند و اجرت ساخت و هزینه‌های جانبی را شامل نمی‌شوند.</p>
        </div>
      </Stagger>
      <div className="wrap section">
        <Grid items={products.filter((p) => p.collection === slug)} />
      </div>
    </>
  ) : (
    <>
      <h1 className="section text-center">کالکشن‌های {site.brand}</h1>
      {collections.map((item) => (
        <Feature
          key={item.slug}
          photo={item.photo}
          collection={item.slug}
          title={item.name}
          body={item.story}
          to={'/collections/' + item.slug}
          label="مشاهده طرح‌ها"
        />
      ))}
    </>
  )
}
export function About() {
  return (
    <>
      <Stagger className="story">
        <img src="/images/craft.webp" alt="پرداخت انگشتر در کارگاه" />
        <div>
          <h1>درباره‌ی {site.brand}</h1>
          <p>
            برای ما طراحی از یک پرسش آغاز می‌شود. طلا در حرکت چه شکلی پیدا
            می‌کند؟ از شیارهای ریز یک انگشتر تا افت زنجیر روی گردن، پاسخ را در
            جزئیات جست‌وجو می‌کنیم.
          </p>
        </div>
      </Stagger>
      <Feature
        photo="neck"
        title="طلا در زندگی روزمره"
        body="در مجموعه‌ی سپیده، آویزهای کوچک و زنجیرهای سبک را کنار هم گذاشته‌ایم تا بتوانید یک قطعه را به‌تنهایی یا در کنار یادگاری‌های قدیمی خود بپوشید."
        to="/collections/dawn"
        label="کالکشن سپیده"
      />
    </>
  )
}
export function Contact() {
  const [params] = useSearchParams()
  const p = products.find((x) => x.slug === params.get('product'))
  return (
    <Stagger className="story">
      <img
        src={p?.images[0].src || '/images/hand.webp'}
        alt={p?.name || 'انگشترهای گالری'}
      />
      <div>
        <h1>{p ? p.name : 'ارتباط با گالری'}</h1>
        {p && <>
          <p>کد طرح <bdi>{p.sku}</bdi> · {number(p.weight)} گرم</p>
          <GoldValue weight={p.weight} />
          <p className="fine">قیمت نهایی پس از تأیید وزن، اجرت ساخت و موجودی تعیین می‌شود.</p>
        </>}
        <Contacts />
        <Action plain to={p ? '/product/'+p.slug : '/catalog'}>{p?'بازگشت به مشخصات':'مشاهده گالری'}</Action>
      </div>
    </Stagger>
  )
}
export function Missing() {
  return (
    <Stagger className="text-center section">
      <h1>۴۰۴ · صفحه پیدا نشد</h1>
      <div className="mt-8">
        <Action to="/">بازگشت به خانه</Action>
      </div>
    </Stagger>
  )
}
