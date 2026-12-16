import type { Task } from '../types'

type TodoItemProps = {
  task: Task
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}

function TodoItem({ task, onToggle, onDelete }: TodoItemProps) {
  return (
    <li className={task.completed ? 'completed' : ''}>
      <label>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />

        <span>{task.title}</span>
      </label>

      <button className="delete-button" onClick={() => onDelete(task.id)}>
        Hapus
      </button>
    </li>
  )
}

export default TodoItem