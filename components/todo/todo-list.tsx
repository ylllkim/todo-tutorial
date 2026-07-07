import type { Todo } from "@/lib/todo"
import { TodoItem } from "@/components/todo/todo-item"

interface TodoListProps {
  todos: Todo[]
  onToggle: (id: string) => void
  onEdit: (id: string, text: string) => void
  onRemove: (id: string) => void
}

export function TodoList({ todos, onToggle, onEdit, onRemove }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <p className="py-4 text-center text-sm text-muted-foreground">
        할 일이 없습니다.
      </p>
    )
  }

  return (
    <ul className="flex flex-col">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onEdit={onEdit}
          onRemove={onRemove}
        />
      ))}
    </ul>
  )
}
