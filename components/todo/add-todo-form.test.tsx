import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { AddTodoForm } from "@/components/todo/add-todo-form"

describe("AddTodoForm", () => {
  it("Enter를 누르면 입력한 텍스트로 onAdd를 호출하고 입력창을 비운다", async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<AddTodoForm onAdd={onAdd} />)

    const input = screen.getByLabelText("새 할 일")
    await user.type(input, "빨래 널기{Enter}")

    expect(onAdd).toHaveBeenCalledWith("빨래 널기")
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
})
