import type {Task} from "../types/Task";


const tasks: Task[] = [];

function createTask(title: string): Task{
    const newTask: Task = {
        id: Math.random(),
        title: title,
        completed: false
    }
    tasks.push(newTask);

    return newTask;
}

function getAllTasks(): Task[]{
    return tasks;
}

function getTaskById (id: number): Task | undefined{
    return tasks.find(t=>t.id === id);
}

function updateTask(id: number, data: Partial<Task>){
    const task = tasks.find(t => t.id === id)
    if (!task){
        return undefined;
    }
    if (data.title !== undefined){
    task.title = data.title;
    }

    if (data.completed !== undefined){
    task.completed = data.completed;
    }

    return task;
}

function deleteTask (id: number): boolean{
    const index = tasks.findIndex(t=>t.id === id)
    if(index === -1){
        return false;
    }

    tasks.splice(index, 1);
    return true;
}

 export const taskService  =  {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask
}

