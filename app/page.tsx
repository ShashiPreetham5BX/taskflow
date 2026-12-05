"use client";

import { useState, useEffect } from "react";
import type { Task, Priority } from "./types/task";
import TaskCard from "./components/TaskCard";
import TaskForm from "./components/TaskForm";
import Stats from "./components/Stats";

export default function Home() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [editingTask, setEditingTask] =
        useState<Task | null>(null);

    async function fetchTasks() {
        try {
            const response = await fetch("/api/tasks");

            if (!response.ok) {
                throw new Error("Failed to fetch tasks");
            }

            const data: Task[] = await response.json();

            setTasks(data);
            setError("");
        } catch {
            setError("Failed to load tasks");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchTasks();
    }, []);

    async function saveTask(
        title: string,
        priority: Priority
    ) {
        try {
            const response = await fetch("/api/tasks", {
                method: editingTask ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(
                    editingTask
                        ? { ...editingTask, title, priority }
                        : { title, priority }
                )
            });

            if (!response.ok) {
                throw new Error("Failed to save task");
            }

            setEditingTask(null);
            await fetchTasks();
        } catch {
            setError("Failed to save task");
            throw new Error("Failed to save task");
        }
    }

    async function toggleTask(task: Task) {
        try {
            const response = await fetch("/api/tasks", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    ...task,
                    completed: !task.completed
                })
            });

            if (!response.ok) {
                throw new Error("Update failed");
            }

            await fetchTasks();
        } catch {
            setError("Failed to update task");
        }
    }

    async function deleteTask(id: number) {
        try {
            const response = await fetch("/api/tasks", {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ id })
            });

            if (!response.ok) {
                throw new Error("Delete failed");
            }

            if (editingTask?.id === id) {
                setEditingTask(null);
            }

            await fetchTasks();
        } catch {
            setError("Failed to delete task");
        }
    }

    const filteredTasks = tasks.filter(task => {
        const matchesSearch = task.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesFilter =
            filter === "all" ||
            (filter === "completed" && task.completed) ||
            (filter === "pending" && !task.completed);

        return matchesSearch && matchesFilter;
    });

    if (loading) {
        return <h2 className="p-6">Loading tasks...</h2>;
    }

    return (
        <main className="max-w-3xl mx-auto p-6 space-y-6">

            <h1 className="text-3xl font-bold">
                Task Management Dashboard
            </h1>

            {error && (
                <p className="bg-red-100 text-red-600 p-3 rounded">
                    {error}
                </p>
            )}

            <Stats tasks={tasks} />

            <TaskForm
                key={editingTask?.id ?? "new"}
                editingTask={editingTask}
                onSubmit={saveTask}
                onCancel={() => setEditingTask(null)}
            />

            <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search tasks..."
                className="border bg-white p-3 rounded w-full"
            />

            <div className="flex gap-2 flex-wrap">
                {["all", "pending", "completed"].map(item => (
                    <button
                        key={item}
                        onClick={() => setFilter(item)}
                        className={`px-4 py-2 rounded capitalize ${
                            filter === item
                                ? "bg-blue-600 text-white"
                                : "bg-gray-200"
                        }`}
                    >
                        {item}
                    </button>
                ))}
            </div>

            {filteredTasks.length === 0 && (
                <p className="text-gray-500">
                    No tasks found
                </p>
            )}

            {filteredTasks.map(task => (
                <TaskCard
                    key={task.id}
                    task={task}
                    onToggle={toggleTask}
                    onDelete={deleteTask}
                    onEdit={setEditingTask}
                />
            ))}

        </main>
    );
}