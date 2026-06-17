import { useMemo, useState } from 'react'
import AddTaskForm from './components/AddTaskForm.jsx'
import TaskList from './components/TaskList.jsx'
import TaskFilter from './components/TaskFilter.jsx'
import { useLocalStorage } from './useLocalStorage.js'
import './index.css'

function createTask(text) {
  return {
    id: crypto.randomUUID(),
    text,
    done: false,
  }
}

export default function App() {
  const [tasks, setTasks] = useLocalStorage('today-list-tasks', [])
  const [filter, setFilter] = useState('all')

  function handleAddTask(text) {
    setTasks((prev) => [...prev, createTask(text)])
  }

  function handleToggleTask(id) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    )
  }

  function handleDeleteTask(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  function handleClearDone() {
    setTasks((prev) => prev.filter((task) => !task.done))
  }

  const visibleTasks = useMemo(() => {
    if (filter === 'active') return tasks.filter((task) => !task.done)
    if (filter === 'done') return tasks.filter((task) => task.done)
    return tasks
  }, [tasks, filter])

  const doneCount = tasks.filter((task) => task.done).length
  const totalCount = tasks.length

  return (
    <div className="page">
      <main className="card">
        <header className="card-header">
          <p className="eyebrow">сегодня</p>
          <h1>Один день, один список</h1>
          <p className="subtitle">
            {totalCount === 0
              ? 'Начните с одной маленькой задачи.'
              : `Выполнено ${doneCount} из ${totalCount}`}
          </p>
        </header>

        <AddTaskForm onAddTask={handleAddTask} />

        <TaskFilter activeFilter={filter} onChange={setFilter} />

        <TaskList
          tasks={visibleTasks}
          onToggle={handleToggleTask}
          onDelete={handleDeleteTask}
        />

        {doneCount > 0 && (
          <button type="button" className="clear-button" onClick={handleClearDone}>
            Убрать выполненные ({doneCount})
          </button>
        )}
      </main>

      <p className="page-note">Список сохраняется в этом браузере автоматически.</p>
    </div>
  )
}
