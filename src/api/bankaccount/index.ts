import { axiosInstance } from '../common';
import { BankAccountClient } from './client';

export { BankAccountClient } from './client';
export { BankAccountType, BankAccountStatus, TransactionType } from './enums';
export type {
  BankAccountType as BankAccountTypeType,
  BankAccountStatus as BankAccountStatusType,
  TransactionType as TransactionTypeType,
} from './enums';
export type {
  BankAccount,
  Transaction,
  GetUserBankAccountsRequest,
  GetUserBankAccountsResponse,
  GetBankAccountDetailRequest,
  GetBankAccountDetailResponse,
  GetBankAccountTransactionsRequest,
  GetBankAccountTransactionsResponse,
} from './types';

export const bankAccountClient = new BankAccountClient({ axiosInstance });
