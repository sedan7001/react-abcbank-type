import type { Organization, PaginationInfo } from '../common';
import type { LoanType, LoanStatus } from './enums';

export interface UserLoan {
  id: string;
  loanDisplayName: string;
  loanType: LoanType;
  loanStatus: LoanStatus;
  principalAmount: number;
  remainingAmount: number;
  interestRate: number;
  startDate: string;
  endDate: string;
  company?: Organization;
  organization?: Organization;
}

export interface GetUserLoansRequest {
  abcbankUserId: string;
  page?: number;
  limit?: number;
}

export interface GetUserLoansResponse {
  loans?: UserLoan[];
  pagination?: PaginationInfo;
}

export interface GetUserLoanDetailRequest {
  abcbankUserId: string;
  loanId: string;
}

export interface GetUserLoanDetailResponse {
  loan?: UserLoan;
}

export interface RequestEarlyRepaymentRequest {
  abcbankUserId: string;
  loanId: string;
  amount: number;
}

export interface RequestEarlyRepaymentResponse {
  success?: boolean;
  requestId?: string;
  estimatedCompletionDate?: string;
}

// 신용대출
export interface CreditLoanInfo {
  loanId: string;
  loanType: 'LOAN_TYPE_CREDIT_LOAN';
  creditGrade: string; // 예: "1등급"
  creditScore: number; // 예: 950
}

// 주택담보대출
export interface MortgageLoanInfo {
  loanId: string;
  loanType: 'LOAN_TYPE_MORTGAGE';
  propertyAddress: string; // 예: "서울시 강남구 테헤란로 123"
  propertyValue: number; // 예: 500000000
  ltv: number; // 예: 40 (%)
}

// 전세대출
export interface JeonseLoanInfo {
  loanId: string;
  loanType: 'LOAN_TYPE_JEONSE';
  leaseEndDate: string; // 예: "2025-12-31"
  landlordName: string; // 예: "김철수"
  deposit: number; // 예: 200000000
}

// 자동차대출
export interface AutoLoanInfo {
  loanId: string;
  loanType: 'LOAN_TYPE_AUTO';
  vehicleModel: string; // 예: "현대 아반떼 2024"
  vehicleNumber: string; // 예: "12가 3456"
  vehicleValue: number; // 예: 30000000
}

// 학자금대출
export interface StudentLoanInfo {
  loanId: string;
  loanType: 'LOAN_TYPE_STUDENT';
  schoolName: string; // 예: "서울대학교"
  enrollmentStatus: string; // 예: "재학중"
  graduationDate: string; // 예: "2025-02-28"
}

// 대출 유형별 상세 정보를 담는 타입
// Discriminated Union 패턴을 적용하여 Type safety를 확보함
// loanType에 따라 각 대출 유형에 맞는 필수 필드만 안전하게 접근 가능
export type LoanTypeSpecificInfo =
  | CreditLoanInfo
  | MortgageLoanInfo
  | JeonseLoanInfo
  | AutoLoanInfo
  | StudentLoanInfo;

export type GetLoanTypeSpecificInfoResponse = {
  info?: LoanTypeSpecificInfo;
};
