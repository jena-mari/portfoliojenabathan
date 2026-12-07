import { memo, useEffect, useLayoutEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Reveal from "./Reveal"
import Postcard from "./Postcard"
import ProjectCloseup from "./ProjectCloseup"
import useLenis from "../hooks/useLenis"
import useDeskDrag from "../hooks/useDeskDrag"
import { projects } from "../data/projects"
import { trinkets } from "../data/trinkets"

gsap.registerPlugin(ScrollTrigger)

// A composed scatter stays consistent through rerenders and viewport changes.
const scatterPattern = [
  [-0.4, 0.2, -2.8], [0.15, 1.1, 2], [-0.25, -0.3, -1.4], [0.4, 1.4, 2.7],
  [-0.6, -0.4, -1.8], [0.3, 1.3, 2.4], [-0.1, 0.2, -2.6], [0.45, 1.7, 1.6],
  [0.15, 0.8, 2.2], [-0.5, -0.2, -2.1], [0.25, 1.5, 1.3], [-0.3, 0.3, -2.5],
  [0.5, 0.4, 2.6],
]

const ProjectTrinket = memo(function ProjectTrinket({ trinket }) {
  const drag = useDeskDrag()
  const [open, setOpen] = useState(false)
  const anchor = Math.max(0, projects.findIndex((project) => project.title === trinket.nearProject))

  return (
    <div
      className="project-trinket-slot"
      style={{
        "--scatter-left": trinket.left,
        "--scatter-top": trinket.top,
        "--trinket-row-1": anchor + 1,
        "--trinket-row-2": Math.floor(anchor / 2) + 1,
        "--trinket-row-3": Math.floor(anchor / 3) + 1,
        "--trinket-row-4": Math.floor(anchor / 4) + 1,
        "--desk-layer": drag.layer ?? (trinket.foreground ? 3 : 1),
      }}
    >
      <button
        ref={drag.ref}
        type="button"
        style={{ width: trinket.width, "--trinket-rot": `${trinket.rot}deg` }}
        {...drag.handlers}
        onClick={() => setOpen(true)}
        onPointerLeave={() => setOpen(false)}
        onBlur={() => setOpen(false)}
        className={`trinket-item group relative select-none text-left cursor-grab active:cursor-grabbing ${drag.dragging ? "is-dragging" : ""}`}
        aria-label={`Show note for ${trinket.alt}`}
        aria-expanded={open}
      >
        <span className={`trinket-bubble absolute bottom-[calc(100%+0.875rem)] left-1/2 z-30 -translate-x-1/2 rounded-md bg-paper px-4 py-3 font-mono text-[0.75rem] leading-relaxed text-ink transition duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 ${open ? "opacity-100" : "opacity-0"}`}>
          {trinket.note}
        </span>
        <img src={trinket.src} alt={trinket.alt} draggable={false} loading="lazy" decoding="async" className="trinket-cutout block w-full object-contain" />
      </button>
    </div>
  )
})

function GridPostcard({ project, index, onOpen }) {
  const tiltRef = useRef(null)
  const drag = useDeskDrag()
  const [x, y, rotation] = scatterPattern[index % scatterPattern.length]

  useEffect(() => {
    const el = tiltRef.current
    if (!el || window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return
    const setRotY = gsap.quickTo(el, "rotationY", { duration: 0.5, ease: "power3.out" })
    const setRotX = gsap.quickTo(el, "rotationX", { duration: 0.5, ease: "power3.out" })
    const onMove = (event) => {
      if (drag.position.current.active) return
      const rect = el.getBoundingClientRect()
      setRotY(((event.clientX - rect.left) / rect.width - 0.5) * 14)
      setRotX(((event.clientY - rect.top) / rect.height - 0.5) * -14)
    }
    const onLeave = () => { setRotY(0); setRotX(0) }
    el.addEventListener("pointermove", onMove)
    el.addEventListener("pointerleave", onLeave)
    return () => {
      el.removeEventListener("pointermove", onMove)
      el.removeEventListener("pointerleave", onLeave)
      setRotY.tween.kill()
      setRotX.tween.kill()
    }
  }, [drag.position])

  return (
    <div
      className={`project-card min-w-0 relative ${drag.dragging ? "is-dragging" : ""}`}
      style={{ "--scatter-x": `${x}rem`, "--scatter-y": `${y}rem`, "--scatter-rot": `${rotation}deg`, "--desk-layer": drag.layer ?? 2 }}
      {...drag.handlers}
    >
      <div ref={drag.ref} className="project-drag-offset">
        <div className="project-card-placement">
          <div data-reveal>
            <div ref={tiltRef} className="relative [transform-style:preserve-3d] cursor-grab active:cursor-grabbing">
              <div className="project-card-hover">
                <Postcard project={project} onOpen={(event) => onOpen({
                  project,
                  origin: event.currentTarget.getBoundingClientRect(),
                  trigger: event.currentTarget.querySelector(".project-open-trigger"),
                })} />
              </div>
              {project.favourite && (
                <>
                  <span className="sr-only">One of my favourite projects</span>
                  <img src="/items/starrr.png" alt="" aria-hidden="true" draggable={false} className="project-favourite-star" />
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  useLenis()
  const sectionRef = useRef(null)
  const [selectedProject, setSelectedProject] = useState(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-reveal]").forEach((card, index) => {
        gsap.fromTo(card, { opacity: 0, y: 40, scale: 0.96 }, {
          opacity: 1, y: 0, scale: 1, duration: 0.8,
          ease: "power3.out", delay: (index % 4) * 0.06,
          scrollTrigger: { trigger: card, start: "top 92%", once: true },
        })
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="projects" ref={sectionRef} data-scroll-section data-section-color="#91A05A" className="relative overflow-hidden py-20 text-paper sm:py-28">
      <div className="relative mx-auto max-w-[100rem] px-5 sm:px-8">
        <div className="mb-16 sm:mb-20">
          <Reveal className="max-w-3xl" direction="left">
            <span className="kicker-dash font-mono text-xs text-twine flex items-center gap-2.5 mb-3.5">
              projects &amp; works
            </span>
            <h2 className="font-display font-semibold text-[clamp(1.9rem,4vw,2.9rem)]">
              A selection of things I've built (and helped build).
            </h2>
            <p className="mt-3 text-[#E4E9D3] text-[0.96875rem] max-w-2xl">
              These are real postcards. Drag one out of place, hover for a closer look, or click to pop it open.
              Flip it over for the story and links. Keep an eye out for the trinkets scattered around too... drag them
              if you're curious 𐔌՞ ܸ.ˬ.ܸ՞𐦯
            </p>
          </Reveal>

          <p className="inline-flex items-center gap-2 rounded-full border border-paper/25 px-4 py-1.5 mt-6 font-mono text-[0.71875rem] text-[#E4E9D3]">
            ↳ drag a card around · hover to enlarge · click to open
          </p>
        </div>

        <div className="project-scatter">
          {projects.map((project, index) => <GridPostcard key={project.title} project={project} index={index} onOpen={setSelectedProject} />)}
          {trinkets.map((trinket) => <ProjectTrinket key={trinket.id} trinket={trinket} />)}
        </div>
      </div>
      {selectedProject && <ProjectCloseup {...selectedProject} onClosed={() => setSelectedProject(null)} />}
    </section>
  )
}
