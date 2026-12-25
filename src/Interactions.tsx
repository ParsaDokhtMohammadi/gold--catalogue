import {
  useEffect,
  useRef,
  type ComponentProps,
  type PointerEvent,
} from 'react'
import { Link } from 'react-router-dom'
import {
  motion,
  useReducedMotion,
  useSpring,
  type HTMLMotionProps,
} from 'motion/react'

const MotionLink = motion.create(Link)
const feedback = {
  whileHover: { scale: 1.035, y: -2 },
  whileTap: { scale: 0.94, y: 1 },
  transition: { type: 'spring', stiffness: 430, damping: 22, mass: 0.7 },
} as const

export function Button(props: HTMLMotionProps<'button'>) {
  const reduced = useReducedMotion()
  return <motion.button {...(reduced ? {} : feedback)} {...props} />
}

export function SpringLink(props: ComponentProps<typeof MotionLink>) {
  const reduced = useReducedMotion()
  return <MotionLink {...(reduced ? {} : feedback)} {...props} />
}

const tilt = { stiffness: 240, damping: 24, mass: 0.65 }

export function CardLink(props: ComponentProps<typeof MotionLink>) {
  const reduced = useReducedMotion()
  const rotateX = useSpring(0, tilt)
  const rotateY = useSpring(0, tilt)

  function reset() {
    rotateX.set(0)
    rotateY.set(0)
  }

  function follow(event: PointerEvent<HTMLAnchorElement>) {
    if (
      reduced ||
      event.pointerType !== 'mouse' ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    )
      return
    const box = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width - 0.5
    const y = (event.clientY - box.top) / box.height - 0.5
    rotateX.set(-y * 10)
    rotateY.set(x * 12)
  }

  return (
    <MotionLink
      {...props}
      style={
        reduced ? undefined : { transformPerspective: 950, rotateX, rotateY }
      }
      onPointerMove={follow}
      onPointerLeave={reset}
      onPointerCancel={reset}
    />
  )
}

export function Stagger({
  as: Tag = 'section',
  ...props
}: ComponentProps<'section'> & { as?: 'section' | 'div' }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    const node = ref.current
    if (!node || reduced || !('IntersectionObserver' in window)) return

    // Observe the actual content, so stacked items wait for their own turn on mobile.
    const inset = Math.max(
      0,
      Math.min(180, Math.round(window.innerHeight * 0.19)) - 24,
    )
    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const item = entry.target as HTMLElement
          observer.unobserve(item)
          item.style.setProperty(
            '--reveal-delay',
            Math.min(order++, 4) * 95 + 'ms',
          )
          item.dataset.reveal = 'visible'
        }
      },
      { rootMargin: `0px 0px -${inset}px 0px` },
    )

    const items = node.querySelectorAll<HTMLElement>(
      ':scope > :not([data-stagger])',
    )
    for (const item of items) {
      if (item.dataset.reveal === 'visible') continue
      item.dataset.reveal = 'pending'
      observer.observe(item)
    }
    return () => {
      observer.disconnect()
      for (const item of items) {
        if (item.dataset.reveal === 'pending') delete item.dataset.reveal
      }
    }
  }, [reduced, props.children])
  return <Tag {...props} data-stagger="" ref={ref} />
}
