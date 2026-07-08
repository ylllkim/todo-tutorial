import {
  CATEGORY_FILTERS,
  CATEGORY_FILTER_LABELS,
  type CategoryFilter,
} from "@/lib/todo"
import { TodoButton } from "@/components/todo/todo-button"

interface TodoCategoryFilterProps {
  value: CategoryFilter
  onChange: (filter: CategoryFilter) => void
}

export function TodoCategoryFilter({ value, onChange }: TodoCategoryFilterProps) {
  return (
    <div role="group" aria-label="카테고리 필터" className="flex gap-2">
      {CATEGORY_FILTERS.map((filter) => (
        <TodoButton
          key={filter}
          type="button"
          variant={value === filter ? "default" : "ghost"}
          size="sm"
          aria-pressed={value === filter}
          onClick={() => onChange(filter)}
        >
          {CATEGORY_FILTER_LABELS[filter]}
        </TodoButton>
      ))}
    </div>
  )
}
