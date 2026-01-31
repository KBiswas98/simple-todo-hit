import { useContext } from "react";
import { TodosContext, type TodosContextValue } from "./todos.context";

export function useTodos(): TodosContextValue {
  const ctx = useContext(TodosContext);
  if (!ctx) throw new Error("useTodos must be used within TodosProvider");
  return ctx;
}
