import { useState } from 'react'

type AddTodoProps = {
  onAdd: (title: string) => void
}

function AddTodo({ onAdd }: AddTodoProps) {
  // Menyimpan teks input
  const [newTask, setNewTask] = useState('')

  const handleSubmit = () => {
    const trimmedTask = newTask.trim()

    if (trimmedTask === '') return

    onAdd(trimmedTask)
    setNewTask('')
  }

  return (
    <div className="todo-input">
      <input
        type="text"
        placeholder="Tulis tugas baru..."
        value={newTask}
        onChange={(event) => setNewTask(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter') handleSubmit()
        }}
      />

      <button onClick={handleSubmit}>Tambah</button>
    </div>
  )
}

export default AddTodo