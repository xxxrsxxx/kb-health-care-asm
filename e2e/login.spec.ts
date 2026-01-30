import { expect, test } from '@playwright/test';

test.describe('로그인 흐름 (Login Flow)', () => {
  test('유효한 자격 증명으로 로그인 성공해야 한다', async ({ page }) => {
    // 1. 로그인 페이지로 이동
    await page.goto('/sign-in');

    // 2. 폼 작성
    await page.fill('#email', 'test@example.com');
    await page.fill('#password', 'password123'); // 길이 > 8 (성공 케이스)

    // 3. 제출
    await page.click('button[type="submit"]');

    // 4. 대시보드/할일 목록으로 이동 확인
    await expect(page).toHaveURL(/.*\/$/);

    // 인증 상태 확인을 위해 GNB 로그아웃 버튼 또는 사용자 프로필 확인
    // GNB에 "로그아웃" 텍스트 존재 확인
    await expect(page.getByText('로그아웃')).toBeVisible();
  });

  test('짧은 비밀번호 입력 시 에러를 표시해야 한다', async ({ page }) => {
    await page.goto('/sign-in');

    await page.fill('#email', 'test@example.com');
    await page.fill('#password', 'short'); // 길이 < 8

    // 클라이언트 유효성 검사로 인해 버튼 비활성화 확인
    await expect(page.locator('button[type="submit"]')).toBeDisabled();

    // 클라이언트 에러 메시지 표시 확인
    await expect(
      page.getByText('비밀번호는 8자 이상이어야 합니다.')
    ).toBeVisible();
  });
});
