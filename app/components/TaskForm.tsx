"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import type { Priority, Task } from "../types/task";

interface Props {
    editingTask: Task | null;
    onSubmit: (
        title: string,
        priority: Priority
    ) => Promise<void>;
    onCancel: () => void;
}

export default function TaskForm({
    editingTask,
    onSubmit,
    onCancel
}: Props) {
    const [title, setTitle] = useState(
        editingTask?.title ?? ""
    );

    const [priority, setPriority] = useState<Priority>(
        editingTask?.priority ?? "Medium"
    );

    const [saving, setSaving] = useState(false);

    async function handleSubmit(
        e: FormEvent<HTMLFormElement>
    ) {
        e.preventDefault();

        if (!title.trim()) return;

        setSaving(true);

        try {
            await onSubmit(title.trim(), priority);

            setTitle("");
            setPriority("Medium");
        } catch {
            // The parent displays the error.
        } finally {
            setSaving(false);
        }
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white p-4 rounded-xl border border-gray-200 space-y-3"
        >
            <h2 className="font-bold text-lg">
                {editingTask ? "Edit Task" : "Add Task"}
            </h2>

            <input
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="Enter task title"
                className="border p-2 rounded w-full"
                required
            />

            <select
                value={priority}
                onChange={e =>
                    setPriority(e.target.value as Priority)
                }
                className="border p-2 rounded w-full"
            >
                <option value="Low">Low Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="High">High Priority</option>
            </select>

            <button
                type="submit"
                disabled={saving}
                className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
            >
                {saving
                    ? "Saving..."
                    : editingTask
                    ? "Update Task"
                    : "Add Task"}
            </button>

            {editingTask && (
                <button
                    type="button"
                    onClick={onCancel}
                    className="ml-2 bg-gray-200 px-4 py-2 rounded"
                >
                    Cancel
                </button>
            )}
        </form>
    );
}