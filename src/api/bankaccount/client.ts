import type { ClientConstructorParams } from '../common';
import type {
  GetUserBankAccountsRequest,
  GetUserBankAccountsResponse,
  GetBankAccountDetailRequest,
  GetBankAccountDetailResponse,
  GetBankAccountTransactionsRequest,
  GetBankAccountTransactionsResponse,
} from './types';

export class BankAccountClient {
  constructor(private params: ClientConstructorParams) {}

  async GetUserBankAccounts(
    req: GetUserBankAccountsRequest
  ): Promise<{ data: GetUserBankAccountsResponse }> {
    return this.params.axiosInstance.get('/external/v1/bank-accounts/me', {
      params: req,
    });
  }

  async GetBankAccountDetail(
    req: GetBankAccountDetailRequest
  ): Promise<{ data: GetBankAccountDetailResponse }> {
    return this.params.axiosInstance.get(
      `/external/v1/bank-accounts/me/${req.accountId}`
    );
  }

  async GetBankAccountTransactions(
    req: GetBankAccountTransactionsRequest
  ): Promise<{ data: GetBankAccountTransactionsResponse }> {
    return this.params.axiosInstance.get(
      `/external/v1/bank-accounts/me/${req.accountId}/transactions`,
      {
        params: {
          startDate: req.startDate,
          endDate: req.endDate,
          page: req.page,
          limit: req.limit,
        },
      }
    );
  }
}
