import { memo, useCallback, useEffect, useRef, useState } from "react"
import { motion, useMotionValue, useReducedMotion } from "framer-motion"

function Postcard({ project, layout, scattered, onOpen, expanded = false, flipped: controlledFlipped, onFlip }) {
  const cardRef = useRef(null)
  const dragState = useRef({ dragging: false, moved: false, startX: 0, startY: 0, origX: 0, origY: 0 })
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const [internalFlipped, setFlipped] = useState(false)
  const flipped = controlledFlipped ?? internalFlipped
  const flip = () => onFlip ? onFlip() : setFlipped((value) => !value)
  const reduceMotion = useReducedMotion()
  const [visible, setVisible] = useState(false)
  const [dragging, setDragging] = useState(false)

  const isLinkTarget = (target) => target instanceof Element && Boolean(target.closest("a"))

  useEffect(() => {
    const el = cardRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.unobserve(el)
        }
      },
      { threshold: 0.1 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const onPointerDown = useCallback((e) => {
    if (isLinkTarget(e.target)) return
    if (!scattered) return
    dragState.current = {
      dragging: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      origX: x.get(),
      origY: y.get(),
    }
    e.currentTarget.setPointerCapture(e.pointerId)
    setDragging(true)
  }, [scattered, x, y])

  const onPointerMove = useCallback((e) => {
    if (!dragState.current.dragging || !scattered) return
    const dx = e.clientX - dragState.current.startX
    const dy = e.clientY - dragState.current.startY
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) dragState.current.moved = true
    if (!dragState.current.moved) return

    x.set(dragState.current.origX + dx)
    y.set(dragState.current.origY + dy)
  }, [scattered, x, y])

  const onPointerUp = useCallback((e) => {
    if (isLinkTarget(e.target)) return
    if (!dragState.current.dragging) return
    const shouldFlip = !dragState.current.moved
    dragState.current.dragging = false
    setDragging(false)
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    if (shouldFlip) setFlipped((f) => !f)
  }, [])

  const style = scattered
    ? {
        position: "absolute",
        top: layout.top,
        left: layout.left,
        x,
        y,
        rotate: layout.rot,
        cursor: dragging ? "grabbing" : "grab",
        zIndex: dragging ? 50 : 10,
      }
    : { position: "relative" }

  return (
    <motion.div
      ref={cardRef}
      data-flipped={flipped}
      onClick={(e) => {
        if (isLinkTarget(e.target)) return
        if (onOpen) onOpen(e)
        else if (!scattered) flip()
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      style={style}
      className={`pc-scene mx-auto aspect-[7/5] w-full max-w-[35rem] select-none transition-[opacity,filter] duration-700 ease-out ${
        visible || expanded ? "opacity-100 blur-0" : "opacity-0 blur-sm"
      }`}
    >
      <motion.div
        className="pc-inner"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 240, damping: 24 }}
      >
        <div inert={flipped} className="pc-face flex flex-col rounded-sm bg-cream-card p-3 text-ink shadow-postal-lg sm:p-6">
          <div className="relative flex-1 overflow-hidden border-[0.09375rem] border-ink-soft">
            {project.image ? (
              <img
                src={project.image}
                alt={`${project.title} screenshot`}
                loading={expanded ? "eager" : "lazy"}
                decoding="async"
                draggable={false}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="hatch-placeholder w-full h-full flex items-center justify-center text-center font-mono text-[0.65625rem] text-ink-soft p-3.5 leading-relaxed">
                [ project photo/screenshot goes here ]
              </div>
            )}
          </div>
          <div className="project-card-caption">
            <h3 className="font-display text-base font-semibold leading-none sm:text-[1.35rem]">{project.title}</h3>
            <span className="text-right font-mono text-[0.55rem] text-ink-soft sm:text-[0.6875rem]">{project.tag}</span>
          </div>
          <span className="font-mono text-[0.6875rem] text-pink-deep mt-1.5">{project.role}</span>
        </div>

        <div inert={!flipped} className="pc-face pc-face-back contact-back rounded-sm p-3 text-ink shadow-postal-lg sm:p-6">
          <div className="flex h-full gap-0">
            <div
              className="project-card-description ruled-lines flex-[1.75] pr-2 font-sans text-ink-soft sm:pr-4"
              tabIndex={flipped ? 0 : -1}
              aria-label={`${project.title} project description`}
              data-lenis-prevent
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => e.stopPropagation()}
            >
              {project.message}
            </div>
            <div className="flex flex-1 flex-col justify-between pl-2 sm:pl-3.5">
              <div className="mb-1 ml-auto flex h-8 w-7 items-center justify-center border-[0.09375rem] border-dashed border-ink-soft text-center font-mono text-[0.4rem] leading-tight text-ink-soft sm:mb-2 sm:h-[2.875rem] sm:w-[2.375rem] sm:text-[0.46875rem]">
                postmark
              </div>
              <div className="flex flex-col gap-1.5">
                {project.links.map((link) => (
                  <a
                    key={`${link.label}-${link.href}`}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onPointerDown={(e) => e.stopPropagation()}
                    onPointerUp={(e) => e.stopPropagation()}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex self-start rounded-full border border-ink px-2 py-1 font-mono text-[0.5rem] transition-colors duration-200 hover:bg-ink hover:text-cream-card sm:px-2.5 sm:py-1.5 sm:text-[0.625rem]"
                  >
                    {link.label} →
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
      {onOpen && (
        <button
          type="button"
          className="project-open-trigger"
          aria-label={`Open ${project.title} project`}
          aria-haspopup="dialog"
        />
      )}
    </motion.div>
  )
}

export default memo(Postcard)
