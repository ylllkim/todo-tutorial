import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { AddTodoForm } from "@/components/todo/add-todo-form"

describe("AddTodoForm", () => {
  it("Enter를 누르면 입력한 텍스트와 기본 우선순위(보통)로 onAdd를 호출하고 입력창을 비운다", async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<AddTodoForm onAdd={onAdd} />)

    const input = screen.getByLabelText("새 할 일")
    await user.type(input, "빨래 널기{Enter}")

    expect(onAdd).toHaveBeenCalledWith("빨래 널기", "medium", null, null)
    expect(input).toHaveValue("")
  })

  it("공백만 입력하고 Enter를 누르면 onAdd를 호출하지 않는다", async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<AddTodoForm onAdd={onAdd} />)

    const input = screen.getByLabelText("새 할 일")
    await user.type(input, "   {Enter}")

    expect(onAdd).not.toHaveBeenCalled()
  })

  it("우선순위를 '높음'으로 선택하고 추가하면 선택한 우선순위로 onAdd를 호출한다", async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<AddTodoForm onAdd={onAdd} />)

    await user.click(screen.getByRole("combobox", { name: "우선순위 선택" }))
    await user.click(await screen.findByRole("option", { name: "높음" }))

    await user.type(screen.getByLabelText("새 할 일"), "중요한 일{Enter}")

    expect(onAdd).toHaveBeenCalledWith("중요한 일", "high", null, null)
  })

  it("마감일을 입력하고 추가하면 onAdd에 마감일이 함께 전달된다", async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<AddTodoForm onAdd={onAdd} />)

    await user.type(screen.getByLabelText("마감일"), "2026-08-01")
    await user.type(screen.getByLabelText("새 할 일"), "보고서 제출{Enter}")

    expect(onAdd).toHaveBeenCalledWith("보고서 제출", "medium", "2026-08-01", null)
  })

  it("마감일을 입력하지 않고 추가하면 onAdd에 마감일로 null이 전달된다", async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<AddTodoForm onAdd={onAdd} />)

    await user.type(screen.getByLabelText("새 할 일"), "마감일 없는 일{Enter}")

    expect(onAdd).toHaveBeenCalledWith("마감일 없는 일", "medium", null, null)
  })

  it("카테고리를 '업무'로 선택하고 추가하면 onAdd에 카테고리가 함께 전달된다", async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<AddTodoForm onAdd={onAdd} />)

    await user.click(screen.getByRole("combobox", { name: "카테고리 선택" }))
    await user.click(await screen.findByRole("option", { name: "업무" }))
    await user.type(screen.getByLabelText("새 할 일"), "보고서 작성{Enter}")

    expect(onAdd).toHaveBeenCalledWith("보고서 작성", "medium", null, "work")
  })

  it("카테고리를 선택하지 않고 추가하면 onAdd에 카테고리로 null이 전달된다", async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<AddTodoForm onAdd={onAdd} />)

    await user.type(screen.getByLabelText("새 할 일"), "카테고리 없는 일{Enter}")

    expect(onAdd).toHaveBeenCalledWith("카테고리 없는 일", "medium", null, null)
  })

  it("텍스트를 입력하고 '입력' 버튼을 클릭하면 onAdd를 호출하고 입력창을 비운다", async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<AddTodoForm onAdd={onAdd} />)

    const input = screen.getByLabelText("새 할 일")
    await user.type(input, "빨래 널기")
    await user.click(screen.getByRole("button", { name: "입력" }))

    expect(onAdd).toHaveBeenCalledWith("빨래 널기", "medium", null, null)
    expect(input).toHaveValue("")
  })

  it("빈 입력 상태에서 '입력' 버튼을 클릭해도 onAdd를 호출하지 않는다", async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<AddTodoForm onAdd={onAdd} />)

    await user.click(screen.getByRole("button", { name: "입력" }))

    expect(onAdd).not.toHaveBeenCalled()
  })
})
