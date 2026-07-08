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

  it("3. 체크박스를 클릭하면 완료 표시(strikethrough)되고 (기본 필터=전체) 목록에 남아있다", async () => {
    const user = userEvent.setup()
    await renderApp()

    await user.type(screen.getByLabelText("새 할 일"), "운동하기{Enter}")
    await user.click(screen.getByRole("checkbox", { name: "완료로 표시" }))

    const completedText = await screen.findByText("운동하기")
    expect(completedText).toHaveClass("line-through")
    expect(
      screen.getByRole("checkbox", { name: "완료 취소" })
    ).toBeInTheDocument()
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

  it("7. 우선순위를 '높음'으로 선택해서 추가하면 목록에 해당 배지가 표시된다", async () => {
    const user = userEvent.setup()
    await renderApp()

    await user.click(screen.getByRole("combobox", { name: "우선순위 선택" }))
    await user.click(await screen.findByRole("option", { name: "높음" }))
    await user.type(screen.getByLabelText("새 할 일"), "긴급 회의{Enter}")

    // 우선순위 선택 트리거에도 같은 라벨이 표시되므로, 방금 추가된 항목의
    // <li>로 범위를 좁혀서 배지 텍스트를 확인한다.
    const listItem = screen.getByText("긴급 회의").closest("li")
    expect(listItem).not.toBeNull()
    expect(within(listItem as HTMLElement).getByText("높음")).toBeInTheDocument()
  })

  it("8. 우선순위를 따로 선택하지 않고 추가하면 기본값 '보통' 배지가 표시된다", async () => {
    const user = userEvent.setup()
    await renderApp()

    await user.type(screen.getByLabelText("새 할 일"), "문서 정리{Enter}")

    const listItem = screen.getByText("문서 정리").closest("li")
    expect(listItem).not.toBeNull()
    expect(within(listItem as HTMLElement).getByText("보통")).toBeInTheDocument()
  })

  it("9. 우선순위 필드가 없는 이전 형식의 저장 데이터는 '보통'으로 보정되어 표시된다", async () => {
    const { STORAGE_KEY } = await import("@/hooks/use-todos")
    const legacyTodo = {
      id: "legacy-1",
      text: "레거시 항목",
      completed: false,
      createdAt: Date.now(),
      completedAt: null,
      // priority 필드 없음 (우선순위 기능 도입 이전에 저장된 데이터를 흉내낸다)
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify([legacyTodo]))

    await renderApp()

    const itemText = await screen.findByText("레거시 항목")
    const listItem = itemText.closest("li")
    expect(listItem).not.toBeNull()
    expect(within(listItem as HTMLElement).getByText("보통")).toBeInTheDocument()
  })

  it("10. '전체' 필터를 선택하면 완료/미완료 상관없이 모든 항목이 표시된다", async () => {
    const user = userEvent.setup()
    await renderApp()

    const texts = ["할일1", "할일2", "할일3", "완료1", "완료2"]
    for (const text of texts) {
      await user.type(screen.getByLabelText("새 할 일"), `${text}{Enter}`)
    }
    for (const text of ["완료1", "완료2"]) {
      const item = screen.getByText(text).closest("li") as HTMLElement
      await user.click(within(item).getByRole("checkbox", { name: "완료로 표시" }))
    }

    const filterGroup = screen.getByRole("group", { name: "필터" })
    await user.click(within(filterGroup).getByRole("button", { name: "전체" }))

    expect(screen.getAllByRole("listitem")).toHaveLength(5)
  })

  it("11. '진행중' 필터를 선택하면 미완료 항목만 표시된다", async () => {
    const user = userEvent.setup()
    await renderApp()

    const texts = ["할일1", "할일2", "할일3", "완료1", "완료2"]
    for (const text of texts) {
      await user.type(screen.getByLabelText("새 할 일"), `${text}{Enter}`)
    }
    for (const text of ["완료1", "완료2"]) {
      const item = screen.getByText(text).closest("li") as HTMLElement
      await user.click(within(item).getByRole("checkbox", { name: "완료로 표시" }))
    }

    await user.click(screen.getByRole("button", { name: "진행중" }))

    const items = screen.getAllByRole("listitem")
    expect(items).toHaveLength(3)
    for (const item of items) {
      expect(
        within(item).getByRole("checkbox", { name: "완료로 표시" })
      ).toBeInTheDocument()
    }
  })

  it("12. '완료' 필터를 선택하면 완료 항목만 표시된다", async () => {
    const user = userEvent.setup()
    await renderApp()

    const texts = ["할일1", "할일2", "할일3", "완료1", "완료2"]
    for (const text of texts) {
      await user.type(screen.getByLabelText("새 할 일"), `${text}{Enter}`)
    }
    for (const text of ["완료1", "완료2"]) {
      const item = screen.getByText(text).closest("li") as HTMLElement
      await user.click(within(item).getByRole("checkbox", { name: "완료로 표시" }))
    }

    await user.click(screen.getByRole("button", { name: "완료" }))

    const items = screen.getAllByRole("listitem")
    expect(items).toHaveLength(2)
    for (const item of items) {
      expect(
        within(item).getByRole("checkbox", { name: "완료 취소" })
      ).toBeInTheDocument()
    }
  })

  it("13. Todo가 0개일 때 '진행중' 필터를 선택하면 안내 메시지가 표시된다", async () => {
    const user = userEvent.setup()
    await renderApp()

    await user.click(screen.getByRole("button", { name: "진행중" }))

    expect(screen.getByText("할 일이 없습니다.")).toBeInTheDocument()
  })

  it("14. '완료' 필터 선택 중 항목을 미완료로 변경하면 목록에서 사라진다", async () => {
    const user = userEvent.setup()
    await renderApp()

    await user.type(screen.getByLabelText("새 할 일"), "빨래 개기{Enter}")
    await user.click(screen.getByRole("checkbox", { name: "완료로 표시" }))
    await user.click(screen.getByRole("button", { name: "완료" }))

    expect(screen.getByText("빨래 개기")).toBeInTheDocument()

    await user.click(screen.getByRole("checkbox", { name: "완료 취소" }))

    await waitFor(() =>
      expect(screen.queryByText("빨래 개기")).not.toBeInTheDocument()
    )
    expect(screen.getByText("할 일이 없습니다.")).toBeInTheDocument()
  })

  it("15. 현재 선택된 필터 버튼에 active 스타일(aria-pressed)이 적용된다", async () => {
    const user = userEvent.setup()
    await renderApp()

    const filterGroup = screen.getByRole("group", { name: "필터" })

    // 기본값: '전체'가 활성 상태
    expect(within(filterGroup).getByRole("button", { name: "전체" })).toHaveAttribute(
      "aria-pressed",
      "true"
    )
    expect(within(filterGroup).getByRole("button", { name: "진행중" })).toHaveAttribute(
      "aria-pressed",
      "false"
    )
    expect(within(filterGroup).getByRole("button", { name: "완료" })).toHaveAttribute(
      "aria-pressed",
      "false"
    )

    await user.click(within(filterGroup).getByRole("button", { name: "완료" }))

    expect(within(filterGroup).getByRole("button", { name: "완료" })).toHaveAttribute(
      "aria-pressed",
      "true"
    )
    expect(within(filterGroup).getByRole("button", { name: "전체" })).toHaveAttribute(
      "aria-pressed",
      "false"
    )
  })

  it("16. 정렬을 '이름순'으로 선택하면 할 일이 가나다순으로 표시된다", async () => {
    const user = userEvent.setup()
    await renderApp()

    const texts = ["다람쥐", "가방", "마늘", "나비", "라면"]
    for (const text of texts) {
      await user.type(screen.getByLabelText("새 할 일"), `${text}{Enter}`)
    }

    await user.click(screen.getByRole("combobox", { name: "정렬 선택" }))
    await user.click(await screen.findByRole("option", { name: "이름순" }))

    const order = screen.getAllByRole("listitem").map((item) => item.textContent)
    expect(order[0]).toContain("가방")
    expect(order[1]).toContain("나비")
    expect(order[2]).toContain("다람쥐")
    expect(order[3]).toContain("라면")
    expect(order[4]).toContain("마늘")
  })

  it("17. 정렬을 '생성일순'으로 선택하면 최신 항목이 먼저 표시된다", async () => {
    const user = userEvent.setup()
    await renderApp()

    const texts = ["할일1", "할일2", "할일3", "할일4", "할일5"]
    for (const text of texts) {
      await user.type(screen.getByLabelText("새 할 일"), `${text}{Enter}`)
    }

    await user.click(screen.getByRole("combobox", { name: "정렬 선택" }))
    await user.click(await screen.findByRole("option", { name: "생성일순" }))

    const order = screen.getAllByRole("listitem").map((item) => item.textContent)
    expect(order[0]).toContain("할일5")
    expect(order[4]).toContain("할일1")
  })

  it("18. '회의'를 검색하면 '회의'가 포함된 항목만 표시된다", async () => {
    const user = userEvent.setup()
    await renderApp()

    const texts = ["오후 회의", "장보기", "팀 회의 준비", "운동하기"]
    for (const text of texts) {
      await user.type(screen.getByLabelText("새 할 일"), `${text}{Enter}`)
    }

    await user.type(screen.getByLabelText("검색"), "회의")

    const items = screen.getAllByRole("listitem")
    expect(items).toHaveLength(2)
    expect(screen.getByText("오후 회의")).toBeInTheDocument()
    expect(screen.getByText("팀 회의 준비")).toBeInTheDocument()
    expect(screen.queryByText("장보기")).not.toBeInTheDocument()
  })

  it("19. 검색어를 지우면 전체 목록이 복원된다", async () => {
    const user = userEvent.setup()
    await renderApp()

    const texts = ["오후 회의", "장보기"]
    for (const text of texts) {
      await user.type(screen.getByLabelText("새 할 일"), `${text}{Enter}`)
    }

    const searchInput = screen.getByLabelText("검색")
    await user.type(searchInput, "회의")
    expect(screen.getAllByRole("listitem")).toHaveLength(1)

    await user.clear(searchInput)

    expect(screen.getAllByRole("listitem")).toHaveLength(2)
  })

  it("20. 카테고리를 '업무'로 선택해서 추가하면 목록에 해당 태그가 표시된다", async () => {
    const user = userEvent.setup()
    await renderApp()

    await user.click(screen.getByRole("combobox", { name: "카테고리 선택" }))
    await user.click(await screen.findByRole("option", { name: "업무" }))
    await user.type(screen.getByLabelText("새 할 일"), "분기 보고서{Enter}")

    const listItem = screen.getByText("분기 보고서").closest("li")
    expect(listItem).not.toBeNull()
    expect(within(listItem as HTMLElement).getByText("업무")).toBeInTheDocument()
  })

  it("21. '업무' 카테고리 필터를 선택하면 업무 태그 항목만 표시된다", async () => {
    const user = userEvent.setup()
    await renderApp()

    await user.click(screen.getByRole("combobox", { name: "카테고리 선택" }))
    await user.click(await screen.findByRole("option", { name: "업무" }))
    await user.type(screen.getByLabelText("새 할 일"), "보고서 작성{Enter}")

    await user.type(screen.getByLabelText("새 할 일"), "장보기{Enter}")

    const categoryGroup = screen.getByRole("group", { name: "카테고리 필터" })
    await user.click(within(categoryGroup).getByRole("button", { name: "업무" }))

    const items = screen.getAllByRole("listitem")
    expect(items).toHaveLength(1)
    expect(screen.getByText("보고서 작성")).toBeInTheDocument()
    expect(screen.queryByText("장보기")).not.toBeInTheDocument()
  })

  it("22. 카테고리 필터에서 '전체'를 선택하면 필터가 해제되고 전체 목록이 표시된다", async () => {
    const user = userEvent.setup()
    await renderApp()

    await user.click(screen.getByRole("combobox", { name: "카테고리 선택" }))
    await user.click(await screen.findByRole("option", { name: "업무" }))
    await user.type(screen.getByLabelText("새 할 일"), "보고서 작성{Enter}")

    await user.type(screen.getByLabelText("새 할 일"), "장보기{Enter}")

    const categoryGroup = screen.getByRole("group", { name: "카테고리 필터" })
    await user.click(within(categoryGroup).getByRole("button", { name: "업무" }))
    expect(screen.getAllByRole("listitem")).toHaveLength(1)

    await user.click(within(categoryGroup).getByRole("button", { name: "전체" }))
    expect(screen.getAllByRole("listitem")).toHaveLength(2)
  })
})
