import { useCallback } from 'react'
import { CATEGORIES } from './data/initialTasks'
import { useLocalStorage } from './hooks/useLocalStorage'
import Countdown from './components/Countdown'
import CategoryCard from './components/CategoryCard'
import OverallProgress from './components/OverallProgress'
import './App.css'

export default function App() {
  const [categories, setCategories] = useLocalStorage('wedding-tasks', CATEGORIES)

  const handleToggle = useCallback((catId, taskId) => {
    setCategories(prev =>
      prev.map(cat =>
        cat.id !== catId ? cat : {
          ...cat,
          tasks: cat.tasks.map(t =>
            t.id !== taskId ? t : { ...t, done: !t.done }
          ),
        }
      )
    )
  }, [setCategories])

  const handleAddTask = useCallback((catId, text) => {
    setCategories(prev =>
      prev.map(cat =>
        cat.id !== catId ? cat : {
          ...cat,
          tasks: [...cat.tasks, { id: crypto.randomUUID(), text, done: false, custom: true }],
        }
      )
    )
  }, [setCategories])

  const handleDeleteTask = useCallback((catId, taskId) => {
    setCategories(prev =>
      prev.map(cat =>
        cat.id !== catId ? cat : {
          ...cat,
          tasks: cat.tasks.filter(t => t.id !== taskId),
        }
      )
    )
  }, [setCategories])

  const handleReset = useCallback(() => {
    if (window.confirm('Reset all tasks? This cannot be undone.')) {
      setCategories(CATEGORIES)
    }
  }, [setCategories])

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-ornament">✦</div>
        <h1 className="app-title">Our Wedding</h1>
        <p className="app-date">October 17, 2026</p>
        <div className="header-ornament">✦</div>
        <Countdown />
      </header>

      <main className="app-main">
        <section className="progress-section">
          <h2 className="section-heading">Planning Progress</h2>
          <OverallProgress categories={categories} />
        </section>

        <section className="tasks-section">
          <h2 className="section-heading">To-Do by Category</h2>
          <div className="category-grid">
            {categories.map(cat => (
              <CategoryCard
                key={cat.id}
                category={cat}
                onToggle={handleToggle}
                onAddTask={handleAddTask}
                onDeleteTask={handleDeleteTask}
              />
            ))}
          </div>
        </section>
      </main>

      <footer className="app-footer">
        <button className="btn-reset" onClick={handleReset}>Reset all tasks</button>
        <p className="footer-note">Progress is saved automatically in your browser.</p>
      </footer>
    </div>
  )
}
