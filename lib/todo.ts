export type Priority = "high" | "medium" | "low"

export const PRIORITIES: Priority[] = ["high", "medium", "low"]

export const PRIORITY_LABELS: Record<Priority, string> = {
  high: "높음",
  medium: "보통",
  low: "낮음",
}

export type Category = "work" | "personal" | "shopping"

export const CATEGORIES: Category[] = ["work", "personal", "shopping"]

export const CATEGORY_LABELS: Record<Category, string> = {
  work: "업무",
  personal: "개인",
  shopping: "쇼핑",
}

export interface Todo {
  id: string
  text: string
  completed: boolean
  priority: Priority
  dueDate: string | null
  category: Category | null
  createdAt: number
  completedAt: number | null
}

export function createTodo(
  text: string,
  priority: Priority = "medium",
  dueDate: string | null = null,
  category: Category | null = null
): Todo {
  return {
    id: crypto.randomUUID(),
    text,
    completed: false,
    priority,
    dueDate,
    category,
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

export type SortOption = "created" | "name" | "due"

export const SORT_OPTIONS: SortOption[] = ["created", "name", "due"]

export const SORT_LABELS: Record<SortOption, string> = {
  created: "생성일순",
  name: "이름순",
  due: "마감일순",
}

export function selectBySort(todos: Todo[], sort: SortOption): Todo[] {
  switch (sort) {
    case "name":
      return [...todos].sort((a, b) => a.text.localeCompare(b.text, "ko"))
    case "due": {
      // 마감일이 있는 항목을 가까운 순으로 앞에, 없는 항목은 뒤에 그대로 이어붙인다.
      const withDue = todos.filter((todo) => todo.dueDate !== null)
      const withoutDue = todos.filter((todo) => todo.dueDate === null)
      withDue.sort((a, b) => (a.dueDate as string).localeCompare(b.dueDate as string))
      return [...withDue, ...withoutDue]
    }
    case "created":
    default:
      return [...todos].sort((a, b) => b.createdAt - a.createdAt)
  }
}

export function selectBySearch(todos: Todo[], query: string): Todo[] {
  const trimmed = query.trim()
  if (!trimmed) return todos
  const lower = trimmed.toLowerCase()
  return todos.filter((todo) => todo.text.toLowerCase().includes(lower))
}

export type CategoryFilter = "all" | Category

export const CATEGORY_FILTERS: CategoryFilter[] = ["all", ...CATEGORIES]

export const CATEGORY_FILTER_LABELS: Record<CategoryFilter, string> = {
  all: "전체",
  ...CATEGORY_LABELS,
}

export function selectByCategory(
  todos: Todo[],
  categoryFilter: CategoryFilter
): Todo[] {
  if (categoryFilter === "all") return todos
  return todos.filter((todo) => todo.category === categoryFilter)
}
