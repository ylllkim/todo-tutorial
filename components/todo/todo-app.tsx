"use client"

import { useMemo, useState } from "react"

import { useTodos } from "@/hooks/use-todos"
import { selectByFilter, type Filter } from "@/lib/todo"
import { AddTodoForm } from "@/components/todo/add-todo-form"
import { TodoFilter } from "@/components/todo/todo-filter"
import { TodoList } from "@/components/todo/todo-list"

export function TodoApp() {
  const { todos, add, toggle, edit, remove } = useTodos()
  const [filter, setFilter] = useState<Filter>("all")

  const visible = useMemo(() => selectByFilter(todos, filter), [todos, filter])

  return (
    <div className="flex w-full flex-col gap-4">
      <AddTodoForm onAdd={add} />
      <TodoFilter value={filter} onChange={setFilter} />
      <TodoList todos={visible} onToggle={toggle} onEdit={edit} onRemove={remove} />
    </div>
  )
}
