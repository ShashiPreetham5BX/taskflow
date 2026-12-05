export type priority = 'low' | 'medium' | 'high';
export interface Task {
    id: number;
    title: string;
    priority: priority;
    completed: boolean;
    }