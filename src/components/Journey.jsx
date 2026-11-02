import { useCallback, useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import Reveal from "./Reveal"
import { advanceMilestoneDrift } from "../utils/milestoneMotion"

const milestones = [
  {
    tag: "UOW · COMPUTER SCIENCE",
    title: "Dean's Scholar",
    body: "Ranked in the top 5% of the Computer Science & Software Engineering cohort at the University of Wollongong, recognised on the Dean's Merit List for sustained academic performance.",
    photo: "/items/milestones/deanslist.png",
    accent: "#2f6fdb",
  },
  {
    tag: "FOUNDER",
    title: "Built a community, 130+ strong",
    body: "Founded a university Filipino organisation and grew membership from 6 to 130+ students, building it into one of the largest cultural societies on campus. Won 2026 UOW Club of the Year.",
    photo: "/items/milestones/filo.png",
    accent: "#c65a86",
  },
  {
    tag: "STARTUP · INTERNSHIP",
    title: "Led front-end initiatives",
    body: "Interned at Synapta, an AI + education startup, owning front-end features end-to-end — from design and architecture through to production release.",
    photo: "/items/milestones/frontend.jpg",
    accent: "#4a9b6e",
  },
  {
    tag: "HACKATHONS",
    title: "Hackathon winner + competitor",
    body: "Competed across multiple hackathons, and notably placed 3rd at the Lyra × OpenAI × January Capital × Relevance AI Hackathon 2026.",
    photo: "/items/milestones/hackathon.png",
    accent: "#e2734f",
  },
  {
    tag: "UOW · COMPUTER SCIENCE",
    title: "Engineering & Info Sciences Scholar",
    body: "Awarded the Engineering and Information Sciences Scholarship for high academic achievement; currently contributing to a research program in computer vision and algorithmic systems.",
    photo: "/items/milestones/aws.png",
    accent: "#caa23c",
  },
  {
    tag: "INDUSTRY · COMPUTER SCIENCE",
    title: "Her Tech Future with ServiceNow",
    body: "One of a select group of female students from New South Wales chosen for ServiceNow's Her Tech Future program — a hands-on workshop on enterprise technology.",
    photo: "/items/milestones/servicenow.png",
    accent: "#2f6fdb",
  },
  {
    tag: "ORGANISATION",
    title: "Two newspaper features",
    body: "Featured in two publications, SBS Filipino and The Philippine Times, recognised as a multi-awarded young founder in New South Wales.",
    photo: "/items/milestones/hiraya.png",
    accent: "#c65a86",
  },
  {
    tag: "FUNDRAISING",
    title: "Two successful fundraisers",
    body: "Organised and led two charity fundraisers, raising over $570 AUD (₱25,448.39) in total to support typhoon-affected families in my hometown of Pampanga, Philippines.",
    photo: "/items/milestones/fundraiser.png",
    accent: "#4a9b6e",
  },
]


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
          <span className="milestone-folder-footnote">
            <span>FILE {String(index + 1).padStart(2, "0")}</span>
            {!expanded && <span aria-hidden="true">open ↗</span>}
          </span>
        </span>
      </span>
    </span>
  )
}

function MilestoneCloseup({ index, onClosed, reduceMotion }) {
  const dialogRef = useRef(null)
  const [visible, setVisible] = useState(true)
  const milestone = milestones[index]

  useEffect(() => {
    const dialog = dialogRef.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    dialog.showModal()
    return () => {
      dialog.close()
      document.body.style.overflow = previousOverflow
    }
  }, [])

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
              className="milestone-closeup"
              initial={reduceMotion ? false : { y: 24, scale: 0.96, rotate: -0.75 }}
              animate={{ y: 0, scale: 1, rotate: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { y: 12, scale: 0.975, opacity: 0 }}
              transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 190, damping: 28, mass: 0.9, opacity: { duration: 0.25 } }}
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
    if (reduceMotion) setSelected(index)
    else {
      openingRef.current = index
      setOpening(index)
    }
  }

  const finishOpening = (index) => {
    if (openingRef.current !== index) return
    openingRef.current = null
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
      <div className="mx-auto max-w-[84rem] px-6 sm:px-8">
        <Reveal className="milestone-heading text-center">
          <span className="milestone-eyebrow">a few things worth keeping</span>
          <h2 className="font-display font-semibold text-[clamp(2.25rem,5vw,4rem)] leading-[0.95] text-[#141313]">
            milestones earned<br />along the way
          </h2>
          <p className="milestone-intro">Little folders, big moments. Open one for the full story.</p>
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

      <p className="milestone-hint mx-auto max-w-[84rem] px-6 sm:px-8">swipe through · click a folder to open</p>
      {selected !== null && (
        <MilestoneCloseup index={selected} reduceMotion={reduceMotion} onClosed={() => {
          setSelected(null)
          noteActivity()
          sourceRef.current?.focus({ preventScroll: true })
        }} />
      )}
    </section>
  )
}
