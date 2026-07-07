import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TodoItem } from "@/components/todo/todo-item"
import type { Todo } from "@/lib/todo"

function makeTodo(overrides: Partial<Todo> = {}): Todo {
  return {
    id: "1",
    text: "샘플 할 일",
    completed: false,
    priority: "medium",
    createdAt: Date.now(),
    completedAt: null,
    ...overrides,
  }
}

describe("TodoItem 우선순위 표시", () => {
  it.each([
    ["high", "높음"],
    ["medium", "보통"],
    ["low", "낮음"],
  ] as const)("priority가 %s이면 '%s' 배지가 표시된다", (priority, label) => {
    render(
      <TodoItem
        todo={makeTodo({ priority })}
        onToggle={vi.fn()}
        onEdit={vi.fn()}
        onRemove={vi.fn()}
      />
    )

    expect(screen.getByText(label)).toBeInTheDocument()
  })
})
