import { useEffect, useRef } from 'react'

// Normalized silhouette coordinates follow the edges of the original 800px portrait.
const portraitOutline = 'M0.5025 0.0112 L0.4450 0.0163 L0.3262 0.0862 L0.3050 0.1013 L0.2988 0.1212 L0.2850 0.1363 L0.2825 0.1512 L0.2525 0.1762 L0.2537 0.1812 L0.2387 0.2112 L0.2400 0.2462 L0.2562 0.2612 L0.2612 0.2863 L0.2875 0.3362 L0.2712 0.3563 L0.2662 0.3713 L0.2775 0.4363 L0.2863 0.4713 L0.2938 0.4813 L0.3100 0.4913 L0.3350 0.4963 L0.3488 0.5413 L0.3550 0.6262 L0.3400 0.6312 L0.3250 0.6562 L0.3100 0.6663 L0.0800 0.7612 L0.0563 0.7762 L0.0312 0.8213 L0.0163 0.8762 L0.0075 0.9163 L0.0063 1.0000 L0.9938 1.0000 L0.9912 0.7863 L0.7262 0.6663 L0.6937 0.6362 L0.6538 0.5863 L0.6825 0.5212 L0.6963 0.5062 L0.6975 0.4813 L0.7113 0.4213 L0.7163 0.3762 L0.7137 0.3663 L0.7538 0.3613 L0.7788 0.3412 L0.7850 0.3262 L0.7850 0.3063 L0.7950 0.2963 L0.7900 0.2913 L0.8013 0.2762 L0.7963 0.2712 L0.7975 0.2662 L0.8125 0.2462 L0.8037 0.2412 L0.8075 0.2213 L0.7850 0.1862 L0.7612 0.1663 L0.7650 0.1462 L0.7600 0.1363 L0.7288 0.1163 L0.6937 0.0862 L0.6875 0.0712 L0.6775 0.0612 L0.6300 0.0312 L0.6362 0.0262 L0.5500 0.0112 Z'

type Grain = {
  x: number
  y: number
  delay: number
  wind: number
  lift: number
  size: number
  endX: number
  endY: number
}

const tones = Array.from({ length: 48 }, (_, tone) => {
  const value = Math.round(28 + 218 * tone / 47)
  return `rgb(${value}, ${Math.round(value * .955)}, ${Math.round(value * .89)})`
})

function samplePortrait(image: HTMLImageElement, count: number) {
  const source = document.createElement('canvas')
  source.width = source.height = count
  const context = source.getContext('2d', { willReadFrequently: true })
  if (!context) return null
  context.scale(count, count)
  context.clip(new Path2D(portraitOutline))
  context.drawImage(image, 0, 0, 1, 1)
  const pixels = context.getImageData(0, 0, count, count).data
  const groups: Grain[][] = tones.map(() => [])
  // Use the same jitter and trajectories each time the visitor retraces the scroll.
  let seed = 5783
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  for (let row = 0; row < count; row++) {
    for (let col = 0; col < count; col++) {
      const offset = (row * count + col) * 4
      if (pixels[offset + 3] < 128) continue
      const x = (col + .5 + (random() - .5) * .7) / count
      const y = (row + .5 + (random() - .5) * .7) / count
      const luminance = (pixels[offset] * .2126 + pixels[offset + 1] * .7152 + pixels[offset + 2] * .0722) / 255
      const taper = Math.min(1, (1 - y) / .32)
      const tone = Math.min(47, Math.floor(Math.pow(luminance, .74) * taper * 50))
      groups[tone].push({
        x, y, delay: y * .22 + random() * .19,
        wind: (random() - .43) * .52, lift: (random() - .55) * .28,
        size: (.43 + luminance * .52 + random() * .15) / count,
        endX: .50 + (random() - .5) * .12,
        endY: .82 + (random() - .5) * .045
      })
    }
  }
  return groups
}

export default function Portrait() {
  const wrapper = useRef<HTMLDivElement>(null)
  const photograph = useRef<HTMLImageElement>(null)
  const surface = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const host = wrapper.current
    const image = photograph.current
    const canvas = surface.current
    const hero = host?.closest('section')
    if (!host || !image || !canvas || !hero) return
    const context = canvas.getContext('2d')
    if (!context) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let groups: Grain[][] | null = null
    let density = 0
    let frame = 0
    let previous = -1
    let visible = true

    const paint = () => {
      frame = 0
      if (motion.matches || !visible || !image.naturalWidth) return
      const box = host.getBoundingClientRect()
      if (!box.width || !box.height) return
      const bounds = hero.getBoundingClientRect()
      const progress = Math.max(0, Math.min(1, -bounds.top / (bounds.height * .72)))
      const scale = Math.min(window.devicePixelRatio || 1, 2)
      const width = Math.round(box.width * scale)
      const height = Math.round(box.height * scale)
      const nextDensity = Math.min(285, Math.max(145, Math.round(box.width / 2.25)))
      if (nextDensity !== density || !groups) {
        groups = samplePortrait(image, nextDensity)
        density = nextDensity
      }
      if (!groups) return
      if (canvas.width === width && canvas.height === height && progress === previous) return
      previous = progress
      if (canvas.width !== width) canvas.width = width
      if (canvas.height !== height) canvas.height = height
      context.clearRect(0, 0, width, height)
      context.globalAlpha = Math.min(1, (1 - progress) / .22)
      for (let tone = 0; tone < groups.length; tone++) {
        context.fillStyle = tones[tone]
        for (const grain of groups[tone]) {
          const t = Math.min(1, Math.max(0, (progress - grain.delay) / (1 - grain.delay)))
          const collapse = t * t * (3 - 2 * t)
          const scatter = 4 * t * (1 - t)
          const x = grain.x + (grain.endX - grain.x) * collapse + grain.wind * scatter
          const y = grain.y + (grain.endY - grain.y) * collapse + grain.lift * scatter
          const size = grain.size * width * (1 - .55 * collapse)
          context.fillRect(x * width, y * height, size, size)
        }
      }
      host.style.setProperty('--photo-opacity', String(.15 * Math.max(0, 1 - progress * 6)))
      host.dataset.rendered = ''
    }
    const schedule = () => {
      if (visible && !motion.matches && !frame) frame = requestAnimationFrame(paint)
    }
    const preferenceChanged = () => {
      previous = -1
      delete host.dataset.rendered
      schedule()
    }
    const sizes = new ResizeObserver(schedule)
    sizes.observe(host)
    sizes.observe(hero)
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) schedule()
    })
    visibility.observe(hero)
    image.addEventListener('load', schedule)
    motion.addEventListener('change', preferenceChanged)
    window.addEventListener('scroll', schedule, { passive: true })
    schedule()
    return () => {
      cancelAnimationFrame(frame)
      visibility.disconnect()
      sizes.disconnect()
      motion.removeEventListener('change', preferenceChanged)
      image.removeEventListener('load', schedule)
      window.removeEventListener('scroll', schedule)
      delete host.dataset.rendered
    }
  }, [])

  return <div className="portrait" ref={wrapper}>
    <svg width="0" height="0" aria-hidden="true" className="clip-def"><defs><clipPath id="portrait-silhouette" clipPathUnits="objectBoundingBox"><path d={portraitOutline}/></clipPath></defs></svg>
    <div className="photo"><img ref={photograph} src="/images/vamshi.jpg" alt="Vamshi Yarragorla in a suit and tie" width="800" height="800" fetchPriority="high"/></div>
    <canvas ref={surface} className="portrait-particles" aria-hidden="true"/>
  </div>
}
