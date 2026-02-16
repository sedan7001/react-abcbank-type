import { axiosInstance } from '../common';
import { CreditScoreClient } from './client';

export { CreditScoreClient } from './client';
export { CreditScoreProvider } from './enums';
export type { CreditScoreProvider as CreditScoreProviderType } from './enums';
export type {
  CreditScore,
  GetUserCreditScoresRequest,
  GetUserCreditScoresResponse,
  RefreshCreditScoreRequest,
  RefreshCreditScoreResponse,
} from './types';

export const creditScoreClient = new CreditScoreClient({ axiosInstance });
