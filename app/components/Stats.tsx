import type { Task } from "../types/task";

interface Props {
    tasks: Task[];
}

export default function Stats({ tasks }: Props) {
    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = total - completed;

    const percentage = total
        ? Math.round((completed / total) * 100)
        : 0;

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-3 gap-3">

                <div className="bg-blue-100 p-4 rounded-xl">
                    <p>Total Tasks</p>
                    <h2 className="text-3xl font-bold">
                        {total}
                    </h2>
                </div>

                <div className="bg-green-100 p-4 rounded-xl">
                    <p>Completed</p>
                    <h2 className="text-3xl font-bold">
                        {completed}
                    </h2>
                </div>

                <div className="bg-yellow-100 p-4 rounded-xl">
                    <p>Pending</p>
                    <h2 className="text-3xl font-bold">
                        {pending}
                    </h2>
                </div>

            </div>

            <p>Progress: {percentage}%</p>

            <div className="bg-gray-200 rounded-full h-3">
                <div
                    className="bg-green-500 h-3 rounded-full"
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    );
}