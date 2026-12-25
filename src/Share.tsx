import { Button } from './Interactions'
import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Share2 } from 'lucide-react'
import { metadata } from './metadata'

export function Share() {
  const { pathname, search } = useLocation()
  const { title, url, valid } = metadata(pathname)
  const [status, setStatus] = useState('')
  if (!valid) return null
  async function share() {
    const link = url + (pathname === '/catalog' ? search : '')
    try {
      if (navigator.share) {
        await navigator.share({ title, url: link })
        return
      }
      await navigator.clipboard.writeText(link)
      setStatus('پیوند کپی شد')
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return
      setStatus(link)
    }
  }
  return (
    <div className="share-link">
      <Button onClick={share}>
        <Share2 size={17} /> اشتراک‌گذاری
      </Button>
      <output aria-live="polite">{status}</output>
    </div>
  )
}
