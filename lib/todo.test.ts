import { describe, expect, it } from "vitest"

import { selectBySort, type Todo } from "@/lib/todo"

function makeTodo(overrides: Partial<Todo> = {}): Todo {
  return {
    id: crypto.randomUUID(),
    text: "샘플",
    completed: false,
    priority: "medium",
    dueDate: null,
    createdAt: Date.now(),
    completedAt: null,
    ...overrides,
  }
}

describe("selectBySort", () => {
  it("'이름순'을 선택하면 가나다순으로 정렬된다", () => {
    const todos = [
      makeTodo({ text: "다람쥐" }),
      makeTodo({ text: "가방" }),
      makeTodo({ text: "마늘" }),
      makeTodo({ text: "나비" }),
      makeTodo({ text: "라면" }),
    ]

    const sorted = selectBySort(todos, "name")

    expect(sorted.map((t) => t.text)).toEqual([
      "가방",
      "나비",
      "다람쥐",
      "라면",
      "마늘",
    ])
  })

  it("'생성일순'을 선택하면 최신 항목이 먼저 표시된다", () => {
    const todos = [
      makeTodo({ text: "첫번째", createdAt: 1000 }),
      makeTodo({ text: "두번째", createdAt: 5000 }),
      makeTodo({ text: "세번째", createdAt: 3000 }),
      makeTodo({ text: "네번째", createdAt: 4000 }),
      makeTodo({ text: "다섯번째", createdAt: 2000 }),
    ]

    const sorted = selectBySort(todos, "created")

    expect(sorted.map((t) => t.text)).toEqual([
      "두번째",
      "네번째",
      "세번째",
      "다섯번째",
      "첫번째",
    ])
  })
})
