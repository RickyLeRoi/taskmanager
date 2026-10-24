import { TaskService } from '../../services/task.service';

describe('TaskService', () => {
  let taskService: TaskService;

  beforeEach(() => {
    taskService = new TaskService();
  });

  test('should create task', async () => {
    const data = { title: 'Test Task' };
    const result = await taskService.createTask('user-id', data);
    expect(result).toHaveProperty('id');
    expect(result.title).toBe('Test Task');
  });

  test('should get task stats', async () => {
    const stats = await taskService.getTaskStats('user-id');
    expect(stats).toHaveProperty('total');
    expect(stats).toHaveProperty('byPriority');
  });
});