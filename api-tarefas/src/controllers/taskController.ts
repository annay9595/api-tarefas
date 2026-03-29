import type { Request, Response } from "express"
import { taskService } from "../services/taskService.js"

export async function Post(req: Request, res: Response) {
    try{
        const { title } = req.body
        if (!title){
            return res.status(400).json({message: "Title is required"})
        }
        const task = await taskService.createTask(title)
        return res.status(201).json(task)
    } catch (error: any){
        return res.status(400).json({error: error.message})
    }
} 

export async function Get(req: Request, res: Response) {
  try {
    const tasks = await taskService.getAllTasks()
    return res.json(tasks)

  } catch (error: any) {
    return res.status(400).json({ error: error.message })
  }
}
export async function GetById(req: Request, res: Response) {
  try {
    const id = Number(req.params.id)
    const task = await taskService.getTaskById(id)
    if (!task) {
      return res.status(404).json({ message: "Task not found" })
    }
    return res.json(task)
  } catch (error: any) {
    return res.status(400).json({ error: error.message })
  }
}

export async function Put(req: Request, res: Response) {
  try {
    const id = Number(req.params.id)
    const data = req.body
    const updatedTask = await taskService.updateTask(id, data)
    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found" })
    }
    return res.json(updatedTask)
  } catch (error: any) {
    return res.status(400).json({ error: error.message })
  }
}

export async function Delete(req: Request, res: Response) {
  try {
    const id = Number(req.params.id)
    const deleted = await taskService.deleteTask(id)
    if (!deleted) {
      return res.status(404).json({ message: "Task not found" })
    }
    return res.status(204).send()
  } catch (error: any) {
    return res.status(400).json({ error: error.message })
  }
}