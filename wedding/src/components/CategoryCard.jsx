import { useState } from 'react'
import './CategoryCard.css'

export default function CategoryCard({ category, onToggle, onAddTask, onDeleteTask }) {
  const [expanded, setExpanded] = useState(false)
  const [newTask, setNewTask] = useState('')
  const [showInput, setShowInput] = useState(false)

  const total = category.tasks.length
  const done = category.tasks.filter(t => t.done).length
  const pct = total === 0 ? 0 : Math.round((done / total) * 100)

  function handleAdd(e) {
    e.preventDefault()
    const text = newTask.trim()
    if (!text) return
    onAddTask(category.id, text)
    setNewTask('')
    setShowInput(false)
  }

  return (
    <div className={`cat-card ${expanded ? 'expanded' : ''}`}>
      <button
        className="cat-header"
        onClick={() => setExpanded(v => !v)}
        aria-expanded={expanded}
      >
        <span className="cat-icon">{category.icon}</span>
        <span className="cat-title">{category.label}</span>
        <span className="cat-counts">{done}/{total}</span>
        <span className={`cat-chevron ${expanded ? 'open' : ''}`}>›</span>
      </button>

      <div className="cat-bar-wrap">
        <div
          className="cat-bar-fill"
          style={{ width: `${pct}%`, background: category.color }}
        />
      </div>
      <span className="cat-pct-label">{pct}% complete</span>

      {expanded && (
        <div className="cat-tasks">
          {category.tasks.map(task => (
            <div key={task.id} className={`task-item ${task.done ? 'done' : ''}`}>
              <input
                type="checkbox"
                id={`task-${task.id}`}
                checked={task.done}
                onChange={() => onToggle(category.id, task.id)}
              />
              <label htmlFor={`task-${task.id}`} className="task-text">{task.text}</label>
              {task.custom && (
                <button
                  className="btn-delete-task"
                  onClick={() => onDeleteTask(category.id, task.id)}
                  aria-label="Delete task"
                  title="Delete task"
                >×</button>
              )}
            </div>
          ))}

          {showInput ? (
            <form className="add-task-form" onSubmit={handleAdd}>
              <input
                autoFocus
                type="text"
                value={newTask}
                onChange={e => setNewTask(e.target.value)}
                placeholder="New task…"
                className="add-task-input"
              />
              <button type="submit" className="btn-add-save">Add</button>
              <button
                type="button"
                className="btn-add-cancel"
                onClick={() => { setShowInput(false); setNewTask('') }}
              >
                Cancel
              </button>
            </form>
          ) : (
            <button
              className="btn-show-input"
              onClick={() => setShowInput(true)}
            >
              + Add task
            </button>
          )}
        </div>
      )}
    </div>
  )
}
