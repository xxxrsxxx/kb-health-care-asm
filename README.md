# 프론트엔드 - 할 일 관리 대시보드 (Task Management Dashboard)

Next.js 14와 FSD(Feature-Sliced Design) 아키텍처를 기반으로 구축되었으며, MSW를 활용한 API Mocking과 견고한 테스트 환경을 포함하고 있습니다.

## 🛠 기술 스택 (Tech Stack)

### Core

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Style**: Tailwind CSS, Shadcn/UI (Radix UI), CVA (Class Variance Authority)
- **Font**: Pretendard (`next/font/local` 최적화)

### State & Data Management

- **Client State**: Zustand (전역 인증 상태 관리)
- **Server State**: TanStack Query v5 (데이터 페칭, 캐싱, Suspense 통합)
- **API Client**: Axios (Interceptors를 이용한 토큰 관리 및 재시도 로직)

### Mocking & Testing

- **API Mocking**: MSW (Mock Service Worker) - 브라우저 및 Node.js 환경 지원
- **Unit Testing**: Vitest, React Testing Library
- **E2E Testing**: Playwright

### Architecture

- **Pattern**: Feature-Sliced Design (FSD)
  - `app`: 라우팅 및 전역 설정
  - `widgets`: 독립적인 기능을 수행하는 큰 덩어리의 UI (예: GNB, TaskList)
  - `features`: 비즈니스 가치를 가지는 사용자 액션 단위 (예: Login, DeleteTask)
  - `entities`: 비즈니스 도메인 엔티티 (예: User, Task)
  - `shared`: 특정 도메인에 종속되지 않는 재사용 가능한 컴포넌트 및 유틸리티

---

## 🚀 주요 기능 (Key Features)

### 1. 인증 (Authentication)

- **로그인**: 이메일/비밀번호 기반 로그인 (`useLoginForm`).
- **토큰 관리**: Access/Refresh Token 기반 인증. Axios Interceptor를 통해 401 발생 시 자동 토큰 갱신 및 재시도 로직 구현.
- **보안**: 클라이언트 사이드 유효성 검사 (Zod) 및 8자 이상 비밀번호 정책 적용.

### 2. 대시보드 (Dashboard)

- 전체 할 일, 남은 할 일, 완료된 할 일의 통계를 시각적으로 제공.
- 로그인한 사용자만 접근 가능 (Route Guard).

### 3. 할 일 목록 (Task List)

- **무한 스크롤**: `useSuspenseInfiniteQuery`와 Intersection Observer를 활용한 데이터 로딩.
- **가상화 (Virtualization)**: `@tanstack/react-virtual`을 도입하여 대량의 데이터 렌더링 시 성능 최적화.
- **Suspense**: 데이터 로딩 중 스켈레톤 UI 또는 로딩 인디케이터 표시.
- **에러 핸들링**: 데이터 로드 실패 시 `QueryErrorBoundary`를 통해 처리.

### 4. 할 일 상세 및 삭제

- 할 일 상세 정보 조회.
- **삭제 프로세스**:
  - 삭제 버튼 클릭 시 모달 팝업.
  - ID 입력 확인을 통한 안전한 삭제 절차 구현.
  - 삭제 성공 시 목록으로 자동 리다이렉트.

### 5. 테스트 (Testing)

- **Unit/Integration Test**:
  - `__tests__` 디렉토리 구조 적용.
  - 컴포넌트 렌더링, 훅(Hook) 로직, 비동기 상태 변화 검증.
  - MSW를 연동하여 실제 네트워크 요청 없이 테스트 수행.
- **E2E Test**:
  - 사용자의 로그인 시나리오 및 주요 플로우 검증.

---

## 📦 설치 및 실행 (Installation & Running)

### 1. 패키지 설치

```bash
npm install
```

### 2. 개발 서버 실행

```bash
npm run dev
```

- 브라우저에서 `http://localhost:3000`으로 접속.
- MSW가 활성화되어 콘솔에 `[MSW] Mocking enabled.` 메시지가 표시됩니다.

### 3. 테스트 실행

**단위 테스트 (Unit Tests)**

```bash
npm test
```

**E2E 테스트 (Playwright)**

```bash
npm run test:e2e
```

---

## 📂 프로젝트 구조 (Project Structure)

```
src/
├── app/                  # Next.js App Router (Pages, Layouts)
├── widgets/              # Page 구성을 위한 대단위 컴포넌트 (GNB, TaskList 등)
├── features/             # 사용자 인터랙션 기능 (Auth, TaskDeletion 등)
├── entities/             # 도메인 모델 및 데이터 정의 (Task, User 등)
├── shared/               # 공통 UI, 유틸리티, 설정 (Button, Modal, API Client)
├── mocks/                # MSW 핸들러 및 브라우저/서버 설정
└── ...
```

## ✅ 과제 요구사항 구현 현황

|    구분    | 요구사항                  | 구현 여부 | 비고                         |
| :--------: | :------------------------ | :-------: | :--------------------------- |
|  **공통**  | Vite/Next.js + TypeScript |    ✅     | Next.js 14 사용              |
|            | 아이콘 사용               |    ✅     | Lucide React                 |
|            | 색상 토큰 관리            |    ✅     | Tailwind CSS Variables       |
|            | Font: Pretendard          |    ✅     | `next/font/local`            |
| **로그인** | 유효성 검사 (Email/PW)    |    ✅     | React Hook Form + Zod        |
|            | 에러 모달                 |    ✅     | 공통 Modal 컴포넌트 사용     |
|  **목록**  | 카드 리스트 UI            |    ✅     |                              |
|            | 무한 스크롤               |    ✅     | TanStack Query               |
|            | 400/401 에러 핸들링       |    ✅     | Interceptor & Error Boundary |
|  **상세**  | 삭제 모달 (ID 입력 확인)  |    ✅     | 기능 구현 완료               |
| **테스트** | API Mocking               |    ✅     | MSW 적용                     |
