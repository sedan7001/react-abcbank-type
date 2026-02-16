import type { CreditScoreProvider } from './enums';

export interface CreditScore {
  id: string;
  provider: CreditScoreProvider;
  score: number;
  grade: string;
  evaluatedAt: string;
  changeAmount?: number;
  previousScore?: number;
}

export interface GetUserCreditScoresRequest {
  abcbankUserId: string;
}

export interface GetUserCreditScoresResponse {
  creditScores?: CreditScore[];
  latestScore?: CreditScore;
}

export interface RefreshCreditScoreRequest {
  abcbankUserId: string;
}

export interface RefreshCreditScoreResponse {
  success?: boolean;
  refreshedScore?: CreditScore;
  nextRefreshAvailableAt?: string;
}
