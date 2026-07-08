"use client"

import { useMemo, useState } from "react"

import { useTodos } from "@/hooks/use-todos"
import {
  selectByCategory,
  selectByFilter,
  selectBySearch,
  selectBySort,
  type CategoryFilter,
  type Filter,
  type SortOption,
} from "@/lib/todo"
import { AddTodoForm } from "@/components/todo/add-todo-form"
import { TodoCategoryFilter } from "@/components/todo/todo-category-filter"
import { TodoFilter } from "@/components/todo/todo-filter"
import { TodoSearch } from "@/components/todo/todo-search"
import { TodoSort } from "@/components/todo/todo-sort"
import { TodoList } from "@/components/todo/todo-list"

export function TodoApp() {
  const { todos, add, toggle, edit, remove } = useTodos()
  const [filter, setFilter] = useState<Filter>("all")
  const [sort, setSort] = useState<SortOption>("created")
  const [query, setQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all")

  const visible = useMemo(() => {
    let result = selectByFilter(todos, filter)
    result = selectBySearch(result, query)
    result = selectByCategory(result, categoryFilter)
    return selectBySort(result, sort)
  }, [todos, filter, query, categoryFilter, sort])

  return (
    <div className="flex w-full flex-col gap-4">
      <AddTodoForm onAdd={add} />
      <TodoSearch value={query} onChange={setQuery} />
      <div className="flex items-center justify-between gap-2">
        <TodoFilter value={filter} onChange={setFilter} />
        <TodoSort value={sort} onChange={setSort} />
      </div>
      <TodoCategoryFilter value={categoryFilter} onChange={setCategoryFilter} />
      <TodoList todos={visible} onToggle={toggle} onEdit={edit} onRemove={remove} />
    </div>
  )
}
