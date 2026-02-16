import type { Organization, PaginationInfo } from '../common';
import type {
  BankAccountType,
  BankAccountStatus,
  TransactionType,
} from './enums';

export interface BankAccount {
  id: string;
  accountNumber: string;
  accountName: string;
  accountType: BankAccountType;
  status: BankAccountStatus;
  balance: number;
  availableBalance: number;
  currency: string;
  bank?: Organization;
  createdAt: string;
  updatedAt: string;
}

export interface Transaction {
  id: string;
  accountId: string;
  transactionType: TransactionType;
  amount: number;
  balance: number;
  description?: string;
  merchantName?: string;
  transactionAt: string;
  createdAt: string;
}

export interface GetUserBankAccountsRequest {
  abcbankUserId: string;
  page?: number;
  limit?: number;
}

export interface GetUserBankAccountsResponse {
  accounts?: BankAccount[];
  pagination?: PaginationInfo;
}

export interface GetBankAccountDetailRequest {
  abcbankUserId: string;
  accountId: string;
}

export interface GetBankAccountDetailResponse {
  account?: BankAccount;
}

export interface GetBankAccountTransactionsRequest {
  abcbankUserId: string;
  accountId: string;
  startDate?: string;
  endDate?: string;
  page?: number;
  limit?: number;
}

export interface GetBankAccountTransactionsResponse {
  transactions?: Transaction[];
  pagination?: PaginationInfo;
}
