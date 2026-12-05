"use client";

import type { Task } from "../types/task";

interface Props {
    task: Task;
    onToggle: (task: Task) => void;
    onDelete: (id: number) => void;
    onEdit: (task: Task) => void;
}

export default function TaskCard({
    task,
    onToggle,
    onDelete,
    onEdit
}: Props) {
    return (
        <div className="bg-white border border-gray-200 p-4 rounded-xl flex flex-wrap items-center justify-between gap-3">

            <div className="flex items-center gap-3">

                <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onToggle(task)}
                />

                <div>
                    <h2 className={
                        task.completed
                            ? "line-through text-gray-400"
                            : "font-semibold"
                    }>
                        {task.title}
                    </h2>

                    <p className={
                        task.priority === "High"
                            ? "text-red-600 text-sm"
                            : task.priority === "Medium"
                            ? "text-yellow-600 text-sm"
                            : "text-green-600 text-sm"
                    }>
                        {task.priority} Priority
                    </p>
                </div>

            </div>

            <div className="flex gap-2">
                <button
                    onClick={() => onEdit(task)}
                    className="bg-blue-500 text-white px-3 py-1 rounded"
                >
                    Edit
                </button>

                <button
                    onClick={() => onDelete(task.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                >
                    Delete
                </button>
            </div>

        </div>
    );
}