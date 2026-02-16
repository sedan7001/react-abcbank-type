import type { ClientConstructorParams } from '../common';
import type {
  GetUserLoansRequest,
  GetUserLoansResponse,
  GetUserLoanDetailRequest,
  GetUserLoanDetailResponse,
  RequestEarlyRepaymentRequest,
  RequestEarlyRepaymentResponse,
} from './types';

export class LoanClient {
  constructor(private params: ClientConstructorParams) {}

  async GetUserLoans(
    req: GetUserLoansRequest
  ): Promise<{ data: GetUserLoansResponse }> {
    return this.params.axiosInstance.get('/external/v1/loans/me', {
      params: req,
    });
  }

  async GetUserLoanDetail(
    req: GetUserLoanDetailRequest
  ): Promise<{ data: GetUserLoanDetailResponse }> {
    return this.params.axiosInstance.get(`/external/v1/loans/me/${req.loanId}`);
  }

  async RequestEarlyRepayment(
    req: RequestEarlyRepaymentRequest
  ): Promise<{ data: RequestEarlyRepaymentResponse }> {
    return this.params.axiosInstance.post(
      `/external/v1/loans/me/${req.loanId}/early-repayment`,
      {
        amount: req.amount,
      }
    );
  }
}
