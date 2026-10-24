import { PrismaClient, Status, Priority } from '@prisma/client';

const prisma = new PrismaClient();

export class TaskService {
  async createTask(userId: string, data: any) {
    return prisma.task.create({
      data: { ...data, userId, dueDate: data.dueDate ? new Date(data.dueDate) : undefined }
    });
  }

  async getUserTasks(userId: string, filters?: { status?: Status; priority?: Priority }) {
    return prisma.task.findMany({
      where: {
        userId,
        ...(filters?.status && { status: filters.status }),
        ...(filters?.priority && { priority: filters.priority })
      },
      orderBy: { createdAt: 'desc' }
    });
  }

  async getTaskById(id: string, userId: string) {
    const task = await prisma.task.findFirst({ where: { id, userId } });
    if (!task) throw new Error('Task not found');
    return task;
  }

  async updateTask(id: string, userId: string, data: any) {
    await this.getTaskById(id, userId);
    return prisma.task.update({
      where: { id },
      data: { ...data, dueDate: data.dueDate ? new Date(data.dueDate) : undefined }
    });
  }

  async deleteTask(id: string, userId: string) {
    await this.getTaskById(id, userId);
    return prisma.task.delete({ where: { id } });
  }

  async getTaskStats(userId: string) {
    const tasks = await prisma.task.findMany({ where: { userId } });
    return {
      total: tasks.length,
      todo: tasks.filter(t => t.status === 'TODO').length,
      inProgress: tasks.filter(t => t.status === 'IN_PROGRESS').length,
      done: tasks.filter(t => t.status === 'DONE').length,
      byPriority: {
        low: tasks.filter(t => t.priority === 'LOW').length,
        medium: tasks.filter(t => t.priority === 'MEDIUM').length,
        high: tasks.filter(t => t.priority === 'HIGH').length,
        urgent: tasks.filter(t => t.priority === 'URGENT').length
      }
    };
  }
}

export const taskService = new TaskService();