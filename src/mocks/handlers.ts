import { http, HttpResponse, delay } from 'msw';
import {
  createUserResponse,
  createUserLoansResponse,
  createUserLoanDetailResponse,
  createCreditScoresResponse,
  createBankAccountsResponse,
  createBankAccountDetailResponse,
  createBankAccountTransactionsResponse,
  createInsurancesResponse,
  createInsuranceDetailResponse,
  createInsuranceClaimsResponse,
  createLoanTypeSpecificInfoResponse,
} from './factories';
import { LoanType } from '../api';

// 실제 API latency 시뮬레이션
// 각 API마다 다른 응답 시간으로 점진적 로딩 테스트 가능
const API_DELAY = {
  USER: { min: 300, max: 500 },
  LOAN: { min: 400, max: 700 },
  CREDIT_SCORE: { min: 600, max: 1000 },
  BANK_ACCOUNT: { min: 800, max: 1200 },
  INSURANCE: { min: 1200, max: 1800 },
} as const;

const getRandomDelay = (range: { min: number; max: number }) =>
  Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;

export const userHandlers = [
  http.get('/external/v1/users/me', async () => {
    await delay(getRandomDelay(API_DELAY.USER));
    return HttpResponse.json(createUserResponse());
  }),

  http.get('/v1/users/:userId', async () => {
    await delay(getRandomDelay(API_DELAY.USER));
    return HttpResponse.json(createUserResponse());
  }),

  http.put('/external/v1/users/me', async () => {
    await delay(getRandomDelay(API_DELAY.USER));
    return HttpResponse.json(createUserResponse());
  }),

  http.put('/v1/users/:userId', async () => {
    await delay(getRandomDelay(API_DELAY.USER));
    return HttpResponse.json(createUserResponse());
  }),
];

const loanTypeByLoanId: Record<string, string> = {
  'loan-1': LoanType.LOAN_TYPE_CREDIT_LOAN,
  'loan-2': LoanType.LOAN_TYPE_MORTGAGE,
  'loan-3': LoanType.LOAN_TYPE_JEONSE,
  'loan-4': LoanType.LOAN_TYPE_AUTO,
  'loan-5': LoanType.LOAN_TYPE_STUDENT,
};

export const loanHandlers = [
  http.get('/external/v1/loans/me', async () => {
    await delay(getRandomDelay(API_DELAY.LOAN));
    return HttpResponse.json(createUserLoansResponse());
  }),

  http.get('/external/v1/loans/me/:loanId', async ({ params }) => {
    await delay(getRandomDelay(API_DELAY.LOAN));
    const { loanId } = params;
    return HttpResponse.json(createUserLoanDetailResponse(loanId as string));
  }),

  http.get('/external/v1/loans/me/:loanId/type-info', async ({ params }) => {
    await delay(getRandomDelay(API_DELAY.LOAN));
    const { loanId } = params;
    const loanType =
      loanTypeByLoanId[loanId as string] ?? LoanType.LOAN_TYPE_CREDIT_LOAN;
    return HttpResponse.json(
      createLoanTypeSpecificInfoResponse(loanId as string, loanType)
    );
  }),

  http.post(
    '/external/v1/loans/me/:loanId/early-repayment',
    async ({ params }) => {
      await delay(getRandomDelay(API_DELAY.LOAN));
      const { loanId } = params;
      return HttpResponse.json({
        success: true,
        requestId: `req-${loanId}-${Date.now()}`,
        estimatedCompletionDate: new Date(
          Date.now() + 3 * 24 * 60 * 60 * 1000
        ).toISOString(),
      });
    }
  ),

  http.get('/v1/loans/users/:userId', async () => {
    await delay(getRandomDelay(API_DELAY.LOAN));
    return HttpResponse.json(createUserLoansResponse());
  }),

  http.get('/v1/loans/users/:userId/:loanId', async ({ params }) => {
    await delay(getRandomDelay(API_DELAY.LOAN));
    const { loanId } = params;
    return HttpResponse.json(createUserLoanDetailResponse(loanId as string));
  }),

  http.get('/v1/loans/users/:userId/:loanId/type-info', async ({ params }) => {
    await delay(getRandomDelay(API_DELAY.LOAN));
    const { loanId } = params;
    const loanType =
      loanTypeByLoanId[loanId as string] ?? LoanType.LOAN_TYPE_CREDIT_LOAN;
    return HttpResponse.json(
      createLoanTypeSpecificInfoResponse(loanId as string, loanType)
    );
  }),

  http.post(
    '/v1/loans/users/:userId/:loanId/early-repayment',
    async ({ params }) => {
      await delay(getRandomDelay(API_DELAY.LOAN));
      const { loanId } = params;
      return HttpResponse.json({
        success: true,
        requestId: `req-${loanId}-${Date.now()}`,
        estimatedCompletionDate: new Date(
          Date.now() + 3 * 24 * 60 * 60 * 1000
        ).toISOString(),
      });
    }
  ),
];

export const creditScoreHandlers = [
  http.get('/external/v1/credit-scores/me', async () => {
    await delay(getRandomDelay(API_DELAY.CREDIT_SCORE));
    return HttpResponse.json(createCreditScoresResponse());
  }),

  http.post('/external/v1/credit-scores/me/refresh', async () => {
    await delay(getRandomDelay(API_DELAY.CREDIT_SCORE));
    const response = createCreditScoresResponse();
    return HttpResponse.json({
      success: true,
      refreshedScore: response.latestScore,
      nextRefreshAvailableAt: new Date(
        Date.now() + 24 * 60 * 60 * 1000
      ).toISOString(),
    });
  }),

  http.get('/v1/credit-scores/users/:userId', async () => {
    await delay(getRandomDelay(API_DELAY.CREDIT_SCORE));
    return HttpResponse.json(createCreditScoresResponse());
  }),

  http.post('/v1/credit-scores/users/:userId/refresh', async () => {
    await delay(getRandomDelay(API_DELAY.CREDIT_SCORE));
    const response = createCreditScoresResponse();
    return HttpResponse.json({
      success: true,
      refreshedScore: response.latestScore,
      nextRefreshAvailableAt: new Date(
        Date.now() + 24 * 60 * 60 * 1000
      ).toISOString(),
    });
  }),
];

export const bankAccountHandlers = [
  http.get('/external/v1/bank-accounts/me', async () => {
    await delay(getRandomDelay(API_DELAY.BANK_ACCOUNT));
    return HttpResponse.json(createBankAccountsResponse());
  }),

  http.get('/external/v1/bank-accounts/me/:accountId', async ({ params }) => {
    await delay(getRandomDelay(API_DELAY.BANK_ACCOUNT));
    const { accountId } = params;
    return HttpResponse.json(
      createBankAccountDetailResponse(accountId as string)
    );
  }),

  http.get(
    '/external/v1/bank-accounts/me/:accountId/transactions',
    async () => {
      await delay(getRandomDelay(API_DELAY.BANK_ACCOUNT));
      return HttpResponse.json(createBankAccountTransactionsResponse());
    }
  ),

  http.get('/v1/bank-accounts/users/:userId', async () => {
    await delay(getRandomDelay(API_DELAY.BANK_ACCOUNT));
    return HttpResponse.json(createBankAccountsResponse());
  }),

  http.get('/v1/bank-accounts/users/:userId/:accountId', async ({ params }) => {
    await delay(getRandomDelay(API_DELAY.BANK_ACCOUNT));
    const { accountId } = params;
    return HttpResponse.json(
      createBankAccountDetailResponse(accountId as string)
    );
  }),

  http.get(
    '/v1/bank-accounts/users/:userId/:accountId/transactions',
    async () => {
      await delay(getRandomDelay(API_DELAY.BANK_ACCOUNT));
      return HttpResponse.json(createBankAccountTransactionsResponse());
    }
  ),
];

export const insuranceHandlers = [
  http.get('/external/v1/insurances/me', async () => {
    await delay(getRandomDelay(API_DELAY.INSURANCE));
    return HttpResponse.json(createInsurancesResponse());
  }),

  http.get('/external/v1/insurances/me/:insuranceId', async ({ params }) => {
    await delay(getRandomDelay(API_DELAY.INSURANCE));
    const { insuranceId } = params;
    return HttpResponse.json(
      createInsuranceDetailResponse(insuranceId as string)
    );
  }),

  http.get('/external/v1/insurances/me/:insuranceId/claims', async () => {
    await delay(getRandomDelay(API_DELAY.INSURANCE));
    return HttpResponse.json(createInsuranceClaimsResponse());
  }),

  http.get('/v1/insurances/users/:userId', async () => {
    await delay(getRandomDelay(API_DELAY.INSURANCE));
    return HttpResponse.json(createInsurancesResponse());
  }),

  http.get('/v1/insurances/users/:userId/:insuranceId', async ({ params }) => {
    await delay(getRandomDelay(API_DELAY.INSURANCE));
    const { insuranceId } = params;
    return HttpResponse.json(
      createInsuranceDetailResponse(insuranceId as string)
    );
  }),

  http.get('/v1/insurances/users/:userId/:insuranceId/claims', async () => {
    await delay(getRandomDelay(API_DELAY.INSURANCE));
    return HttpResponse.json(createInsuranceClaimsResponse());
  }),
];

export const handlers = [
  ...userHandlers,
  ...loanHandlers,
  ...creditScoreHandlers,
  ...bankAccountHandlers,
  ...insuranceHandlers,
];
