import type { TodoStatus } from "./todos.type";

export const TODOS_STORAGE_KEY = "simple-todo-app.todos.v1";

export const TODO_STATUS_LABEL: Record<TodoStatus, string> = {
  pending: "Pending",
  in_progress: "In Progress",
  completed: "Completed",
};

export const TODO_STATUS_DOT_CLASS: Record<TodoStatus, string> = {
  pending: "todoStatusDot--pending",
  in_progress: "todoStatusDot--inProgress",
  completed: "todoStatusDot--completed",
};

export const TODO_ICONS = {
  SEARCH: "mdi:magnify",
  PLUS: "mdi:plus",
  CHEVRON_DOWN: "mdi:chevron-down",
  CHEVRON_UP: "mdi:chevron-up",
  BACK: "mdi:arrow-left",
  TRASH: "mdi:trash-can-outline",
  EDIT: "mdi:pencil-outline",
  CHECK: "mdi:check-circle-outline",
} as const;
