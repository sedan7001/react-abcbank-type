import { queryOptions } from '@tanstack/react-query';
import {
  loanClient,
  axiosInstance,
  type GetUserLoansResponse,
  type GetUserLoanDetailResponse,
  type GetLoanTypeSpecificInfoResponse,
} from '../api';
import { loanKeys } from './queryKeys';

export const loanListQueryOptions = (
  params: { page?: number; limit?: number } = { page: 1, limit: 10 }
) =>
  queryOptions({
    queryKey: loanKeys.list(params),
    queryFn: async (): Promise<GetUserLoansResponse> => {
      const response = await loanClient.GetUserLoans({
        abcbankUserId: '',
        ...params,
      });
      return response.data;
    },
  });

export const loanDetailQueryOptions = (loanId: string) =>
  queryOptions({
    queryKey: loanKeys.detail(loanId),
    queryFn: async (): Promise<GetUserLoanDetailResponse> => {
      const response = await loanClient.GetUserLoanDetail({
        abcbankUserId: '',
        loanId,
      });
      return response.data;
    },
    enabled: !!loanId,
  });

export const loanTypeInfoQueryOptions = (loanId: string) =>
  queryOptions({
    queryKey: loanKeys.typeInfo(loanId),
    queryFn: async (): Promise<GetLoanTypeSpecificInfoResponse> => {
      const response =
        await axiosInstance.get<GetLoanTypeSpecificInfoResponse>(
          `/external/v1/loans/me/${loanId}/type-info`
        );
      return response.data;
    },
    enabled: !!loanId,
  });
