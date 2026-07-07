"use client"

import { useMemo } from "react"

import { useTodos } from "@/hooks/use-todos"
import { selectActive, selectCompleted } from "@/lib/todo"
import { AddTodoForm } from "@/components/todo/add-todo-form"
import { TodoList } from "@/components/todo/todo-list"
import { CompletedSection } from "@/components/todo/completed-section"

export function TodoApp() {
  const { todos, add, toggle, edit, remove } = useTodos()

  const active = useMemo(() => selectActive(todos), [todos])
  const completed = useMemo(() => selectCompleted(todos), [todos])

  return (
    <div className="flex w-full flex-col gap-4">
      <AddTodoForm onAdd={add} />
      <TodoList todos={active} onToggle={toggle} onEdit={edit} onRemove={remove} />
      <CompletedSection
        todos={completed}
        onToggle={toggle}
        onEdit={edit}
        onRemove={remove}
      />
    </div>
  )
}
