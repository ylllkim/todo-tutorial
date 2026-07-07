import { FILTERS, FILTER_LABELS, type Filter } from "@/lib/todo"
import { Button } from "@/components/ui/button"

interface TodoFilterProps {
  value: Filter
  onChange: (filter: Filter) => void
}

export function TodoFilter({ value, onChange }: TodoFilterProps) {
  return (
    <div role="group" aria-label="필터" className="flex gap-2">
      {FILTERS.map((filter) => (
        <Button
          key={filter}
          type="button"
          variant={value === filter ? "default" : "ghost"}
          size="sm"
          aria-pressed={value === filter}
          onClick={() => onChange(filter)}
        >
          {FILTER_LABELS[filter]}
        </Button>
      ))}
    </div>
  )
}
