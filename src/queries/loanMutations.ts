import { useMutation, useQueryClient } from '@tanstack/react-query';
import { loanClient, creditScoreClient } from '../api';
import { loanKeys } from './queryKeys';

export function useEarlyRepayment(loanId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (amount: number) => {
      const response = await loanClient.RequestEarlyRepayment({
        abcbankUserId: '',
        loanId,
        amount,
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: loanKeys.detail(loanId) });
      queryClient.invalidateQueries({ queryKey: loanKeys.all });
    },
  });
}

export function useRefreshCreditScore() {
  return useMutation({
    mutationFn: async () => {
      const response = await creditScoreClient.RefreshCreditScore({
        abcbankUserId: '',
      });
      return response.data;
    },
  });
}
