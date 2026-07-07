# Todo App

## Architecture
Server Components 우선, 클라이언트 상태는 최소화.

## Workflow
- 패키지 매니저: bun
- 커밋 메시지: Conventional Commits (feat:, fix:, refactor:)

## Development Workflow
- Red Green Refactor 사이클을 따른다
- 성공 기준 목록을 먼저 정리한다
- 실행할 수 있는 테스트는 한 번에 하나씩 작성한다
- 새 테스트가 실패하는 것을 확인한 뒤(Red), 그 테스트를 통과할 만큼만 구현한다(Green)
- 하나의 Green은 기능 완성이 아니라 선택한 기준 하나의 통과로 본다
- 모든 기준이 통과하면 실제 사용자 흐름을 확인한다
- 하나의 기능이 끝날 때마다 커밋한다

## Rules
- 모든 답변은 한국어로 한다