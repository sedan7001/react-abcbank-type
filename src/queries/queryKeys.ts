export const loanKeys = {
  all: ['loans'] as const,
  list: (params?: { page?: number; limit?: number }) =>
    [...loanKeys.all, params] as const,
  detail: (loanId: string) => [...loanKeys.all, 'detail', loanId] as const,
  typeInfo: (loanId: string) =>
    [...loanKeys.all, 'type-info', loanId] as const,
};

export const creditScoreKeys = {
  all: ['credit-scores'] as const,
  list: () => [...creditScoreKeys.all] as const,
};
