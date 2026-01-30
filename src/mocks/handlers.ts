import { HttpResponse, delay, http } from 'msw';

// 모의 데이터
const MOCK_USER = {
  name: '테스터',
  memo: '테스트 메모',
};

let tasks = Array.from({ length: 30 }).map((_, i) => ({
  id: i + 1,
  title: `할 일 ${i + 1}`,
  memo: `이것은 할 일 ${i + 1}에 대한 메모입니다. 상세한 내용을 확인하세요.`,
  status: i % 3 === 0 ? 'DONE' : 'TODO',
  registerDatetime: new Date().toISOString(),
}));

// 네트워크 지연 시뮬레이션
const simulateDelay = async () => {
  await delay(300);
};

export const handlers = [
  // [POST] 로그인
  http.post('/api/sign-in', async ({ request }) => {
    await simulateDelay();
    const body = (await request.json()) as any;
    const { email, password } = body;

    // 유효성 검사 (간단한 모의 로직)
    if (!email || !password) {
      return HttpResponse.json(
        { errorMessage: '이메일과 비밀번호를 입력해주세요.' },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return HttpResponse.json(
        { errorMessage: '비밀번호는 8자 이상이어야 합니다.' },
        { status: 400 }
      );
    }

    // 성공
    return HttpResponse.json({
      accessToken: 'mock-access-token-' + Date.now(),
      refreshToken: 'mock-refresh-token-' + Date.now(),
    });
  }),

  // [POST] 토큰 갱신
  http.post('/api/refresh', async ({ request }) => {
    await simulateDelay();
    const authHeader = request.headers.get('Authorization');

    // Bearer 토큰 확인
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return HttpResponse.json(
        { errorMessage: 'Refresh Token이 없습니다.' },
        { status: 400 }
      );
    }

    return HttpResponse.json({
      accessToken: 'mock-access-token-refreshed-' + Date.now(),
      refreshToken: 'mock-refresh-token-rotated-' + Date.now(),
    });
  }),

  // [GET] 회원 정보
  http.get('/api/user', async ({ request }) => {
    await simulateDelay();
    const authHeader = request.headers.get('Authorization');
    if (!authHeader) {
      return HttpResponse.json(
        { errorMessage: 'Unauthorized' },
        { status: 401 }
      );
    }

    return HttpResponse.json(MOCK_USER);
  }),

  // [GET] 대시보드 통계
  http.get('/api/dashboard', async ({ request }) => {
    await simulateDelay();
    const authHeader = request.headers.get('Authorization');
    if (!authHeader) {
      return HttpResponse.json(
        { errorMessage: 'Unauthorized' },
        { status: 401 }
      );
    }

    const numOfTask = tasks.length;
    const numOfDoneTask = tasks.filter((t) => t.status === 'DONE').length;
    const numOfRestTask = numOfTask - numOfDoneTask;

    return HttpResponse.json({
      numOfTask,
      numOfRestTask,
      numOfDoneTask,
    });
  }),

  // [GET] 할 일 목록
  http.get('/api/task', async ({ request }) => {
    await simulateDelay();
    const authHeader = request.headers.get('Authorization');
    if (!authHeader) {
      return HttpResponse.json(
        { errorMessage: 'Unauthorized' },
        { status: 401 }
      );
    }

    // 400 에러 랜덤 시뮬레이션 (40%)
    if (Math.random() < 0.4) {
      await simulateDelay();
      return HttpResponse.json(
        { errorMessage: '잘못된 요청입니다. (Random Simulation)' },
        { status: 400 }
      );
    }

    const url = new URL(request.url);
    const page = Number(url.searchParams.get('page') || '1');
    const LIMIT = 10;
    const start = (page - 1) * LIMIT;
    const end = start + LIMIT;

    // 과제 요구사항에는 ID 포함이 명시되지 않았으나, 목록 기능 구현을 위해 포함
    const responseTasks = tasks.slice(start, end).map((t) => ({
      id: t.id,
      title: t.title,
      memo: t.memo,
      status: t.status,
    }));

    return HttpResponse.json(responseTasks);
  }),

  // [GET] 할 일 상세
  http.get('/api/task/:id', async ({ params, request }) => {
    await simulateDelay();
    const authHeader = request.headers.get('Authorization');
    if (!authHeader) {
      return HttpResponse.json(
        { errorMessage: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { id } = params;
    const task = tasks.find((t) => t.id === Number(id));

    if (!task) {
      return HttpResponse.json({ errorMessage: 'Not Found' }, { status: 404 });
    }

    return HttpResponse.json({
      title: task.title,
      memo: task.memo,
      registerDatetime: task.registerDatetime,
    });
  }),

  // [DELETE] 할 일 삭제
  http.delete('/api/task/:id', async ({ params, request }) => {
    await simulateDelay();
    const authHeader = request.headers.get('Authorization');
    if (!authHeader) {
      return HttpResponse.json(
        { errorMessage: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { id } = params;
    const taskIndex = tasks.findIndex((t) => t.id === Number(id));

    if (taskIndex === -1) {
      return HttpResponse.json({ errorMessage: 'Not Found' }, { status: 404 });
    }

    // 태스크 제거
    tasks.splice(taskIndex, 1);

    return HttpResponse.json({ success: true });
  }),
];
