"use client"

import { useId, useState, type FormEvent } from "react"

import { Input } from "@/components/ui/input"

interface AddTodoFormProps {
  onAdd: (text: string) => void
}

export function AddTodoForm({ onAdd }: AddTodoFormProps) {
  const [value, setValue] = useState("")
  const inputId = useId()

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!value.trim()) return
    onAdd(value)
    setValue("")
  }

  return (
    <form onSubmit={handleSubmit}>
      <Input
        id={inputId}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="할 일을 입력하고 Enter를 누르세요"
        aria-label="새 할 일"
      />
    </form>
  )
}
