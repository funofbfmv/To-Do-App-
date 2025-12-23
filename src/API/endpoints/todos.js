import { request } from '../config';

export function getTodos() {
  return request('/todos/');
}

export function createTodo(title, priority = 'medium') {
  return request('/todos/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, priority }),
  });
}

export function deleteTodo(id) {
  return request(`/todos/${id}`, { method: 'DELETE' });
}

export function updateTodo(id, data) {
  return request(`/todos/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
}