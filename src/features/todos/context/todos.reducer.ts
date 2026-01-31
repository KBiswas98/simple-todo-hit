import type { Todo, TodosAction, TodosState } from "../todos.type";
import { createId } from "../todos.util";
import { subDays } from "date-fns";

function toggleCompletedStatus(status: Todo["status"]): Todo["status"] {
  return status === "completed" ? "in_progress" : "completed";
}

export function makeInitialTodos(): Todo[] {
  const now = new Date();
  const toTimestampDaysAgo = (days: number) => subDays(now, days).getTime();

  const seedTodo = (input: {
    title: string;
    description: string;
    status: Todo["status"];
    createdDaysAgo: number;
    updatedDaysAgo?: number;
  }): Todo => {
    const updatedDaysAgo = input.updatedDaysAgo ?? input.createdDaysAgo;
    return {
      id: createId(),
      title: input.title,
      description: input.description,
      status: input.status,
      createdAt: toTimestampDaysAgo(input.createdDaysAgo),
      updatedAt: toTimestampDaysAgo(updatedDaysAgo),
    };
  };

  return [
    seedTodo({
      title: "Lorem Ipsum",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      status: "in_progress",
      createdDaysAgo: 6,
    }),
    seedTodo({
      title: "Lorem Ipsum",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      status: "in_progress",
      createdDaysAgo: 5,
    }),
    seedTodo({
      title: "Prepare outline",
      description: "Write the first draft outline for the project.",
      status: "pending",
      createdDaysAgo: 3,
    }),
    seedTodo({
      title: "Review PRs",
      description: "Check open pull requests and leave feedback.",
      status: "pending",
      createdDaysAgo: 2,
    }),
    seedTodo({
      title: "Ship release",
      description: "Publish the release notes and tag the build.",
      status: "completed",
      createdDaysAgo: 12,
      updatedDaysAgo: 1,
    }),
  ];
}

export function makeInitialState(): TodosState {
  return {
    todos: makeInitialTodos(),
    query: "",
    filter: "all",
    expanded: {
      in_progress: true,
      pending: false,
      completed: false,
    },
    view: { screen: "list" },
  };
}

export function todosReducer(
  state: TodosState,
  action: TodosAction,
): TodosState {
  switch (action.type) {
    case "todos/add": {
      const now = Date.now();
      const newTodo: Todo = {
        id: createId(),
        title: action.payload.title.trim(),
        description: action.payload.description.trim(),
        status: "pending",
        createdAt: now,
        updatedAt: now,
      };

      return {
        ...state,
        todos: [newTodo, ...state.todos],
        view: { screen: "list" },
        expanded: { ...state.expanded, pending: true },
      };
    }

    case "todos/update": {
      const now = Date.now();
      return {
        ...state,
        todos: state.todos.map((todo) => {
          if (todo.id !== action.payload.id) return todo;
          return {
            ...todo,
            title: action.payload.title.trim(),
            description: action.payload.description.trim(),
            status: action.payload.status,
            updatedAt: now,
          };
        }),
        view: { screen: "list" },
        expanded: { ...state.expanded, [action.payload.status]: true },
      };
    }

    case "todos/toggleCompleted": {
      const now = Date.now();
      let toggledTo: Todo["status"] | null = null;

      const todos = state.todos.map((t) => {
        if (t.id !== action.payload.id) return t;
        const nextStatus = toggleCompletedStatus(t.status);
        toggledTo = nextStatus;
        return { ...t, status: nextStatus, updatedAt: now };
      });

      return {
        ...state,
        todos,
        expanded: toggledTo ? { ...state.expanded, [toggledTo]: true } : state.expanded,
      };
    }

    case "todos/remove":
      return {
        ...state,
        todos: state.todos.filter((t) => t.id !== action.payload.id),
      };

    case "ui/setQuery":
      return { ...state, query: action.payload.query };

    case "ui/setFilter":
      return { ...state, filter: action.payload.filter };

    case "ui/toggleExpanded": {
      const status = action.payload.status;
      return {
        ...state,
        expanded: { ...state.expanded, [status]: !state.expanded[status] },
      };
    }

    case "ui/navigate":
      return { ...state, view: action.payload.view };

    default: {
      const _exhaustive: never = action;
      void _exhaustive;
      return state;
    }
  }
}
