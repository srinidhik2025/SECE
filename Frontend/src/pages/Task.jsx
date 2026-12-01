import TaskForm from "@/components/TaskForm"
import TaskList from "@/components/TaskList"
import { Button } from "@/components/UI/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/UI/card"
import API from "@/services/api"
import { useEffect, useState } from "react"

const getTasks = async () => {
    const response = await API.get('/tasks/getTasks')
    return response.data.data
}

const getErrorMessage = (error, fallback) =>
    error.response?.data?.message ||
    error.response?.data?.msg ||
    error.message ||
    fallback

const Task = () => {
    const [tasks, setTasks] = useState([])
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        status: 'pending',
        priority: 'medium',
    })
    const [editing, setEditing] = useState(false)
    const [editId, setEditId] = useState(null)
    const [error, setError] = useState('')
    const [isLoading, setIsLoading] = useState(true)
    const [isSaving, setIsSaving] = useState(false)

    const fetchTasks = async () => {
        try {
            setTasks(await getTasks())
        } catch (error) {
            console.error("Error fetching tasks", error)
            setError(getErrorMessage(error, "Unable to load tasks."))
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        let isCurrent = true
        getTasks()
            .then((taskList) => {
                if (isCurrent) setTasks(taskList)
            })
            .catch((error) => {
                console.error("Error fetching tasks", error)
                if (isCurrent) setError(getErrorMessage(error, "Unable to load tasks."))
            })
            .finally(() => {
                if (isCurrent) setIsLoading(false)
            })

        return () => {
            isCurrent = false
        }
    }, [])

    const resetForm = () => {
        setFormData({
            title: '',
            description: '',
            status: 'pending',
            priority: 'medium',
        })
        setEditId(null)
        setEditing(false)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setIsSaving(true)

        try {
            if (editing) {
                await API.put(`/tasks/update/${editId}`, formData)
            } else {
                await API.post('/tasks/createTask', formData)
            }
            resetForm()
            await fetchTasks()
        } catch (error) {
            console.error("Error saving task", error)
            setError(getErrorMessage(error, "Unable to save task."))
        } finally {
            setIsSaving(false)
        }
    }

    const handleEdit = (task) => {
        setError('')
        setFormData({
            title: task.title,
            description: task.description,
            status: task.status,
            priority: task.priority
        })
        setEditId(task._id)
        setEditing(true)
    }

    const handleDelete = async (id) => {
        setError('')
        try {
            await API.delete(`/tasks/delete/${id}`)
            await fetchTasks()
        } catch (error) {
            console.error('Error deleting task', error)
            setError(getErrorMessage(error, "Unable to delete task."))
        }
    }

  return (
    <div className="bg-gray-100 p-6">
        <h1 className="text-3xl font-bold">Task management</h1>
        <p className="text-gray-200 mt-2">Manage daily Task</p>
        <Card>
            <CardHeader>
                <CardTitle>
                    {editing ? "Edit Task" :"Create Task"}
                </CardTitle>
            </CardHeader>
            <CardContent>
                {error && <p role="alert" className="mb-4 text-sm text-red-600">{error}</p>}
                <TaskForm
                    formData={formData}
                    setFormData={setFormData}
                    onSubmit={handleSubmit}
                    editing={editing}
                    isSubmitting={isSaving}
                />
                {editing && (
                    <Button type="button" className="mt-2 w-full" variant="outline" onClick={resetForm}>
                        Cancel Editing
                    </Button>
                )}
            </CardContent>
        </Card>
        <div className="text-xl font-bold">
            <h2>All Task:{tasks.length}</h2>
            {isLoading ? (
                <p className="py-4 text-center text-sm font-normal text-gray-500">Loading tasks...</p>
            ) : (
                <TaskList tasks={tasks} onEdit={handleEdit} onDelete={handleDelete}/>
            )}
        </div>
    </div>
  )
}
export default Task