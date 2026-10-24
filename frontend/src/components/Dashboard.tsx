import { useState } from 'react'
import { useAuthStore } from '../store/authStore'
import { useTasks } from '../hooks/useTasks'
import TaskList from './TaskList'
import TaskForm from './TaskForm'

export default function Dashboard() {
  const { user, logout } = useAuthStore()
  const [showForm, setShowForm] = useState(false)
  const [filter, setFilter] = useState<any>({})
  const { data: tasks, isLoading } = useTasks(filter)

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Task Manager</h1>
          <div className="flex items-center gap-4">
            <span>Welcome, {user?.name}</span>
            <button
              onClick={logout}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">My Tasks</h2>
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            data-testid="add-task-btn"
          >
            + Add Task
          </button>
        </div>

        <div className="mb-4 flex gap-4">
          <select
            onChange={(e) => setFilter({ ...filter, status: e.target.value || undefined })}
            className="border rounded px-3 py-2"
            data-testid="status-filter"
          >
            <option value="">All Status</option>
            <option value="TODO">To Do</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="DONE">Done</option>
          </select>

          <select
            onChange={(e) => setFilter({ ...filter, priority: e.target.value || undefined })}
            className="border rounded px-3 py-2"
          >
            <option value="">All Priorities</option>
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
            <option value="URGENT">Urgent</option>
          </select>
        </div>

        {isLoading ? (
          <div>Loading...</div>
        ) : (
          <TaskList tasks={tasks || []} />
        )}

        {showForm && <TaskForm onClose={() => setShowForm(false)} />}
      </main>
    </div>
  )
}