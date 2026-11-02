import { useEffect } from "react"

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

function hexToRgb(hex) {
  const value = Number.parseInt(hex.slice(1), 16)
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255]
}

function mixColor(from, to, progress) {
  const start = hexToRgb(from)
  const end = hexToRgb(to)
  const eased = progress * progress * (3 - 2 * progress)
  const channels = start.map((channel, index) => Math.round(channel + (end[index] - channel) * eased))
  return `rgb(${channels.join(", ")})`
}

export function ScrollBackground() {
  useEffect(() => {
    const root = document.documentElement
    let sections = []
    let boundaries = []
    let frame = 0

    const measure = () => {
      sections = [...document.querySelectorAll("[data-scroll-section]")].map((element) => ({
        element,
        color: element.dataset.sectionColor,
        top: element.getBoundingClientRect().top + window.scrollY,
      }))
      boundaries = sections.slice(1).map((section) => section.top)
    }

    const update = () => {
      frame = 0
      if (!sections.length) return

      const probe = window.scrollY + window.innerHeight * 0.55
      const halfBand = clamp(window.innerHeight * 0.1, 64, 120)
      let color = sections.at(-1).color

      for (let index = 0; index < boundaries.length; index += 1) {
        const boundary = boundaries[index]
        if (probe < boundary - halfBand) {
          color = sections[index].color
          break
        }
        if (probe <= boundary + halfBand) {
          const progress = (probe - boundary + halfBand) / (halfBand * 2)
          color = mixColor(sections[index].color, sections[index + 1].color, progress)
          break
        }
      }

      root.style.setProperty("--scroll-surface-color", color)
    }

    const scheduleUpdate = () => {
      if (frame) return
      frame = requestAnimationFrame(update)
    }

    const resizeObserver = new ResizeObserver(() => {
      measure()
      scheduleUpdate()
    })

    measure()
    sections.forEach(({ element }) => resizeObserver.observe(element))
    update()

    window.addEventListener("scroll", scheduleUpdate, { passive: true })
    const handleResize = () => {
      measure()
      scheduleUpdate()
    }

    window.addEventListener("resize", handleResize, { passive: true })

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      window.removeEventListener("scroll", scheduleUpdate)
      window.removeEventListener("resize", handleResize)
      root.style.removeProperty("--scroll-surface-color")
    }
  }, [])

  return <div className="scroll-surface" aria-hidden="true" />
}
