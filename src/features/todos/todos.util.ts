import { format } from "date-fns";
import type { Todo, TodoId, TodoStatus } from "./todos.type";

export function createId(): TodoId {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

export function normalizeQuery(input: string): string {
  return input.trim().toLowerCase();
}

export function matchesTodoQuery(todo: Todo, query: string): boolean {
  if (!query) return true;
  const q = normalizeQuery(query);
  return (
    normalizeQuery(todo.title).includes(q) ||
    normalizeQuery(todo.description).includes(q) ||
    normalizeQuery(formatTodoDate(todo.createdAt)).includes(q)
  );
}

export function formatTodoDate(timestampMs: number): string {
  return format(new Date(timestampMs), "EEE dd, MMMM yyyy");
}

export function groupByStatus(todos: Todo[]): Record<TodoStatus, Todo[]> {
  return {
    in_progress: todos.filter((t) => t.status === "in_progress"),
    pending: todos.filter((t) => t.status === "pending"),
    completed: todos.filter((t) => t.status === "completed"),
  };
}

export function initialBadgeLetter(title: string): string {
  const trimmed = title.trim();
  return (trimmed[0] ?? "T").toUpperCase();
}
