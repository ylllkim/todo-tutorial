import { render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, expect, it, vi } from "vitest"

// use-todos.ts는 모듈 스코프의 싱글턴 스토어를 갖는다. 테스트 간 상태 누수를 막기 위해
// 매 테스트마다 모듈 캐시를 리셋하고 TodoApp을 새로 import해서 렌더링한다.
async function renderApp() {
  const { TodoApp } = await import("@/components/todo/todo-app")
  return render(<TodoApp />)
}

describe("TodoApp", () => {
  beforeEach(() => {
    localStorage.clear()
    vi.resetModules()
  })

  it("1. 입력 필드에 '장보기'를 입력하고 Enter를 누르면 목록에 추가된다", async () => {
    const user = userEvent.setup()
    await renderApp()

    await user.type(screen.getByLabelText("새 할 일"), "장보기{Enter}")

    expect(screen.getByText("장보기")).toBeInTheDocument()
    expect(screen.queryByText("할 일이 없습니다.")).not.toBeInTheDocument()
  })

  it("2. 빈 입력 상태에서 Enter를 누르면 목록에 추가되지 않는다", async () => {
    const user = userEvent.setup()
    await renderApp()

    await user.click(screen.getByLabelText("새 할 일"))
    await user.keyboard("{Enter}")

    expect(screen.getByText("할 일이 없습니다.")).toBeInTheDocument()
  })

  it("3. 체크박스를 클릭하면 완료 표시되고 완료 섹션으로 이동한다", async () => {
    const user = userEvent.setup()
    await renderApp()

    await user.type(screen.getByLabelText("새 할 일"), "운동하기{Enter}")
    await user.click(screen.getByRole("checkbox", { name: "완료로 표시" }))

    // active 목록에서는 사라진다
    expect(screen.getByText("할 일이 없습니다.")).toBeInTheDocument()

    // 완료 섹션 트리거에 개수가 반영된다
    const trigger = screen.getByRole("button", { name: "완료 (1)" })
    expect(trigger).toBeInTheDocument()

    // 펼쳐서 strike 처리(line-through)와 텍스트를 확인한다
    await user.click(trigger)
    const completedText = await screen.findByText("운동하기")
    expect(completedText).toHaveClass("line-through")
  })

  it("4. 삭제 버튼을 클릭하고 확인하면 해당 항목이 제거된다", async () => {
    const user = userEvent.setup()
    await renderApp()

    await user.type(screen.getByLabelText("새 할 일"), "설거지{Enter}")

    await user.click(screen.getByRole("button", { name: "삭제" }))
    const dialog = await screen.findByRole("alertdialog")
    await user.click(within(dialog).getByRole("button", { name: "삭제" }))

    await waitFor(() =>
      expect(screen.queryByText("설거지")).not.toBeInTheDocument()
    )
    expect(screen.getByText("할 일이 없습니다.")).toBeInTheDocument()
  })

  it("5. 완료 섹션을 클릭하면 collapse/expand가 토글된다", async () => {
    const user = userEvent.setup()
    await renderApp()

    await user.type(screen.getByLabelText("새 할 일"), "책 읽기{Enter}")
    await user.click(screen.getByRole("checkbox", { name: "완료로 표시" }))

    // 기본 상태: 접힘 (완료 항목 텍스트는 DOM에 없음)
    expect(screen.queryByText("책 읽기")).not.toBeInTheDocument()

    const trigger = screen.getByRole("button", { name: "완료 (1)" })

    // expand
    await user.click(trigger)
    expect(await screen.findByText("책 읽기")).toBeInTheDocument()

    // collapse
    await user.click(trigger)
    await waitFor(() =>
      expect(screen.queryByText("책 읽기")).not.toBeInTheDocument()
    )
  })

  it("6. 새로고침(재마운트) 후에도 기존 목록이 유지된다", async () => {
    const user = userEvent.setup()
    const first = await renderApp()

    await user.type(screen.getByLabelText("새 할 일"), "우유 사기{Enter}")
    expect(screen.getByText("우유 사기")).toBeInTheDocument()

    // 새로고침 시뮬레이션: 기존 트리를 언마운트하고 모듈 상태를 리셋한 뒤
    // 다시 마운트한다. 남아있는 건 localStorage 뿐이므로, 데이터가 그대로
    // 보인다면 실제로 localStorage에서 다시 읽어온 것이라고 볼 수 있다.
    first.unmount()
    vi.resetModules()

    await renderApp()

    expect(await screen.findByText("우유 사기")).toBeInTheDocument()
  })
})
