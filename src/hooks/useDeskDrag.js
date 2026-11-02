import { useEffect, useRef, useState } from "react"

let nextDeskLayer = 10

// These offsets live on a stable DOM node for this page load, independently of
// reveal and hover animations. They intentionally reset when the site reloads.
export default function useDeskDrag() {
  const ref = useRef(null)
  const position = useRef({ active: false, moved: false, x: 0, y: 0, startX: 0, startY: 0, originX: 0, originY: 0 })
  const [dragging, setDragging] = useState(false)
  const [layer, setLayer] = useState(null)

  useEffect(() => {
    const finish = () => {
      if (!position.current.active) return
      position.current.active = false
      setDragging(false)
    }
    window.addEventListener("pointerup", finish)
    window.addEventListener("pointercancel", finish)
    window.addEventListener("blur", finish)
    return () => {
      window.removeEventListener("pointerup", finish)
      window.removeEventListener("pointercancel", finish)
      window.removeEventListener("blur", finish)
    }
  }, [])

  const finish = (event) => {
    if (!position.current.active) return
    position.current.active = false
    setDragging(false)
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
  }

  return {
    ref,
    position,
    dragging,
    layer,
    handlers: {
      onPointerDown(event) {
        if (event.button !== 0 || event.pointerType === "touch") return
        if (event.target.closest?.("a, [data-lenis-prevent]")) return
        const current = position.current
        current.active = true
        current.moved = false
        current.startX = event.clientX
        current.startY = event.clientY
        current.originX = current.x
        current.originY = current.y
        setLayer(++nextDeskLayer)
      },
      onPointerMove(event) {
        const current = position.current
        if (!current.active) return
        const dx = event.clientX - current.startX
        const dy = event.clientY - current.startY
        if (!current.moved && (Math.abs(dx) > 4 || Math.abs(dy) > 4)) {
          current.moved = true
          event.currentTarget.setPointerCapture(event.pointerId)
          setDragging(true)
        }
        if (!current.moved) return
        current.x = current.originX + dx
        current.y = current.originY + dy
        ref.current.style.setProperty("--desk-x", `${current.x}px`)
        ref.current.style.setProperty("--desk-y", `${current.y}px`)
      },
      onPointerUp: finish,
      onPointerCancel: finish,
      onLostPointerCapture: finish,
      onClickCapture(event) {
        if (event.target.closest?.("a, [data-lenis-prevent]")) return
        if (position.current.moved && event.detail > 0) {
          event.preventDefault()
          event.stopPropagation()
          position.current.moved = false
        }
      },
    },
  }
}
