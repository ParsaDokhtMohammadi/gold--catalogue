import { useRef, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Button, CardLink, SpringLink, Stagger } from './Interactions'
import { ArrowLeft, X } from 'lucide-react'
import { number, site } from './site'
import type { Product } from './data'
import { GoldValue } from './Rate'
export function Logo() {
  return (
    <Link className="logo" dir="ltr" to="/">
      {site.wordmark}
      <small>FINE JEWELRY</small>
    </Link>
  )
}
export function Action({
  to,
  children,
  plain = false,
}: {
  to: string
  children: ReactNode
  plain?: boolean
}) {
  return (
    <SpringLink className={plain ? 'plain' : 'btn'} to={to}>
      {children}
      <ArrowLeft size={19} />
    </SpringLink>
  )
}
export function Drawer({
  icon,
  title,
  children,
}: {
  icon: ReactNode
  title: string
  children: ReactNode
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <>
      <Button aria-label={title} onClick={() => dialog.current?.showModal()}>
        {icon}
      </Button>
      <dialog
        ref={dialog}
        onClick={(e) => {
          if (
            e.target === dialog.current ||
            (e.target as Element).closest('a,[data-close]')
          )
            dialog.current?.close()
        }}
      >
        <div className="drawer">
          <Button data-close aria-label="بستن">
            <X />
          </Button>
          {children}
        </div>
      </dialog>
    </>
  )
}
export function Grid({ items }: { items: Product[] }) {
  return (
    <Stagger
      as="div"
      className="products grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
    >
      {items.map((p) => (
        <CardLink key={p.slug} className="card" to={'/product/' + p.slug}>
          <div>
            {p.images.map((img) => (
              <img key={img.src} loading="lazy" {...img} />
            ))}
          </div>
          <h3>{p.name}</h3>
          <span>طلای ۱۸ عیار · {number(p.weight)} گرم</span>
          <GoldValue weight={p.weight} />
        </CardLink>
      ))}
    </Stagger>
  )
}
export function Contacts() {
  return (
    <div className="contacts">
      {site.phone && (
        <a href={'tel:' + site.phone.replace(/^0/, '+98')}>
          تلفن <bdi dir="ltr">{site.phone}</bdi>
        </a>
      )}
      {site.email && (
        <a href={'mailto:' + site.email}>
          ایمیل <bdi dir="ltr">{site.email}</bdi>
        </a>
      )}
      {site.whatsapp && <a href={'https://wa.me/' + site.whatsapp}>واتس‌اپ</a>}
      {site.instagram && <a href={site.instagram}>اینستاگرام</a>}
      {site.address && <p>{site.address}</p>}
    </div>
  )
}
