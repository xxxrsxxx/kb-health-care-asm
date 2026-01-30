# Testing Strategy & Implementation Plan

## 1. 개요 (Overview)

이 문서는 프로젝트의 안정성과 유지보수성을 높이기 위한 테스트 코드 작성 계획 및 규칙을 정의합니다.
프로젝트는 **FSD (Feature-Sliced Design)** 아키텍처와 **Container-View-Model** 패턴을 따르므로, 테스트 전략 또한 이에 맞춰 계층별로 분리하여 적용합니다.

## 2. 기술 스택 (Tech Stack)

- **Test Runner**: [Vitest](https://vitest.dev/) (Vite 기반, 빠른 속도, Next.js 호환성 우수)
- **UI Testing**: [Testing Library React](https://testing-library.com/docs/react-testing-library/intro/) (사용자 인터랙션 중심 테스트)
- **Interaction**: [`@testing-library/user-event`](https://testing-library.com/docs/user-event/intro) (실제 사용자 이벤트 시뮬레이션)
- **API Mocking**: [MSW (Mock Service Worker)](https://mswjs.io/) (네트워크 레벨 모킹, 기존 핸들러 재사용)
- **Environment**: `jsdom` (브라우저 환경 시뮬레이션)

## 3. 테스트 계층 및 전략 (Testing Layers)

### 3.1. Unit Test: Business Logic (Model)

**목표**: Custom Hook으로 분리된 비즈니스 로직의 상태 변화와 사이드 이펙트 검증.

- **대상**: `src/**/model/use-*.ts` (예: `useLoginForm`, `useTaskList`)
- **도구**: `renderHook` (from `@testing-library/react`)
- **전략**:
  - UI 렌더링 없이 로직만 독립적으로 검증.
  - `MSW`를 사용하여 API 응답을 모킹(Success/Error 케이스).
  - `Zustand` Store 모킹이 필요한 경우 `wrapper`를 통해 주입.

### 3.2. Unit Test: UI Components (View)

**목표**: 순수 UI 컴포넌트(`View`)가 Props에 따라 올바르게 렌더링되고, 사용자 이벤트가 핸들러로 잘 전달되는지 검증.

- **대상**: `src/**/ui/*-view.tsx` (예: `LoginFormView`, `TaskListView`)
- **도구**: `render`, `screen`, `userEvent`
- **전략**:
  - 비즈니스 로직 없이 **Props Mocking**을 통해 테스트.
  - 스냅샷 테스트보다는 **역할(Role) 기반** 쿼리(`getByRole`, `getByText`) 사용 권장.
  - 스타일 정확성보다는 **정보 표시**와 **이벤트 호출** 여부에 집중.

### 3.3. Integration Test (Container)

**목표**: Model과 View가 결합된 Container 컴포넌트에서 실제 데이터 흐름과 상호작용이 정상 동작하는지 검증.

- **대상**: `src/**/ui/*.tsx` (Container 컴포넌트)
- **전략**:
  - 실제 `MSW` 서버를 띄우고 통합 테스트 수행.
  - 주요 사용자 시나리오(Happy Path) 검증 (예: 로그인 성공 -> 리다이렉트).

### 3.4. E2E Test (System)

**목표**: 실제 브라우저 환경에서 전체 시스템의 흐름과 레이아웃(CSS, Scroll 등)을 사용자 관점에서 검증.

- **대상**: 주요 사용자 시나리오 (Sign-in Flow, Task CRUD Flow).
- **도구**: [Playwright](https://playwright.dev/)
- **전략**:
  - `Vitest`에서 검증하기 어려운 **실제 브라우저 동작** (무한 스크롤, Sticky Navigation, Local Font Loading) 검증.
  - `MSW`와 연동하거나 실제 백엔드(Staging)를 대상으로 테스트.
  - 크로스 브라우저 테스트 (Chromium, Firefox, WebKit).

## 4. 디렉토리 구조 (Directory Structure)

테스트 파일은 소스 코드와 가깝게 배치(Co-location)하여 유지보수성을 높입니다.

```
src/
  features/
    auth/
      model/
        use-login-form.ts
        use-login-form.test.ts  <-- Unit Test (Model)
      ui/
        login-form-view.tsx
        login-form-view.test.tsx <-- Unit Test (View)
        login-form.tsx
```

## 5. 설정 및 마이그레이션 계획 (Setup Plan)

### 단계 1: 패키지 설치

```bash
npm install -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/dom @testing-library/user-event
```

### 단계 2: 설정 파일 구성

1.  **`vitest.config.ts`**: Next.js 별칭(`@/*`) 인식 및 React 플러그인 설정.
2.  **`setup-tests.ts`**: `MSW` 서버 생명주기 관리 (`beforeAll`, `afterEach`, `afterAll`).

### 단계 3: 유틸리티 구성

- `render` 함수를 래핑하여 `QueryClientProvider`, `MemoryRouter` 등 필수 Provider가 포함된 `customRender` 작성.

## 6. 예시 코드 (Example)

### Model Test (`use-task-list.test.ts`)

```typescript
import { renderHook, waitFor } from '@testing-library/react';

import { useTaskList } from './use-task-list';

test('데이터 로드 성공 시 tasks를 반환한다', async () => {
  const { result } = renderHook(() => useTaskList(), {
    wrapper: createWrapper(),
  });

  await waitFor(() => expect(result.current.isSuccess).toBe(true));
  expect(result.current.tasks).toHaveLength(MockTasks.length);
});
```

### View Test (`task-list-view.test.tsx`)

```typescript
test('task 클릭 시 핸들러가 호출된다', async () => {
  const handleTaskClick = vi.fn();
  render(<TaskListView tasks={mockTasks} onTaskClick={handleTaskClick} ... />);

  await user.click(screen.getByText('Task 1'));
  expect(handleTaskClick).toHaveBeenCalledWith(1);
});
```
