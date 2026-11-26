import { test, expect } from '@playwright/test';
import { TodoPage } from '../pages/TodoPage';

test.describe('TodoMVC - basic todo actions', () => {
  let todo: TodoPage;

  test.beforeEach(async ({ page }) => {
    todo = new TodoPage(page);
    await todo.goto();
  });

  test('can add two todo items', async () => {
    await todo.addTodo('Buy milk');
    await todo.addTodo('Write tests');

    await expect(todo.todoItems).toHaveCount(2);
    await expect(todo.todoItems.nth(0)).toHaveText('Buy milk');
    await expect(todo.todoItems.nth(1)).toHaveText('Write tests');
  });

  test('can complete a todo and see it under Completed', async () => {
    await todo.addTodo('Buy milk');
    await todo.addTodo('Write tests');
    await todo.toggleTodo('Buy milk');

    await todo.filterBy('Completed');
    await expect(todo.todoItems).toHaveCount(1);
    await expect(todo.todoItems).toHaveText('Buy milk');
  });

  test('can delete a todo', async () => {
    await todo.addTodo('Buy milk');
    await todo.addTodo('Write tests');
    await todo.deleteTodo('Buy milk');

    await expect(todo.todoItems).toHaveCount(1);
    await expect(todo.todoItems).toHaveText('Write tests');
  });
});
