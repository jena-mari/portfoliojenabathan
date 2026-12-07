import { memo } from "react"
import { motion, useReducedMotion } from "framer-motion"

function ProjectStamp({ link, projectTitle, index }) {
  const repository = link.href.includes("github.com")
  const symbol = repository ? "</>" : link.label.includes("video") ? "▶" : link.label.includes("report") || link.label.includes("write-up") ? "¶" : "↗"

  return (
    <a
      className={`project-stamp project-stamp-${repository ? "code" : "visit"}`}
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${projectTitle}: ${link.label} (opens in a new tab)`}
    >
      <span className="project-stamp-edition" aria-hidden="true">POST / {String(index + 1).padStart(2, "0")}</span>
      <span className="project-stamp-symbol" aria-hidden="true">{symbol}</span>
      <span className="project-stamp-label">{link.label}</span>
      <span className="project-stamp-route" aria-hidden="true">{repository ? "view the code" : "take a look"} ↗</span>
    </a>
  )
}

const ProjectBack = memo(function ProjectBack({ project, flipped }) {
  const hasLinks = project.links.length > 0

  return (
    <div inert={!flipped} className="pc-face pc-face-back project-back text-ink" data-postcard-copy>
      <div className="project-back-heading">
        <div>
          <span className="project-back-kicker">behind the build</span>
          <h3 className="font-display">{project.title}</h3>
        </div>
        <span className="project-postmark" aria-hidden="true">MADE WITH<br />INTENTION</span>
      </div>
      <div className={`project-back-layout ${hasLinks ? "has-postage" : ""}`}>
        <div
          className="project-card-description"
          role="region"
          tabIndex={flipped ? 0 : -1}
          aria-label={`${project.title} project description`}
          data-lenis-prevent
        >
          <dl className="project-role-details">
            <div><dt>My role</dt><dd>{project.role}</dd></div>
            <div><dt>Focus</dt><dd>{project.focus}</dd></div>
          </dl>
          <p className="project-overview">{project.message}</p>
          <h4>My contributions</h4>
          <ul className="project-contributions">
            {project.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}
          </ul>
          <h4>Built with</h4>
          <ul className="project-technologies" aria-label="Technologies">
            {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
          {project.tools && <p className="project-tools"><strong>Project tools &amp; packages:</strong> {project.tools.join(", ")}</p>}
          {project.status && <p className="project-status"><strong>Currently:</strong> {project.status}</p>}
        </div>
        {hasLinks && (
          <nav className="project-postage" aria-label={`${project.title} project links`}>
            <span className="project-postage-label">follow the stamps</span>
            <div className="project-stamps">
              {project.links.map((link, index) => <ProjectStamp key={link.href} link={link} projectTitle={project.title} index={index} />)}
            </div>
          </nav>
        )}
      </div>
    </div>
  )
})

function Postcard({ project, onOpen, expanded = false, flipped = false, onFlip }) {
  const reduceMotion = useReducedMotion()
  const Card = expanded ? motion.div : "div"

  return (
    <div
      data-flipped={flipped}
      onClick={(event) => {
        if (event.target.closest("a, [data-postcard-copy], [data-project-demo]")) return
        if (onOpen) onOpen(event)
        else onFlip?.()
      }}
      className={`pc-scene ${expanded ? "pc-scene-expanded" : "pc-scene-preview"}`}
    >
      <Card
        className="pc-inner"
        {...(expanded ? {
          animate: { rotateY: flipped ? 180 : 0 },
          transition: reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 240, damping: 24 },
        } : {})}
      >
        <div inert={flipped} className="pc-face project-front text-ink">
          <div className="project-front-image">
            {expanded && !flipped && project.demo ? (
              <video
                className="project-demo-video"
                controls
                playsInline
                preload="none"
                poster={project.image}
                aria-label={`${project.title} demo video`}
                data-project-demo
              >
                <source src={project.demo} type="video/mp4" />
                <a href={project.demo}>Watch the {project.title} demo</a>
              </video>
            ) : project.image ? (
              <img
                src={project.image}
                alt={`${project.title} screenshot`}
                loading={expanded ? "eager" : "lazy"}
                decoding="async"
                draggable={false}
              />
            ) : (
              <div className={`project-cover project-cover-${project.cover ?? "default"}`}>
                <span className="project-cover-kicker">A FIRST-PERSON SURVIVAL GAME</span>
                <span className="project-cover-title font-display">{project.title}</span>
                <span className="project-cover-caption">explore · survive · escape</span>
              </div>
            )}
          </div>
          <div className="project-card-caption">
            <h3 className="font-display">{project.title}</h3>
            <span>{project.tag}</span>
          </div>
          <span className="project-front-role">{project.role}</span>
        </div>
        {expanded && <ProjectBack project={project} flipped={flipped} />}
      </Card>
      {onOpen && (
        <button
          type="button"
          className="project-open-trigger"
          aria-label={`Open ${project.title} project`}
          aria-haspopup="dialog"
        />
      )}
    </div>
  )
}

export default memo(Postcard)
