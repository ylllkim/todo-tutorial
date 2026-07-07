import { cleanup } from "@testing-library/react"
import { afterEach } from "vitest"

import "@testing-library/jest-dom/vitest"

afterEach(() => {
  cleanup()
})

// jsdom은 Radix UI(Select 등)가 사용하는 아래 API들을 구현하지 않는다.
// 실제 동작에는 영향 없는 조작이므로 테스트 환경에서만 no-op으로 대체한다.
Element.prototype.hasPointerCapture ??= () => false
Element.prototype.setPointerCapture ??= () => {}
Element.prototype.releasePointerCapture ??= () => {}
Element.prototype.scrollIntoView ??= () => {}

class ResizeObserverMock implements ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

window.ResizeObserver ??= ResizeObserverMock
