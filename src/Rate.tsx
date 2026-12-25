import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { number } from './site'
import { products } from './data'
import { ChartNoAxesCombined } from 'lucide-react'
type Price = { priceToman: number; updatedAt: string }
type State = { price?: Price; status: 'loading' | 'failed' | 'fresh' | 'old' }
const Context = createContext<State>({ status: 'loading' })
let pending: Promise<Price> | undefined
function fetchRate() {
  pending ??= fetch('/api/gold-price')
    .then(async (response) => {
      if (!response.ok) throw Error()
      const price = await response.json()
      if (!Number.isFinite(price.priceToman) || !Date.parse(price.updatedAt))
        throw Error()
      return price
    })
    .finally(() => {
      pending = undefined
    })
  return pending
}
export function Rates({ children }: { children: ReactNode }) {
  const [state, set] = useState<State>({ status: 'loading' })
  useEffect(() => {
    let active = true
    function update() {
      fetchRate()
        .then((price) => {
          if (active)
            set({
              price,
              status:
                Date.now() - Date.parse(price.updatedAt) > 1800000
                  ? 'old'
                  : 'fresh',
            })
        })
        .catch(() => {
          if (active) set((prev) => ({ ...prev, status: 'failed' }))
        })
    }
    update()
    const timer = setInterval(update, 900000)
    return () => {
      active = false
      clearInterval(timer)
    }
  }, [])
  return <Context.Provider value={state}>{children}</Context.Provider>
}
export function GoldValue({ weight, collection }: { weight?: number; collection?: string }) {
  const { price, status } = useContext(Context)
  const grams = collection
    ? Math.min(...products.filter(p => p.collection === collection).map(p => p.weight))
    : weight
  if (!grams || !Number.isFinite(grams)) return null
  if (!price) return <p className="gold-value">{status === 'loading' ? 'در حال محاسبه…' : 'نرخ طلا در دسترس نیست'}</p>
  return (
    <p className="gold-value">
      <small>ارزش تقریبی طلا{status !== 'fresh' && ' با نرخ قبلی'}</small>
      <strong>{collection && 'از '}{number(Math.round(grams * price.priceToman))} تومان</strong>
    </p>
  )
}
export function Rate() {
  const { status, price } = useContext(Context)
  return (
    <div className="rate" role="status">
      <ChartNoAxesCombined size={17} />
      قیمت هر گرم طلای ۱۸ عیار
      {price ? (
        <>
          <strong>{number(price.priceToman)} تومان</strong>
          <small>
            {status !== 'fresh' ? 'نرخ قبلی' : 'به‌روزرسانی'}{' '}
            {new Date(price.updatedAt).toLocaleString('fa-IR', {
              timeZone: 'Asia/Tehran',
              month: 'short',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </small>
        </>
      ) : (
        <span>
          {status === 'loading'
            ? 'در حال دریافت…'
            : 'قیمت لحظه‌ای در دسترس نیست'}
        </span>
      )}
    </div>
  )
}
