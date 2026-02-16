import { axiosInstance } from '../common';
import { LoanClient } from './client';

export { LoanClient } from './client';
export { LoanType, LoanStatus } from './enums';
export type {
  LoanType as LoanTypeType,
  LoanStatus as LoanStatusType,
} from './enums';
export type {
  UserLoan,
  GetUserLoansRequest,
  GetUserLoansResponse,
  GetUserLoanDetailRequest,
  GetUserLoanDetailResponse,
  RequestEarlyRepaymentRequest,
  RequestEarlyRepaymentResponse,
  CreditLoanInfo,
  MortgageLoanInfo,
  JeonseLoanInfo,
  AutoLoanInfo,
  StudentLoanInfo,
  LoanTypeSpecificInfo,
  GetLoanTypeSpecificInfoResponse,
} from './types';

export const loanClient = new LoanClient({ axiosInstance });
