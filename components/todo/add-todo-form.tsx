"use client"

import { useId, useState, type FormEvent } from "react"

import {
  CATEGORIES,
  CATEGORY_LABELS,
  PRIORITIES,
  PRIORITY_LABELS,
  type Category,
  type Priority,
} from "@/lib/todo"
import { TodoButton } from "@/components/todo/todo-button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const NO_CATEGORY = "none"

interface AddTodoFormProps {
  onAdd: (
    text: string,
    priority: Priority,
    dueDate: string | null,
    category: Category | null
  ) => void
}

export function AddTodoForm({ onAdd }: AddTodoFormProps) {
  const [value, setValue] = useState("")
  const [priority, setPriority] = useState<Priority>("medium")
  const [dueDate, setDueDate] = useState("")
  const [category, setCategory] = useState<Category | typeof NO_CATEGORY>(NO_CATEGORY)
  const inputId = useId()

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!value.trim()) return
    onAdd(value, priority, dueDate || null, category === NO_CATEGORY ? null : category)
    setValue("")
    setDueDate("")
    setCategory(NO_CATEGORY)
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-3">
      <Input
        id={inputId}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="할 일을 입력하고 Enter를 누르세요"
        aria-label="새 할 일"
        className="flex-1"
      />
      <Input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        aria-label="마감일"
        className="w-auto shrink-0"
      />
      <Select
        value={priority}
        onValueChange={(next) => setPriority(next as Priority)}
      >
        <SelectTrigger aria-label="우선순위 선택" size="sm">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {PRIORITIES.map((option) => (
            <SelectItem key={option} value={option}>
              {PRIORITY_LABELS[option]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select
        value={category}
        onValueChange={(next) => setCategory(next as Category | typeof NO_CATEGORY)}
      >
        <SelectTrigger aria-label="카테고리 선택" size="sm">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={NO_CATEGORY}>없음</SelectItem>
          {CATEGORIES.map((option) => (
            <SelectItem key={option} value={option}>
              {CATEGORY_LABELS[option]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <TodoButton type="submit" size="sm">
        입력
      </TodoButton>
    </form>
  )
}
