import { Response } from 'express';
import { taskService } from '../services/task.service';
import { AuthRequest } from '../middleware/auth.middleware';
import { Status, Priority } from '@prisma/client';

export class TaskController {
  async createTask(req: AuthRequest, res: Response) {
    try {
      const task = await taskService.createTask(req.userId!, req.body);
      res.status(201).json(task);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async getTasks(req: AuthRequest, res: Response) {
    try {
      const { status, priority } = req.query;
      const tasks = await taskService.getUserTasks(req.userId!, {
        status: status as Status,
        priority: priority as Priority
      });
      res.json(tasks);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async getTask(req: AuthRequest, res: Response) {
    try {
      const task = await taskService.getTaskById(req.params.id, req.userId!);
      res.json(task);
    } catch (error: any) {
      res.status(404).json({ error: error.message });
    }
  }

  async updateTask(req: AuthRequest, res: Response) {
    try {
      const task = await taskService.updateTask(req.params.id, req.userId!, req.body);
      res.json(task);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async deleteTask(req: AuthRequest, res: Response) {
    try {
      await taskService.deleteTask(req.params.id, req.userId!);
      res.status(204).send();
    } catch (error: any) {
      res.status(404).json({ error: error.message });
    }
  }

  async getStats(req: AuthRequest, res: Response) {
    try {
      const stats = await taskService.getTaskStats(req.userId!);
      res.json(stats);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
}

export const taskController = new TaskController();