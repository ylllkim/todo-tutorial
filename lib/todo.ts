export type Priority = "high" | "medium" | "low"

export const PRIORITIES: Priority[] = ["high", "medium", "low"]

export const PRIORITY_LABELS: Record<Priority, string> = {
  high: "높음",
  medium: "보통",
  low: "낮음",
}

export interface Todo {
  id: string
  text: string
  completed: boolean
  priority: Priority
  dueDate: string | null
  createdAt: number
  completedAt: number | null
}

export function createTodo(
  text: string,
  priority: Priority = "medium",
  dueDate: string | null = null
): Todo {
  return {
    id: crypto.randomUUID(),
    text,
    completed: false,
    priority,
    dueDate,
    createdAt: Date.now(),
    completedAt: null,
  }
}

export function toggleTodo(todo: Todo): Todo {
  const completed = !todo.completed
  return {
    ...todo,
    completed,
    completedAt: completed ? Date.now() : null,
  }
}

export function selectActive(todos: Todo[]): Todo[] {
  return todos.filter((todo) => !todo.completed)
}

export function selectCompleted(todos: Todo[]): Todo[] {
  return todos.filter((todo) => todo.completed)
}

export type Filter = "all" | "active" | "completed"

export const FILTERS: Filter[] = ["all", "active", "completed"]

export const FILTER_LABELS: Record<Filter, string> = {
  all: "전체",
  active: "진행중",
  completed: "완료",
}

export function selectByFilter(todos: Todo[], filter: Filter): Todo[] {
  switch (filter) {
    case "active":
      return selectActive(todos)
    case "completed":
      return selectCompleted(todos)
    case "all":
    default:
      return [...todos]
  }
}

export type SortOption = "created" | "name"

export const SORT_OPTIONS: SortOption[] = ["created", "name"]

export const SORT_LABELS: Record<SortOption, string> = {
  created: "생성일순",
  name: "이름순",
}

export function selectBySort(todos: Todo[], sort: SortOption): Todo[] {
  switch (sort) {
    case "name":
      return [...todos].sort((a, b) => a.text.localeCompare(b.text, "ko"))
    case "created":
    default:
      return [...todos].sort((a, b) => b.createdAt - a.createdAt)
  }
}
