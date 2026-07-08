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
    dueDate: null,
    category: null,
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

describe("TodoItem 높음 우선순위 강조", () => {
  it("priority가 high면 할 일 텍스트가 bold 처리된다", () => {
    render(
      <TodoItem
        todo={makeTodo({ priority: "high", text: "중요한 일" })}
        onToggle={vi.fn()}
        onEdit={vi.fn()}
        onRemove={vi.fn()}
      />
    )

    expect(screen.getByText("중요한 일")).toHaveClass("font-bold")
  })

  it.each(["medium", "low"] as const)(
    "priority가 %s면 할 일 텍스트는 bold 처리되지 않는다",
    (priority) => {
      render(
        <TodoItem
          todo={makeTodo({ priority, text: "일반 일정" })}
          onToggle={vi.fn()}
          onEdit={vi.fn()}
          onRemove={vi.fn()}
        />
      )

      expect(screen.getByText("일반 일정")).not.toHaveClass("font-bold")
    }
  )
})

describe("TodoItem 마감일 표시", () => {
  it("dueDate가 있으면 목록에 마감일이 표시된다", () => {
    render(
      <TodoItem
        todo={makeTodo({ dueDate: "2026-08-01" })}
        onToggle={vi.fn()}
        onEdit={vi.fn()}
        onRemove={vi.fn()}
      />
    )

    expect(screen.getByText("2026-08-01")).toBeInTheDocument()
  })

  it("dueDate가 없으면 마감일이 표시되지 않는다", () => {
    render(
      <TodoItem
        todo={makeTodo({ dueDate: null })}
        onToggle={vi.fn()}
        onEdit={vi.fn()}
        onRemove={vi.fn()}
      />
    )

    expect(screen.queryByText(/\d{4}-\d{2}-\d{2}/)).not.toBeInTheDocument()
  })
})

describe("TodoItem 카테고리 표시", () => {
  it("category가 있으면 목록에 카테고리 배지가 표시된다", () => {
    render(
      <TodoItem
        todo={makeTodo({ category: "work" })}
        onToggle={vi.fn()}
        onEdit={vi.fn()}
        onRemove={vi.fn()}
      />
    )

    expect(screen.getByText("업무")).toBeInTheDocument()
  })

  it("category가 없으면 카테고리 배지가 표시되지 않는다", () => {
    render(
      <TodoItem
        todo={makeTodo({ category: null })}
        onToggle={vi.fn()}
        onEdit={vi.fn()}
        onRemove={vi.fn()}
      />
    )

    expect(screen.queryByText("업무")).not.toBeInTheDocument()
    expect(screen.queryByText("개인")).not.toBeInTheDocument()
    expect(screen.queryByText("쇼핑")).not.toBeInTheDocument()
  })
})
