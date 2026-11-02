import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { motion, AnimatePresence, useAnimationControls, useReducedMotion } from "framer-motion"
import Reveal from "./Reveal"
import { advanceMilestoneDrift, getFolderOriginTransform } from "../utils/milestoneMotion"
import { milestones } from "../data/milestones"

function MilestoneProofLinks({ milestone }) {
  return (
    <span className="milestone-proofs" role="group" aria-label="Supporting links">
      <span className="milestone-proofs-label">supporting links</span>
      <span className="milestone-proof-buttons">
        {milestone.links?.map((link) => {
          const ready = Boolean(link.href?.trim())
          const Link = ready ? "a" : "button"
          return (
            <Link
              key={link.label}
              className="milestone-proof-link"
              {...(ready ? { href: link.href, target: "_blank", rel: "noopener noreferrer" } : { type: "button", disabled: true, title: "Link coming soon" })}
            >
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                <path d="M5 2.5h6l4 4v11H5z" strokeLinejoin="round" />
                <path d="M11 2.5v4h4M7.5 10h5M7.5 13h4" strokeLinecap="round" />
              </svg>
              <span className="milestone-proof-link-copy">
                <span>{link.label}</span>
                {!ready && <span className="milestone-proof-pending">coming soon</span>}
              </span>
              <span className="milestone-proof-arrow" aria-hidden="true">↗</span>
              {ready && <span className="sr-only"> (opens in a new tab)</span>}
            </Link>
          )
        })}
      </span>
    </span>
  )
}

function FolderFace({ milestone, index, expanded = false, opening = false }) {
  return (
    <span
      className={`milestone-folder ${expanded ? "milestone-folder-expanded" : ""} ${opening ? "is-opening" : ""}`}
      style={{ "--milestone-accent": milestone.accent }}
    >
      <img className="milestone-folder-art" src="/items/milestones/folder.png" alt="" draggable={false} />
      <span className="milestone-folder-tab">{milestone.tag}</span>
      <span className="milestone-folder-content">
        <span className="milestone-folder-photo">
          <img src={milestone.photo} alt={expanded ? milestone.title : ""} loading={expanded ? "eager" : "lazy"} decoding="async" draggable={false} />
        </span>
        <span className="milestone-folder-copy">
          <span className="milestone-folder-title" role="heading" aria-level={expanded ? 2 : 3} id={expanded ? "milestone-closeup-title" : undefined}>
            {milestone.title}
          </span>
          <span className="milestone-folder-body">{milestone.body}</span>
          {expanded ? <MilestoneProofLinks milestone={milestone} /> : (
            <span className="milestone-folder-footnote">
              <span>FILE {String(index + 1).padStart(2, "0")}</span>
              <span aria-hidden="true">open ↗</span>
            </span>
          )}
        </span>
      </span>
    </span>
  )
}

function MilestoneCloseup({ index, origin, onClosed, reduceMotion }) {
  const dialogRef = useRef(null)
  const closeupRef = useRef(null)
  const returnToRef = useRef({ x: 0, y: 12, scale: 0.975 })
  const controls = useAnimationControls()
  const [visible, setVisible] = useState(true)
  const milestone = milestones[index]

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    dialog.showModal()
    const target = closeupRef.current.getBoundingClientRect()
    returnToRef.current = getFolderOriginTransform(origin, target)
    if (reduceMotion) controls.set({ x: 0, y: 0, scale: 1, opacity: 1 })
    else {
      controls.set({ ...returnToRef.current, opacity: 0 })
      controls.start({
        x: 0, y: 0, scale: 1, opacity: 1,
        transition: { type: "spring", stiffness: 210, damping: 30, mass: 0.85, opacity: { duration: 0.2 } },
      })
    }
    return () => {
      controls.stop()
      dialog.close()
      document.body.style.overflow = previousOverflow
    }
  }, [controls, origin, reduceMotion])

  const close = () => setVisible(false)

  return createPortal(
    <dialog
      ref={dialogRef}
      className="milestone-dialog"
      aria-labelledby="milestone-closeup-title"
      data-lenis-prevent
      onCancel={(event) => { event.preventDefault(); close() }}
    >
      <AnimatePresence onExitComplete={() => { dialogRef.current.close(); onClosed() }}>
        {visible && (
          <motion.div
            className="milestone-closeup-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.32, ease: "easeInOut" }}
            onClick={(event) => { if (event.target === event.currentTarget) close() }}
          >
            <motion.div
              ref={closeupRef}
              className="milestone-closeup"
              initial={{ opacity: 0 }}
              animate={controls}
              exit="closed"
              variants={{ closed: () => reduceMotion ? { opacity: 0, transition: { duration: 0 } } : {
                ...returnToRef.current, opacity: 0,
                transition: { duration: 0.32, ease: [0.4, 0, 0.2, 1] },
              } }}
            >
              <div className="milestone-closeup-toolbar">
                <span>THE MILESTONE FILES / {String(index + 1).padStart(2, "0")}</span>
                <button type="button" onClick={close} autoFocus aria-label="Close milestone">close ×</button>
              </div>
              <FolderFace milestone={milestone} index={index} expanded />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </dialog>,
    document.body
  )
}

export default function Journey() {
  const reduceMotion = useReducedMotion()
  const viewportRef = useRef(null)
  const reelRef = useRef(null)
  const driftRef = useRef({ offset: 0, velocity: 0 })
  const groupRef = useRef(null)
  const groupWidthRef = useRef(0)
  const sourceRef = useRef(null)
  const originRef = useRef(null)
  const openingRef = useRef(null)
  const interactionRef = useRef({ keyboardFocus: false, down: false, until: 0, inView: false })
  const dragRef = useRef({ startX: 0, scrollLeft: 0, moved: false })
  const [opening, setOpening] = useState(null)
  const [selected, setSelected] = useState(null)

  const commitDrift = useCallback(() => {
    const viewport = viewportRef.current
    if (!viewport) return
    viewport.scrollLeft += driftRef.current.offset
    driftRef.current = { offset: 0, velocity: 0 }
    reelRef.current.style.transform = "translate3d(0, 0, 0)"
  }, [])

  const noteActivity = () => {
    interactionRef.current.until = performance.now() + 1800
  }

  useEffect(() => {
    const viewport = viewportRef.current
    const group = groupRef.current
    let groupWidth = group.getBoundingClientRect().width
    groupWidthRef.current = groupWidth
    viewport.scrollLeft = groupWidth
    const observer = new ResizeObserver(() => {
      commitDrift()
      const nextWidth = group.getBoundingClientRect().width
      viewport.scrollLeft = groupWidth ? viewport.scrollLeft / groupWidth * nextWidth : nextWidth
      groupWidth = nextWidth
      groupWidthRef.current = nextWidth
    })
    observer.observe(group)
    const visibility = new IntersectionObserver(([entry]) => {
      interactionRef.current.inView = entry.isIntersecting
    })
    visibility.observe(viewport)
    const release = () => {
      if (interactionRef.current.down) {
        interactionRef.current.down = false
        interactionRef.current.until = performance.now() + 1800
      }
    }
    window.addEventListener("pointerup", release)
    window.addEventListener("pointercancel", release)
    window.addEventListener("blur", release)
    return () => {
      observer.disconnect()
      visibility.disconnect()
      window.removeEventListener("pointerup", release)
      window.removeEventListener("pointercancel", release)
      window.removeEventListener("blur", release)
    }
  }, [commitDrift])

  useEffect(() => {
    const viewport = viewportRef.current
    let frame
    let lastTime = 0
    const tick = (time) => {
      const elapsed = lastTime ? time - lastTime : 0
      lastTime = time
      const interaction = interactionRef.current
      const stopped = reduceMotion || selected !== null || opening !== null || document.hidden ||
        !interaction.inView || interaction.down || interaction.keyboardFocus
      const next = advanceMilestoneDrift({ ...driftRef.current, scrollLeft: viewport.scrollLeft }, {
        elapsed,
        width: groupWidthRef.current,
        canDrift: !stopped && time > interaction.until,
        canWrap: !interaction.keyboardFocus && !interaction.down,
        immediateStop: stopped,
      })
      if (next.offset !== driftRef.current.offset) {
        reelRef.current.style.transform = `translate3d(${-next.offset}px, 0, 0)`
      }
      driftRef.current = next
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [reduceMotion, selected, opening])

  const selectFolder = (index, event) => {
    commitDrift()
    sourceRef.current = event.currentTarget
    originRef.current = event.currentTarget.getBoundingClientRect()
    if (reduceMotion) setSelected(index)
    else {
      openingRef.current = index
      setOpening(index)
    }
  }

  const finishOpening = (index) => {
    if (openingRef.current !== index) return
    openingRef.current = null
    originRef.current = sourceRef.current?.getBoundingClientRect()
    setSelected(index)
    setOpening(null)
  }

  const go = (direction) => {
    commitDrift()
    noteActivity()
    viewportRef.current.scrollBy({
      left: direction * groupWidthRef.current / milestones.length,
      behavior: reduceMotion ? "instant" : "smooth",
    })
  }

  const onPointerDown = (event) => {
    if (event.button !== 0) return
    commitDrift()
    interactionRef.current.keyboardFocus = false
    noteActivity()
    interactionRef.current.down = true
    dragRef.current = { startX: event.clientX, scrollLeft: viewportRef.current.scrollLeft, moved: false }
  }

  const onPointerMove = (event) => {
    noteActivity()
    if (!interactionRef.current.down || event.pointerType !== "mouse") return
    const distance = event.clientX - dragRef.current.startX
    if (Math.abs(distance) > 6) {
      dragRef.current.moved = true
      event.currentTarget.setPointerCapture(event.pointerId)
    }
    if (dragRef.current.moved) viewportRef.current.scrollLeft = dragRef.current.scrollLeft - distance
  }

  const onPointerUp = (event) => {
    interactionRef.current.down = false
    noteActivity()
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
  }

  return (
    <section id="journey" data-scroll-section data-section-color="#F6CFDA" className="milestone-section overflow-hidden font-google">
      <div className="mx-auto w-full max-w-[84rem] px-6 sm:px-8">
        <Reveal className="milestone-heading text-center">
          <h2 className="font-display font-semibold text-[clamp(2.25rem,5vw,4rem)] leading-[0.95] text-[#141313]">
            milestones earned<br />along the way
          </h2>
          <p className="milestone-intro">small achievements in life. open a folder for the full story  .ᶻ 𝗓 𐰁 .ᐟ</p>
        </Reveal>
      </div>

      <div
        ref={viewportRef}
        className="milestone-viewport"
        role="region"
        aria-roledescription="carousel"
        aria-label="Milestone folders"
        data-lenis-prevent
        onPointerEnter={noteActivity}
        onFocusCapture={(event) => {
          commitDrift()
          interactionRef.current.keyboardFocus = event.target.matches(":focus-visible")
          noteActivity()
        }}
        onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) interactionRef.current.keyboardFocus = false }}
        onWheel={() => { commitDrift(); noteActivity() }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault()
            go(event.key === "ArrowLeft" ? -1 : 1)
          }
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onLostPointerCapture={() => { interactionRef.current.down = false; noteActivity() }}
        onClickCapture={(event) => {
          if (dragRef.current.moved && event.detail > 0) { event.preventDefault(); event.stopPropagation() }
        }}
      >
        <div ref={reelRef} className="milestone-reel">
          {[0, 1, 2].map((copy) => (
            <div key={copy} ref={copy === 0 ? groupRef : undefined} className="milestone-group" aria-hidden={copy !== 1 ? true : undefined}>
              {milestones.map((milestone, index) => (
                <motion.button
                  type="button"
                  key={milestone.title}
                  className="milestone-folder-button"
                  tabIndex={copy === 1 ? 0 : -1}
                  aria-label={`Open milestone: ${milestone.title}`}
                  aria-haspopup="dialog"
                  onClick={(event) => selectFolder(index, event)}
                  animate={opening === index ? { y: -10, rotate: -1, scale: 1.018 } : { y: 0, rotate: 0, scale: 1 }}
                  whileHover={opening === null && !reduceMotion ? { y: -4 } : undefined}
                  transition={{ duration: reduceMotion ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }}
                  onAnimationComplete={(animation) => { if (animation.scale === 1.018) finishOpening(index) }}
                >
                  <FolderFace milestone={milestone} index={index} opening={opening === index} />
                </motion.button>
              ))}
            </div>
          ))}
        </div>
      </div>

      {selected !== null && (
        <MilestoneCloseup index={selected} origin={originRef.current} reduceMotion={reduceMotion} onClosed={() => {
          setSelected(null)
          noteActivity()
          sourceRef.current?.focus({ preventScroll: true })
        }} />
      )}
    </section>
  )
}
