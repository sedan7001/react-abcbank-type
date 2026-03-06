import { test, expect } from '@playwright/test';

test.describe('대출 목록 페이지', () => {
  test('페이지 타이틀과 대출 목록이 표시된다', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText('내 대출 목록')).toBeVisible();
    await expect(page.getByText('직장인 신용대출')).toBeVisible();
    await expect(page.getByText('주택담보대출')).toBeVisible();
  });

  test('대출 항목 클릭 시 상세 페이지로 이동한다', async ({ page }) => {
    await page.goto('/');
    await page.getByText('직장인 신용대출').click();
    await expect(page).toHaveURL(/\/loans\//);
    await expect(page.getByText('대출 상세 정보')).toBeVisible();
  });
});
