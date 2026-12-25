import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'
import { Metadata } from './PageHead'
export { metadata, paths } from './metadata'
export { site } from './site'
export function render(path: string) {
  const head = renderToStaticMarkup(<Metadata path={path} />)
  const body = renderToString(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>,
  )
  return { head, body }
}
