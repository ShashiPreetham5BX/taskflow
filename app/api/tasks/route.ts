import type { Task } from "../../types/task";

let tasks: Task[] = [
    {
        id: 1,
        title: "Learn TypeScript",
        priority: "High",
        completed: true
    },
    {
        id: 2,
        title: "Learn React",
        priority: "Medium",
        completed: true
    },
    {
        id: 3,
        title: "Build Next.js project",
        priority: "High",
        completed: false
    }
];

let nextId = 4;

export async function GET() {
    return Response.json(tasks);
}

export async function POST(request: Request) {
    const body = await request.json().catch(() => null);

    if (
        !body ||
        typeof body.title !== "string" ||
        !body.title.trim() ||
        !["Low", "Medium", "High"].includes(body.priority)
    ) {
        return Response.json(
            { message: "Invalid task data" },
            { status: 400 }
        );
    }

    const newTask: Task = {
        id: nextId++,
        title: body.title.trim(),
        priority: body.priority,
        completed: false
    };

    tasks.push(newTask);

    return Response.json(newTask, { status: 201 });
}

export async function PUT(request: Request) {
    const body = await request.json().catch(() => null);

    if (
        !body ||
        typeof body.id !== "number" ||
        typeof body.title !== "string" ||
        !body.title.trim() ||
        !["Low", "Medium", "High"].includes(body.priority) ||
        typeof body.completed !== "boolean"
    ) {
        return Response.json(
            { message: "Invalid task data" },
            { status: 400 }
        );
    }

    const index = tasks.findIndex(
        task => task.id === body.id
    );

    if (index === -1) {
        return Response.json(
            { message: "Task not found" },
            { status: 404 }
        );
    }

    tasks[index] = {
        id: body.id,
        title: body.title.trim(),
        priority: body.priority,
        completed: body.completed
    };

    return Response.json(tasks[index]);
}

export async function DELETE(request: Request) {
    const body = await request.json().catch(() => null);

    if (!body || typeof body.id !== "number") {
        return Response.json(
            { message: "Invalid task ID" },
            { status: 400 }
        );
    }

    if (!tasks.some(task => task.id === body.id)) {
        return Response.json(
            { message: "Task not found" },
            { status: 404 }
        );
    }

    tasks = tasks.filter(task => task.id !== body.id);

    return Response.json({
        message: "Task deleted"
    });
}