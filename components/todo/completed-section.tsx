"use client"

import { CaretDownIcon } from "@phosphor-icons/react"

import type { Todo } from "@/lib/todo"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { TodoItem } from "@/components/todo/todo-item"

interface CompletedSectionProps {
  todos: Todo[]
  onToggle: (id: string) => void
  onEdit: (id: string, text: string) => void
  onRemove: (id: string) => void
}

export function CompletedSection({
  todos,
  onToggle,
  onEdit,
  onRemove,
}: CompletedSectionProps) {
  if (todos.length === 0) return null

  return (
    <Collapsible defaultOpen={false} className="border-t border-border pt-2">
      <CollapsibleTrigger className="group flex w-full items-center justify-between py-1 text-sm text-muted-foreground">
        <span>완료 ({todos.length})</span>
        <CaretDownIcon className="transition-transform group-data-[state=open]:rotate-180" />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <ul className="flex flex-col pt-2">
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
      </CollapsibleContent>
    </Collapsible>
  )
}
