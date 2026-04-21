import { useRef, useState } from 'react'

export function useDragDrop(widgets, setWidgets) {
  const dragSrc = useRef(null)
  const [dragOverId, setDragOverId] = useState(null)
  const [draggingId, setDraggingId] = useState(null)

  function onDragStart(id) {
    dragSrc.current = id
    setDraggingId(id)
  }

  function onDragEnd() {
    dragSrc.current = null
    setDraggingId(null)
    setDragOverId(null)
  }

  function onDragOver(e, id) {
    e.preventDefault()
    if (id !== dragSrc.current) setDragOverId(id)
  }

  function onDragLeave() {
    setDragOverId(null)
  }

  function onDrop(e, dstId) {
    e.preventDefault()
    setDragOverId(null)
    const srcId = dragSrc.current
    if (!srcId || srcId === dstId) return

    setWidgets(prev => {
      const next = [...prev]
      const si   = next.findIndex(w => w.id === srcId)
      const di   = next.findIndex(w => w.id === dstId)
      if (si < 0 || di < 0) return prev
      ;[next[si], next[di]] = [next[di], next[si]]
      return next
    })
  }

  return { draggingId, dragOverId, onDragStart, onDragEnd, onDragOver, onDragLeave, onDrop }
}
