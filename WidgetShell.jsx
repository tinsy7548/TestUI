export default function WidgetShell({ widget, dragging, dragOver, onDragStart, onDragEnd, onDragOver, onDragLeave, onDrop, children }) {
  const spanClass = widget.size === '2x1' ? 'span2' : widget.size === '3x1' ? 'span3' : ''
  const classes   = ['widget', spanClass, dragging ? 'dragging' : '', dragOver ? 'drag-over' : '']
    .filter(Boolean).join(' ')

  return (
    <div
      className={classes}
      draggable
      onDragStart={() => onDragStart(widget.id)}
      onDragEnd={onDragEnd}
      onDragOver={e => onDragOver(e, widget.id)}
      onDragLeave={onDragLeave}
      onDrop={e => onDrop(e, widget.id)}
    >
      {children}
    </div>
  )
}
