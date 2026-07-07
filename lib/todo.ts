export interface Todo {
  id: string
  text: string
  completed: boolean
  createdAt: number
  completedAt: number | null
}

export function createTodo(text: string): Todo {
  return {
    id: crypto.randomUUID(),
    text,
    completed: false,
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
