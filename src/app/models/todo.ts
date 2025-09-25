export interface Todo{
    id:string,
    title: string;
    completed: boolean;
    dueDate: Date;
    priority: 'Low' | 'Medium' | 'High';
}