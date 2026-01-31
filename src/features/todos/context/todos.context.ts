import { createContext } from "react";
import type { TodosAction, TodosState } from "../todos.type";

export type TodosContextValue = {
  state: TodosState;
  dispatch: (action: TodosAction) => void;
};

export const TodosContext = createContext<TodosContextValue | null>(null);
