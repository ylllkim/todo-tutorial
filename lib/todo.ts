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
  createdAt: number
  completedAt: number | null
}

export function createTodo(text: string, priority: Priority = "medium"): Todo {
  return {
    id: crypto.randomUUID(),
    text,
    completed: false,
    priority,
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
  return todos
    .filter((todo) => !todo.completed)
    .sort((a, b) => b.createdAt - a.createdAt)
}

export function selectCompleted(todos: Todo[]): Todo[] {
  return todos
    .filter((todo) => todo.completed)
    .sort((a, b) => (b.completedAt ?? 0) - (a.completedAt ?? 0))
}
