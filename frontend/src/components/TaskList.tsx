import { Task } from '../types'
import { useDeleteTask, useUpdateTask } from '../hooks/useTasks'

interface Props {
  tasks: Task[]
}

export default function TaskList({ tasks }: Props) {
  const { mutate: deleteTask } = useDeleteTask()
  const { mutate: updateTask } = useUpdateTask()

  const getPriorityColor = (priority: string) => {
    const colors = {
      LOW: 'bg-gray-200',
      MEDIUM: 'bg-blue-200',
      HIGH: 'bg-orange-200',
      URGENT: 'bg-red-200'
    }
    return colors[priority as keyof typeof colors]
  }

  const getStatusColor = (status: string) => {
    const colors = {
      TODO: 'bg-yellow-100',
      IN_PROGRESS: 'bg-blue-100',
      DONE: 'bg-green-100'
    }
    return colors[status as keyof typeof colors]
  }

  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <div
          key={task.id}
          className={`p-4 rounded-lg shadow ${getStatusColor(task.status)}`}
          data-testid="task-item"
        >
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <h3 className="font-semibold text-lg">{task.title}</h3>
              {task.description && (
                <p className="text-gray-600 mt-1">{task.description}</p>
              )}
              <div className="flex gap-2 mt-2">
                <span className={`px-2 py-1 rounded text-sm ${getPriorityColor(task.priority)}`}>
                  {task.priority}
                </span>
                <span className="px-2 py-1 rounded text-sm bg-white">
                  {task.status.replace('_', ' ')}
                </span>
              </div>
            </div>

            <div className="flex gap-2">
              <select
                value={task.status}
                onChange={(e) => updateTask({ id: task.id, data: { status: e.target.value } })}
                className="border rounded px-2 py-1 text-sm"
                data-testid="task-status"
              >
                <option value="TODO">To Do</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="DONE">Done</option>
              </select>

              <button
                onClick={() => deleteTask(task.id)}
                className="text-red-500 hover:text-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}

      {tasks.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No tasks found. Create your first task!
        </div>
      )}
    </div>
  )
}