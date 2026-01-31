export type TodoStatus = "pending" | "in_progress" | "completed";

export type TodoId = string;

export type Todo = {
  id: TodoId;
  title: string;
  description: string;
  status: TodoStatus;
  createdAt: number;
  updatedAt: number;
};

export type TodoView =
  | { screen: "list" }
  | { screen: "add" }
  | { screen: "edit"; id: TodoId };

export type TodoFilter = "all" | "completed" | "incomplete";

export type TodosState = {
  todos: Todo[];
  query: string;
  filter: TodoFilter;
  expanded: Record<TodoStatus, boolean>;
  view: TodoView;
};

export type TodosAction =
  | { type: "todos/add"; payload: { title: string; description: string } }
  | { type: "todos/toggleCompleted"; payload: { id: TodoId } }
  | {
      type: "todos/update";
      payload: {
        id: TodoId;
        title: string;
        description: string;
        status: TodoStatus;
      };
    }
  | { type: "todos/remove"; payload: { id: TodoId } }
  | { type: "ui/setQuery"; payload: { query: string } }
  | { type: "ui/setFilter"; payload: { filter: TodoFilter } }
  | { type: "ui/toggleExpanded"; payload: { status: TodoStatus } }
  | { type: "ui/navigate"; payload: { view: TodoView } };
