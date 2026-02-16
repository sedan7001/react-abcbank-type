import type { ClientConstructorParams } from '../common';
import type {
  GetUserCreditScoresRequest,
  GetUserCreditScoresResponse,
  RefreshCreditScoreRequest,
  RefreshCreditScoreResponse,
} from './types';

export class CreditScoreClient {
  constructor(private params: ClientConstructorParams) {}

  async GetUserCreditScores(
    req: GetUserCreditScoresRequest
  ): Promise<{ data: GetUserCreditScoresResponse }> {
    return this.params.axiosInstance.get('/external/v1/credit-scores/me');
  }

  async RefreshCreditScore(
    req: RefreshCreditScoreRequest
  ): Promise<{ data: RefreshCreditScoreResponse }> {
    return this.params.axiosInstance.post(
      '/external/v1/credit-scores/me/refresh'
    );
  }
}
