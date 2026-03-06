import { test, expect } from '@playwright/test';

test.describe('대출 상세 페이지', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByText('직장인 신용대출').click();
    await expect(page.getByText('대출 상세 정보')).toBeVisible();
  });

  test('대출 상세 정보가 표시된다', async ({ page }) => {
    await expect(page.getByRole('heading', { name: '직장인 신용대출' })).toBeVisible();
    await expect(page.getByText('대출 상품명')).toBeVisible();
    await expect(page.getByText('대출 기관')).toBeVisible();
    await expect(page.getByText('남은 금액')).toBeVisible();
  });

  test('대출 유형별 상세 정보가 표시된다', async ({ page }) => {
    await expect(page.getByText('신용등급')).toBeVisible();
    await expect(page.getByText('신용점수', { exact: true })).toBeVisible();
  });

  test('조기상환 신청 폼이 표시된다', async ({ page }) => {
    await expect(page.getByRole('heading', { name: '조기상환 신청' })).toBeVisible();
    await expect(page.getByLabel('상환 금액')).toBeVisible();
    await expect(page.getByRole('button', { name: '조기상환 신청' })).toBeVisible();
  });

  test('금액 미입력 시 에러 토스트가 표시된다', async ({ page }) => {
    await page.getByLabel('상환 금액').fill('0');
    await page.getByRole('button', { name: '조기상환 신청' }).click();
    await expect(page.getByText('올바른 금액을 입력하세요')).toBeVisible();
  });

  test('조기상환 신청이 성공한다', async ({ page }) => {
    await page.getByLabel('상환 금액').fill('1000000');
    await page.getByRole('button', { name: '조기상환 신청' }).click();
    await expect(page.getByText('조기상환 신청이 완료되었습니다')).toBeVisible();
  });

  test('다른 대출 목록이 표시된다', async ({ page }) => {
    await expect(page.getByText('다른 대출')).toBeVisible();
  });

  test('목록으로 돌아가기 링크가 동작한다', async ({ page }) => {
    await page.getByText('목록으로 돌아가기').click();
    await expect(page).toHaveURL('/');
  });
});
