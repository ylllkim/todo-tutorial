"use client"

import { useMemo, useState } from "react"

import { useTodos } from "@/hooks/use-todos"
import { selectByFilter, selectBySort, type Filter, type SortOption } from "@/lib/todo"
import { AddTodoForm } from "@/components/todo/add-todo-form"
import { TodoFilter } from "@/components/todo/todo-filter"
import { TodoSort } from "@/components/todo/todo-sort"
import { TodoList } from "@/components/todo/todo-list"

export function TodoApp() {
  const { todos, add, toggle, edit, remove } = useTodos()
  const [filter, setFilter] = useState<Filter>("all")
  const [sort, setSort] = useState<SortOption>("created")

  const visible = useMemo(() => {
    const filtered = selectByFilter(todos, filter)
    return selectBySort(filtered, sort)
  }, [todos, filter, sort])

  return (
    <div className="flex w-full flex-col gap-4">
      <AddTodoForm onAdd={add} />
      <div className="flex items-center justify-between gap-2">
        <TodoFilter value={filter} onChange={setFilter} />
        <TodoSort value={sort} onChange={setSort} />
      </div>
      <TodoList todos={visible} onToggle={toggle} onEdit={edit} onRemove={remove} />
    </div>
  )
}
