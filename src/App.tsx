import { SpringLink, Stagger } from './Interactions'
import { useLayoutEffect } from 'react'
import { Link, NavLink, Routes, Route, useLocation } from 'react-router-dom'
import { Menu, Search, Phone } from 'lucide-react'
import { MotionConfig, motion } from 'motion/react'
import { Rates, Rate } from './Rate'
import { Drawer, Logo, Contacts } from './UI'
import { categories } from './data'
import { Metadata } from './PageHead'
import { Share } from './Share'
import Home from './Home'
import { Catalog, Details, Collections, About, Contact, Missing } from './Pages'
import './App.css'
const links = [
  ['/', 'خانه'],
  ['/catalog', 'گالری محصولات'],
  ['/collections', 'کالکشن‌ها'],
  ['/about', 'درباره ما'],
]
function Layout() {
  const { pathname, search } = useLocation()
  useLayoutEffect(() => {
    if (!location.hash) window.scrollTo(0, 0)
  }, [pathname])
  const nav = (
    <nav>
      {links.map(([to, label]) => (
        <NavLink key={to} to={to}>
          {label}
        </NavLink>
      ))}
    </nav>
  )
  return (
    <>
      {!import.meta.env.SSR && <Metadata path={pathname} />}
      <header>
        <Rate />
        <div className="wrap">
          <div className="mobile">
            <Drawer title="فهرست" icon={<Menu />}>
              {nav}
              <Link to="/contact">تماس با ما</Link>
            </Drawer>
          </div>
          {nav}
          <Logo />
          <div className="tools">
            <SpringLink aria-label="جست‌وجو" to="/catalog?search=1">
              <Search size={22} />
            </SpringLink>
            <SpringLink aria-label="تماس با ما" to="/contact">
              <Phone size={17} />
              <span>تماس با ما</span>
            </SpringLink>
          </div>
        </div>
      </header>
      <motion.main
        key={pathname}
        initial={{ opacity: 0.85 }}
        animate={{ opacity: 1 }}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/product/:slug" element={<Details />} />
          <Route path="/collections/:slug?" element={<Collections />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact key={search} />} />
          <Route path="*" element={<Missing />} />
        </Routes>
      </motion.main>
      <footer>
        <Stagger as="div" className="wrap">
          <Logo />
          {nav}
          <div>
            {categories.map(([slug, name]) => (
              <Link key={slug} to={'/catalog?category=' + slug}>
                {name}
              </Link>
            ))}
          </div>
          <div>
            <Link to="/contact">ارتباط با گالری</Link>
            <Contacts />
            <Share key={pathname + search} />
          </div>
        </Stagger>
        <a dir="ltr" href="https://github.com/ParsaDokhtMohammadi">
          Developed by Parsa Dokhtmohammadi
        </a>
      </footer>
    </>
  )
}
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Rates>
        <Layout />
      </Rates>
    </MotionConfig>
  )
}
