"use client"

import { useCallback, useSyncExternalStore } from "react"

import { createTodo, toggleTodo, type Category, type Priority, type Todo } from "@/lib/todo"

export const STORAGE_KEY = "todo-tutorial:todos"

type Listener = () => void

// 모듈 스코프의 외부 스토어. useSyncExternalStore로 구독해 React 상태와 동기화한다.
// (이펙트 안에서 setState를 직접 호출하지 않으므로 hydration mismatch와
//  set-state-in-effect 문제를 모두 피할 수 있다.)
let todos: Todo[] = []
let hydrated = false
const listeners = new Set<Listener>()

function emit() {
  for (const listener of listeners) listener()
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  } catch {
    // 저장 실패(용량 초과 등)는 무시한다.
  }
}

function subscribe(listener: Listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

// priority/dueDate/category가 추가되기 전에 저장된 항목과의 호환을 위해 누락된 값을 보정한다.
function normalize(raw: unknown): Todo[] {
  if (!Array.isArray(raw)) return []
  return raw.map((item) => ({
    ...(item as Todo),
    priority: (item as Todo).priority ?? "medium",
    dueDate: (item as Todo).dueDate ?? null,
    category: (item as Todo).category ?? null,
  }))
}

// 클라이언트에서만 호출된다 (SSR은 getServerSnapshot을 사용).
// 최초 호출 시 1회만 localStorage를 읽어 스토어를 하이드레이션한다.
function getSnapshot() {
  if (!hydrated) {
    hydrated = true
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) todos = normalize(JSON.parse(raw))
    } catch {
      // 손상된 JSON은 무시하고 빈 목록으로 시작한다.
    }
  }
  return todos
}

function getServerSnapshot() {
  return todos
}

export function useTodos() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  const add = useCallback(
    (
      text: string,
      priority: Priority = "medium",
      dueDate: string | null = null,
      category: Category | null = null
    ) => {
      const trimmed = text.trim()
      if (!trimmed) return
      todos = [createTodo(trimmed, priority, dueDate, category), ...todos]
      persist()
      emit()
    },
    []
  )

  const toggle = useCallback((id: string) => {
    todos = todos.map((todo) => (todo.id === id ? toggleTodo(todo) : todo))
    persist()
    emit()
  }, [])

  const edit = useCallback((id: string, text: string) => {
    todos = todos.map((todo) => (todo.id === id ? { ...todo, text } : todo))
    persist()
    emit()
  }, [])

  const remove = useCallback((id: string) => {
    todos = todos.filter((todo) => todo.id !== id)
    persist()
    emit()
  }, [])

  return { todos: snapshot, add, toggle, edit, remove }
}
