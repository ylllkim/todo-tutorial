import react from "@vitejs/plugin-react"
import { defineConfig } from "vitest/config"

export default defineConfig({
  plugins: [react()],
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./vitest.setup.ts"],
    // radix-ui/@phosphor-icons 등 무거운 의존성을 처음 로드할 때의 콜드 스타트 비용을 감안한 여유치.
    testTimeout: 20000,
  },
})
