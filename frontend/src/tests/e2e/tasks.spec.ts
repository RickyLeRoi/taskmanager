import { test, expect } from '@playwright/test';

test.describe('Task Management E2E', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');

    // Register new user
    await page.click('text=Need an account? Register');
    await page.fill('[data-testid="name"]', 'Test User');
    await page.fill('[data-testid="email"]', `test${Date.now()}@test.com`);
    await page.fill('[data-testid="password"]', 'password123');
    await page.click('[data-testid="login-btn"]');

    await page.waitForURL('**/dashboard');
  });

  test('should create a new task', async ({ page }) => {
    await page.click('[data-testid="add-task-btn"]');
    await page.fill('[data-testid="task-title"]', 'E2E Test Task');
    await page.fill('[data-testid="task-description"]', 'This is a test');
    await page.selectOption('[data-testid="task-priority"]', 'HIGH');
    await page.click('[data-testid="save-task-btn"]');

    await expect(page.locator('text=E2E Test Task')).toBeVisible();
  });

  test('should filter tasks by status', async ({ page }) => {
    // Create a task first
    await page.click('[data-testid="add-task-btn"]');
    await page.fill('[data-testid="task-title"]', 'Filter Test');
    await page.click('[data-testid="save-task-btn"]');

    await page.selectOption('[data-testid="status-filter"]', 'TODO');
    await expect(page.locator('[data-testid="task-item"]')).toBeVisible();
  });

  test('should update task status', async ({ page }) => {
    // Create a task
    await page.click('[data-testid="add-task-btn"]');
    await page.fill('[data-testid="task-title"]', 'Status Update Test');
    await page.click('[data-testid="save-task-btn"]');

    // Update status
    await page.selectOption('[data-testid="task-status"]', 'DONE');
    await page.waitForTimeout(500);

    const taskCard = page.locator('text=Status Update Test').locator('..');
    await expect(taskCard).toHaveClass(/bg-green-100/);
  });

  test('should delete a task', async ({ page }) => {
    // Create a task
    await page.click('[data-testid="add-task-btn"]');
    await page.fill('[data-testid="task-title"]', 'Delete Test Task');
    await page.click('[data-testid="save-task-btn"]');

    // Delete it
    await page.click('text=Delete');
    await page.waitForTimeout(500);

    await expect(page.locator('text=Delete Test Task')).not.toBeVisible();
  });

  test('should logout successfully', async ({ page }) => {
    await page.click('text=Logout');
    await page.waitForURL('**/login');
    await expect(page.locator('text=Login')).toBeVisible();
  });
});