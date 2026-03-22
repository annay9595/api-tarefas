import type { Request, Response } from "express"
import { taskService } from "../services/taskService"

export function Post(req: Request, res: Response) {
  const { title } = req.body
  if (!title){
    return res.status(404).json({message: "Title is required"})
  }

  const task = taskService.createTask(title)

  return res.status(201).json(task)
} 

export function Get(req: Request, res: Response){
    const tasks = taskService.getAllTasks();

    return res.json(tasks);
}
export function GetById(req: Request, res: Response){
    const id = Number (req.params.id);
    const task = taskService.getTaskById(id);

    if (task === undefined){
        return res.status(404).json({message: "Task not Found"});
    }

    return res.json(task);
}

export function Put(req: Request, res: Response){
    const id = Number (req.params.id);
    const data = req.body;

    

    const updatedTask = taskService.updateTask(id, data);
    if(!updatedTask){
        return res.status(404).json({message: "Task not found"})
    }
    return res.json(updatedTask);
}

export function Delete(req: Request, res: Response){
    const id = Number(req.params.id);
    const deletedTask = taskService.deleteTask(id);

    if(!deletedTask){
        return res.status(404).json({message: "Task not Found"});
    }
    return res.status(204).send();
}