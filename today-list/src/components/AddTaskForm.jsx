import { useState } from 'react'

export default function AddTaskForm({ onAddTask }) {
  const [text, setText] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const trimmed = text.trim()
    if (trimmed === '') return

    onAddTask(trimmed)
    setText('')
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="add-input"
        placeholder="Что нужно сделать сегодня?"
        value={text}
        onChange={(event) => setText(event.target.value)}
        aria-label="Новая задача"
      />
      <button type="submit" className="add-button">
        Добавить
      </button>
    </form>
  )
}
