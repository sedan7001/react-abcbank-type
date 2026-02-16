export const CreditScoreProvider = {
  PROVIDER_UNSPECIFIED: 'PROVIDER_UNSPECIFIED',
  PROVIDER_KCB: 'PROVIDER_KCB',
  PROVIDER_NICE: 'PROVIDER_NICE',
} as const;

export type CreditScoreProvider =
  (typeof CreditScoreProvider)[keyof typeof CreditScoreProvider];
