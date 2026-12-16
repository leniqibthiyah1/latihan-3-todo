import { useState } from 'react'
import useLocalStorage from './useLocalStorage'
import './App.css'

type Task = {
  id: number
  title: string
  completed: boolean
}

function App() {
// Menyimpan daftar tugas ke Local Storage
const [tasks, setTasks] = useLocalStorage<Task[]>('todo-tasks', [])

  // Menyimpan teks input
  const [newTask, setNewTask] = useState('')

  // Menyimpan pilihan filter
  const [filter, setFilter] = useState<
    'all' | 'active' | 'completed'
  >('all')

  // Menambahkan tugas
  const handleAddTask = () => {
    const trimmedTask = newTask.trim()

    if (trimmedTask === '') return

    const task: Task = {
      id: Date.now(),
      title: trimmedTask,
      completed: false,
    }

    setTasks([...tasks, task])
    setNewTask('')
  }

  // Menghapus tugas
  const handleDeleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  // Mengubah status tugas
  const handleToggleTask = (id: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    )
  }

  // Mengatur tugas berdasarkan filter
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  })

  return (
    <div className="todo-container">
      <header className="todo-header">
        <h1>My Todo List ✨</h1>
        <p>Atur kegiatanmu dan selesaikan satu per satu.</p>
      </header>

      <main className="todo-card">
        <h2>Daftar Tugas</h2>

        {/* Input tugas */}
        <div className="todo-input">
          <input
            type="text"
            placeholder="Tulis tugas baru..."
            value={newTask}
            onChange={(event) => setNewTask(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') handleAddTask()
            }}
          />

          <button onClick={handleAddTask}>
            Tambah
          </button>
        </div>

        {/* Filter tugas */}
        <div className="todo-filter">
          <button
            className={filter === 'all' ? 'active' : ''}
            onClick={() => setFilter('all')}
          >
            Semua
          </button>

          <button
            className={filter === 'active' ? 'active' : ''}
            onClick={() => setFilter('active')}
          >
            Belum Selesai
          </button>

          <button
            className={filter === 'completed' ? 'active' : ''}
            onClick={() => setFilter('completed')}
          >
            Selesai
          </button>
        </div>

        {/* Daftar tugas */}
        {filteredTasks.length === 0 ? (
          <p className="empty-message">
            {tasks.length === 0
              ? 'Belum ada tugas. Yuk, tambahkan tugas pertamamu!'
              : 'Tidak ada tugas pada kategori ini.'}
          </p>
        ) : (
          <ul className="todo-list">
            {filteredTasks.map((task) => (
              <li
                key={task.id}
                className={task.completed ? 'completed' : ''}
              >
                <label>
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => handleToggleTask(task.id)}
                  />

                  <span>{task.title}</span>
                </label>

                <button
                  className="delete-button"
                  onClick={() => handleDeleteTask(task.id)}
                >
                  Hapus
                </button>
              </li>
            ))}
          </ul>
        )}

        <p className="task-count">
          Total tugas: {tasks.length} | Selesai:{' '}
          {tasks.filter((task) => task.completed).length}
        </p>
      </main>
    </div>
  )
}

export default App
