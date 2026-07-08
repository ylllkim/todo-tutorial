import type { ComponentProps } from "react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

// Todo 앱 전용 컴팩트 버튼. components/ui/button.tsx는 shadcn 컴포넌트라 직접
// 수정하지 않고(.claude/rules/shadcn.md), 여기서 가로 패딩만 줄여서 사용한다.
export function TodoButton({ className, size, ...props }: ComponentProps<typeof Button>) {
  const isIconSize = typeof size === "string" && size.startsWith("icon")

  return (
    <Button size={size} className={cn(!isIconSize && "px-3", className)} {...props} />
  )
}
