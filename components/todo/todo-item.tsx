"use client"

import { useRef, useState, type KeyboardEvent } from "react"
import { TrashIcon } from "@phosphor-icons/react"

import { cn } from "@/lib/utils"
import { CATEGORY_LABELS, PRIORITY_LABELS, type Priority, type Todo } from "@/lib/todo"
import { Badge, type badgeVariants } from "@/components/ui/badge"
import { TodoButton } from "@/components/todo/todo-button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import type { VariantProps } from "class-variance-authority"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

const PRIORITY_BADGE_VARIANT: Record<
  Priority,
  VariantProps<typeof badgeVariants>["variant"]
> = {
  high: "destructive",
  medium: "default",
  low: "secondary",
}

interface TodoItemProps {
  todo: Todo
  onToggle: (id: string) => void
  onEdit: (id: string, text: string) => void
  onRemove: (id: string) => void
}

export function TodoItem({ todo, onToggle, onEdit, onRemove }: TodoItemProps) {
  const [editing, setEditing] = useState(false)
  const [value, setValue] = useState(todo.text)
  const cancelledRef = useRef(false)

  function startEditing() {
    setValue(todo.text)
    cancelledRef.current = false
    setEditing(true)
  }

  function commit() {
    if (cancelledRef.current) {
      cancelledRef.current = false
      setEditing(false)
      return
    }
    const trimmed = value.trim()
    // 빈 값으로 저장 시도하면 원래 텍스트로 복원한다.
    onEdit(todo.id, trimmed || todo.text)
    setEditing(false)
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      // commit은 blur 핸들러에서만 수행해 Enter+blur 이중 저장을 방지한다.
      e.currentTarget.blur()
    } else if (e.key === "Escape") {
      cancelledRef.current = true
      e.currentTarget.blur()
    }
  }

  return (
    <li className="flex items-center gap-2 border-b border-border py-2 last:border-b-0">
      <Checkbox
        checked={todo.completed}
        onCheckedChange={() => onToggle(todo.id)}
        aria-label={todo.completed ? "완료 취소" : "완료로 표시"}
      />

      <Badge variant={PRIORITY_BADGE_VARIANT[todo.priority]} className="shrink-0">
        {PRIORITY_LABELS[todo.priority]}
      </Badge>

      {todo.dueDate && (
        <span className="shrink-0 text-xs text-muted-foreground">{todo.dueDate}</span>
      )}

      {todo.category && (
        <Badge variant="outline" className="shrink-0">
          {CATEGORY_LABELS[todo.category]}
        </Badge>
      )}

      {editing ? (
        <Input
          autoFocus
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={commit}
          onFocus={(e) => e.currentTarget.select()}
          className="h-8 flex-1"
          aria-label="할 일 편집"
        />
      ) : (
        <span
          onDoubleClick={startEditing}
          className={cn(
            "flex-1 cursor-text truncate text-sm",
            todo.priority === "high" && "font-bold",
            todo.completed && "text-muted-foreground line-through"
          )}
        >
          {todo.text}
        </span>
      )}

      <AlertDialog>
        <AlertDialogTrigger asChild>
          <TodoButton variant="ghost" size="icon-sm" aria-label="삭제">
            <TrashIcon />
          </TodoButton>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>할 일 삭제</AlertDialogTitle>
            <AlertDialogDescription>
              &quot;{todo.text}&quot; 항목을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>취소</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={() => onRemove(todo.id)}>
              삭제
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </li>
  )
}
