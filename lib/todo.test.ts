import { describe, expect, it } from "vitest"

import { selectByCategory, selectBySearch, selectBySort, type Todo } from "@/lib/todo"

function makeTodo(overrides: Partial<Todo> = {}): Todo {
  return {
    id: crypto.randomUUID(),
    text: "샘플",
    completed: false,
    priority: "medium",
    dueDate: null,
    category: null,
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

  it("'마감일순'을 선택하면 마감일이 가까운 항목부터 표시된다", () => {
    const todos = [
      makeTodo({ text: "먼미래", dueDate: "2026-12-31" }),
      makeTodo({ text: "가까운미래", dueDate: "2026-08-01" }),
      makeTodo({ text: "중간", dueDate: "2026-10-15" }),
    ]

    const sorted = selectBySort(todos, "due")

    expect(sorted.map((t) => t.text)).toEqual(["가까운미래", "중간", "먼미래"])
  })

  it("마감일이 없는 항목은 있는 항목 뒤에 표시된다", () => {
    const todos = [
      makeTodo({ text: "없음1", dueDate: null }),
      makeTodo({ text: "있음1", dueDate: "2026-09-01" }),
      makeTodo({ text: "없음2", dueDate: null }),
      makeTodo({ text: "있음2", dueDate: "2026-07-01" }),
      makeTodo({ text: "있음3", dueDate: "2026-08-01" }),
    ]

    const sorted = selectBySort(todos, "due")

    expect(sorted.map((t) => t.text)).toEqual([
      "있음2",
      "있음3",
      "있음1",
      "없음1",
      "없음2",
    ])
  })
})

describe("selectBySearch", () => {
  it("검색어가 포함된 항목만 반환한다", () => {
    const todos = [
      makeTodo({ text: "오후 3시 회의" }),
      makeTodo({ text: "장보기" }),
      makeTodo({ text: "팀 회의 준비" }),
    ]

    const result = selectBySearch(todos, "회의")

    expect(result.map((t) => t.text)).toEqual(["오후 3시 회의", "팀 회의 준비"])
  })

  it("검색어가 비어 있으면(공백 포함) 전체 목록을 반환한다", () => {
    const todos = [makeTodo({ text: "장보기" }), makeTodo({ text: "회의" })]

    expect(selectBySearch(todos, "")).toHaveLength(2)
    expect(selectBySearch(todos, "   ")).toHaveLength(2)
  })
})

describe("selectByCategory", () => {
  it("특정 카테고리를 선택하면 해당 카테고리 항목만 반환한다", () => {
    const todos = [
      makeTodo({ text: "보고서", category: "work" }),
      makeTodo({ text: "장보기", category: "shopping" }),
      makeTodo({ text: "회의 준비", category: "work" }),
      makeTodo({ text: "약속", category: "personal" }),
    ]

    const result = selectByCategory(todos, "work")

    expect(result.map((t) => t.text)).toEqual(["보고서", "회의 준비"])
  })

  it("'전체'를 선택하면 카테고리와 상관없이 전체 목록을 반환한다", () => {
    const todos = [
      makeTodo({ category: "work" }),
      makeTodo({ category: null }),
      makeTodo({ category: "shopping" }),
    ]

    expect(selectByCategory(todos, "all")).toHaveLength(3)
  })
})
