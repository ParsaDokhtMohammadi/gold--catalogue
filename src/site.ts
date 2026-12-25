export const site = {
  brand: 'اورویا',
  wordmark: 'ORVÉA',
  locale: 'fa-IR',
  phone: '09981134316',
  email: 'parsadokhtmohammadi.work@gmail.com',
  whatsapp: '',
  instagram: '',
  address: '',
  origin:
    import.meta.env.VITE_SITE_URL ||
    (import.meta.env.SSR ? '' : location.origin),
  index: import.meta.env.PROD && import.meta.env.VITE_INDEX === 'true',
}
export const number = (n: number) => n.toLocaleString(site.locale)
