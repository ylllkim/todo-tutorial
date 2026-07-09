import { SparklesText } from "@/components/ui/sparkles-text"
import { TodoApp } from "@/components/todo/todo-app"

export default function Page() {
  return (
    <div className="flex min-h-svh justify-center p-6">
      <div className="flex w-full max-w-md min-w-0 flex-col gap-4">
        <div className="text-sm leading-loose">
          <h1 className="pb-4">
            <SparklesText
              className="text-3xl font-bold tracking-tight"
              colors={{ first: "#6366F1", second: "#EC4899" }}
              sparklesCount={5}
            >
              <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Your Friendly Todo Space
              </span>
            </SparklesText>
          </h1>
          <div className="font-mono text-xs text-muted-foreground">
            (Press <kbd>d</kbd> to toggle dark mode)
          </div>
        </div>
        <TodoApp />
      </div>
    </div>
  )
}
