import { useState } from 'react'
import useLocalStorage from './useLocalStorage'
import AddTodo from './components/AddTodo'
import TodoList from './components/TodoList'
import type { Task } from './types'
import './App.css'

function App() {
  // Menyimpan daftar tugas ke Local Storage
  const [tasks, setTasks] = useLocalStorage<Task[]>('todo-tasks', [])

  // Menyimpan pilihan filter
  const [filter, setFilter] = useState<
    'all' | 'active' | 'completed'
  >('all')

  // Menambahkan tugas
  const handleAddTask = (title: string) => {
    const task: Task = {
      id: Date.now(),
      title,
      completed: false,
    }

    setTasks([...tasks, task])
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
        <AddTodo onAdd={handleAddTask} />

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
          <TodoList
            tasks={filteredTasks}
            onToggle={handleToggleTask}
            onDelete={handleDeleteTask}
          />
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