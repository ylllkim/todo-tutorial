# Todo Tutorial

배포 링크: https://todo-tutorial-503bfufcu-real-acme.vercel.app/

[Claude Code Playbook](https://docs.claude-hunt.com) 강의의 실습용 저장소입니다. Next.js 와 shadcn/ui 로 시작하는 작은 Todo 앱을 단계별로 발전시키며 Claude Code 사용법을 익힙니다.

## 관련 링크

- 강의 본문: https://docs.claude-hunt.com
- 수강생 결과물 공유: https://claude-hunt.com

## 기술 스택

- Next.js 16 (App Router, Turbopack)
- React 19
- Tailwind CSS v4
- shadcn/ui (radix-maia 스타일, taupe 베이스)
- TypeScript / ESLint / Prettier
- 패키지 매니저: bun 1.3.6

## 시작하기

```bash
bun install
bun dev
```

개발 서버는 기본적으로 [http://localhost:3000](http://localhost:3000) 에서 열립니다.

자주 쓰는 스크립트:

```bash
bun run build      # 프로덕션 빌드
bun run start      # 빌드 결과 실행
bun run lint       # ESLint
bun run typecheck  # tsc --noEmit
bun run format     # Prettier 포맷팅
bun run test       # Vitest 전체 실행
bun run test:watch # Vitest watch 모드 (Red-Green 루프에 사용)
```

## Todo 앱 기능

- 할 일 추가 / 완료 토글 / 인라인 편집(더블클릭) / 삭제(확인 다이얼로그)
- 우선순위(높음·보통·낮음) 지정 및 배지 표시
- 마감일 지정(선택 사항)
- 정렬: 생성일순 · 이름순 · 마감일순
- 제목 검색
- 카테고리 태그(업무·개인·쇼핑) 지정 및 카테고리별 필터
- 완료 상태 필터(전체·진행중·완료)
- 브라우저 `localStorage`에 자동 저장(새로고침 후에도 유지)

## 프로젝트 구조

```
lib/todo.ts             # Todo 도메인 타입과 순수 함수(정렬·검색·필터 셀렉터)
hooks/use-todos.ts       # localStorage 기반 상태 저장소 (useSyncExternalStore)
components/todo/         # Todo 앱 UI 컴포넌트 (todo-app.tsx가 상태를 조합)
components/ui/           # shadcn/ui 컴포넌트 (직접 수정하지 않음, 래퍼로 확장)
```

새 기능을 추가할 때는 `lib/todo.ts`에 순수 함수를 먼저 작성하고, 프레젠테이션
컴포넌트로 노출한 뒤 `todo-app.tsx`에서 상태와 조합하는 패턴을 따릅니다. 테스트는
같은 디렉토리에 `*.test.ts(x)`로 위치하며, Red-Green-Refactor 순서로 작성합니다.

## 챕터별 시작 브랜치

각 레슨은 시작 시점의 코드 상태를 브랜치로 제공합니다. 레슨 본문에서 안내하는 브랜치로 전환한 뒤 따라가시면 됩니다.

```shell
git checkout ch02-03
```

## 컴포넌트 추가

shadcn/ui 컴포넌트는 다음과 같이 추가합니다.

```bash
bunx --bun shadcn@latest add button
```

`components/ui` 디렉토리에 컴포넌트가 추가됩니다.

## 컴포넌트 사용

```tsx
import { Button } from "@/components/ui/button";
```

## Contributors

- 토이크레인 - Frontend Developer
