import { metadata } from './metadata'
import { site } from './site'
export function Metadata({ path }: { path: string }) {
  const { valid, title, description, alt, url, image, schema, gallery } =
    metadata(path)
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta
        name="robots"
        content={
          valid && site.index
            ? 'index,follow,max-image-preview:large'
            : 'noindex,follow'
        }
      />
      {valid && <link rel="canonical" href={url} />}
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="fa_IR" />
      <meta property="og:site_name" content={gallery} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      {image.startsWith('https://') && (
        <meta property="og:image:secure_url" content={image} />
      )}
      <meta property="og:image:alt" content={alt} />
      {!import.meta.env.DEV && (
        <>
          <meta property="og:image:type" content="image/jpeg" />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
        </>
      )}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={alt} />
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
          }}
        />
      )}
    </>
  )
}
