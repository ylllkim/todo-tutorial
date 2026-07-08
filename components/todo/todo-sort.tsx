import { SORT_OPTIONS, SORT_LABELS, type SortOption } from "@/lib/todo"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface TodoSortProps {
  value: SortOption
  onChange: (sort: SortOption) => void
}

export function TodoSort({ value, onChange }: TodoSortProps) {
  return (
    <Select value={value} onValueChange={(next) => onChange(next as SortOption)}>
      <SelectTrigger aria-label="정렬 선택" size="sm">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {SORT_OPTIONS.map((option) => (
          <SelectItem key={option} value={option}>
            {SORT_LABELS[option]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
