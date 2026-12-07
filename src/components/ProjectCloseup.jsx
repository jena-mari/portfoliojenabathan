import { useLayoutEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from "framer-motion"
import Postcard from "./Postcard"

export default function ProjectCloseup({ project, origin, trigger, onClosed }) {
  const dialogRef = useRef(null)
  const cardRef = useRef(null)
  const returnToRef = useRef({})
  const controls = useAnimationControls()
  const reduceMotion = useReducedMotion()
  const [visible, setVisible] = useState(true)
  const [flipped, setFlipped] = useState(false)

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    dialog.showModal()

    controls.set({ x: 0, y: 0, scaleX: 1, scaleY: 1, opacity: 0 })
    const target = cardRef.current.getBoundingClientRect()
    returnToRef.current = {
      x: origin.left + origin.width / 2 - (target.left + target.width / 2),
      y: origin.top + origin.height / 2 - (target.top + target.height / 2),
      scaleX: origin.width / target.width,
      scaleY: origin.height / target.height,
    }
    controls.set(reduceMotion ? { x: 0, y: 0, scaleX: 1, scaleY: 1, opacity: 1 } : { ...returnToRef.current, opacity: 0 })
    controls.start({
      x: 0, y: 0, scaleX: 1, scaleY: 1, opacity: 1,
      transition: reduceMotion ? { duration: 0 } : {
        type: "spring", stiffness: 230, damping: 28,
        opacity: { duration: 0.16 },
      },
    })

    return () => {
      controls.stop()
      dialog.close()
      document.body.style.overflow = previousOverflow
      trigger?.focus({ preventScroll: true })
    }
  }, [controls, origin, reduceMotion, trigger])

  const close = () => {
    dialogRef.current?.querySelector("video")?.pause()
    setVisible(false)
  }
  const flip = () => {
    setFlipped((value) => !value)
  }

  return createPortal(
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby="project-closeup-title"
      aria-describedby="project-closeup-hint"
      data-lenis-prevent
      onCancel={(event) => { event.preventDefault(); close() }}
    >
      <AnimatePresence onExitComplete={onClosed}>
        {visible && (
          <motion.div
            className="project-closeup-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.28 }}
            onClick={(event) => { if (event.target === event.currentTarget) close() }}
          >
            <motion.div
              ref={cardRef}
              className="project-closeup"
              initial={{ opacity: 0 }}
              animate={controls}
              exit="closed"
              variants={{ closed: () => ({
                ...(reduceMotion ? {} : returnToRef.current),
                opacity: 0,
                transition: { duration: reduceMotion ? 0 : 0.28, ease: [0.4, 0, 0.2, 1] },
              }) }}
            >
              <div className="project-closeup-toolbar">
                <h2 id="project-closeup-title" className="font-display text-xl">{project.title}</h2>
                <button type="button" onClick={close} autoFocus aria-label="Close project">close ×</button>
              </div>
              <Postcard
                project={project}
                expanded
                flipped={flipped}
                onFlip={flip}
              />
              <div className="project-closeup-footer">
                <p id="project-closeup-hint">{flipped ? `Scroll to read the story.${project.links.length ? " Follow a stamp to explore." : ""}` : project.demo ? "Play the demo, or flip for the story and links." : "A closer look. Flip for the story and links."}</p>
                <button type="button" onClick={flip} aria-pressed={flipped}>
                  {flipped ? "show front ↶" : "flip postcard ↻"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </dialog>,
    document.body
  )
}
