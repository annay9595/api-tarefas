import type {Task} from "../types/Task";
import { prisma } from "../config/prismaClient.js";

async function createTask(title: string): Promise<Task>{
    return prisma.task.create({
        data: {
            title
        }
    });
}

async function getAllTasks(): Promise<Task[]>{
    return prisma.task.findMany();
}

async function getTaskById (id: number): Promise<Task | null>{
    return prisma.task.findUnique({where:{id}});
}

async function updateTask(id: number, data: Partial<Task>): Promise<Task | null>{
    try {
        return await prisma.task.update ({
            where:{id},
            data: {
                title: data.title,
                completed: data.completed
            }
        });
    } catch {
        return null;
    }
}

async function deleteTask (id: number): Promise<boolean>{
    try {
        await prisma.task.delete ({
            where: {id}
        });
        return true;
    } catch {
        return false;
    }
}

 export const taskService  =  {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask
}

