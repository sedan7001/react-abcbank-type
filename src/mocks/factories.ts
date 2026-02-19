import type {
  Organization,
  PaginationInfo,
  User,
  GetUserResponse,
  UserLoan,
  GetUserLoansResponse,
  GetUserLoanDetailResponse,
  CreditScore,
  GetUserCreditScoresResponse,
  BankAccount,
  Transaction,
  GetUserBankAccountsResponse,
  GetBankAccountDetailResponse,
  GetBankAccountTransactionsResponse,
  InsurancePolicy,
  InsuranceClaim,
  GetUserInsurancesResponse,
  GetInsuranceDetailResponse,
  GetInsuranceClaimsResponse,
} from '../api';
import {
  UserStatus,
  UserGender,
  LoanType,
  LoanStatus,
  CreditScoreProvider,
  BankAccountType,
  BankAccountStatus,
  TransactionType,
  InsuranceType,
  InsuranceStatus,
  PaymentCycle,
  ClaimStatus,
} from '../api';

// NOTE: 대출 유형별 상세 정보를 담는 타입
type LoanTypeSpecificInfo = {
  loanId: string;
  loanType: string;

  // 신용대출 전용 필드
  creditGrade?: string;
  creditScore?: number;

  // 주택담보대출 전용 필드
  propertyAddress?: string;
  propertyValue?: number;
  ltv?: number;

  // 전세대출 전용 필드
  leaseEndDate?: string;
  landlordName?: string;
  deposit?: number;

  // 자동차대출 전용 필드
  vehicleModel?: string;
  vehicleNumber?: string;
  vehicleValue?: number;

  // 학자금대출 전용 필드
  schoolName?: string;
  enrollmentStatus?: string;
  graduationDate?: string;
};

type GetLoanTypeSpecificInfoResponse = {
  info?: LoanTypeSpecificInfo;
};

export const createOrganization = (
  overrides?: Partial<Organization>
): Organization => ({
  id: 'org-1',
  name: 'ABC뱅크',
  logoUrl: '/logos/abcbank.svg',
  ...overrides,
});

export const createPagination = (
  overrides?: Partial<PaginationInfo>
): PaginationInfo => ({
  currentPage: 1,
  totalPages: 1,
  totalItems: 3,
  itemsPerPage: 10,
  ...overrides,
});

export const createUser = (overrides?: Partial<User>): User => ({
  id: 'user-1',
  email: 'test@abcbank.com',
  name: '홍길동',
  phoneNumber: '010-1234-5678',
  birthDate: '1990-01-01',
  gender: UserGender.GENDER_MALE,
  status: UserStatus.USER_STATUS_ACTIVE,
  createdAt: '2023-01-01T00:00:00Z',
  updatedAt: '2024-01-01T00:00:00Z',
  ...overrides,
});

export const createUserResponse = (
  overrides?: Partial<User>
): GetUserResponse => ({
  user: createUser(overrides),
});

export const createUserLoan = (overrides?: Partial<UserLoan>): UserLoan => ({
  id: 'loan-1',
  loanDisplayName: '직장인 신용대출',
  loanType: LoanType.LOAN_TYPE_CREDIT_LOAN,
  loanStatus: LoanStatus.LOAN_STATUS_ACTIVE,
  principalAmount: 50000000,
  remainingAmount: 35000000,
  interestRate: 4.5,
  startDate: '2024-01-15',
  endDate: '2027-01-15',
  company: createOrganization(),
  organization: createOrganization({ id: 'org-2', name: 'ABC금융' }),
  ...overrides,
});

export const createUserLoansResponse = (
  overrides?: Partial<GetUserLoansResponse>
): GetUserLoansResponse => ({
  loans: [
    createUserLoan({ id: 'loan-1', loanDisplayName: '직장인 신용대출' }),
    createUserLoan({
      id: 'loan-2',
      loanDisplayName: '주택담보대출',
      loanType: LoanType.LOAN_TYPE_MORTGAGE,
      principalAmount: 300000000,
      remainingAmount: 280000000,
      interestRate: 3.2,
    }),
    createUserLoan({
      id: 'loan-3',
      loanDisplayName: '전세자금대출',
      loanType: LoanType.LOAN_TYPE_JEONSE,
      principalAmount: 200000000,
      remainingAmount: 180000000,
      interestRate: 2.8,
    }),
    createUserLoan({
      id: 'loan-4',
      loanDisplayName: '자동차대출',
      loanType: LoanType.LOAN_TYPE_AUTO,
      principalAmount: 30000000,
      remainingAmount: 22000000,
      interestRate: 5.5,
    }),
    createUserLoan({
      id: 'loan-5',
      loanDisplayName: '학자금대출',
      loanType: LoanType.LOAN_TYPE_STUDENT,
      principalAmount: 20000000,
      remainingAmount: 15000000,
      interestRate: 1.7,
    }),
  ],
  pagination: createPagination({ totalItems: 5 }),
  ...overrides,
});

const loanDetailByLoanId: Record<string, Partial<UserLoan>> = {
  'loan-1': {
    loanDisplayName: '직장인 신용대출',
    loanType: LoanType.LOAN_TYPE_CREDIT_LOAN,
    principalAmount: 50000000,
    remainingAmount: 35000000,
    interestRate: 4.5,
  },
  'loan-2': {
    loanDisplayName: '주택담보대출',
    loanType: LoanType.LOAN_TYPE_MORTGAGE,
    principalAmount: 300000000,
    remainingAmount: 280000000,
    interestRate: 3.2,
  },
  'loan-3': {
    loanDisplayName: '전세자금대출',
    loanType: LoanType.LOAN_TYPE_JEONSE,
    principalAmount: 200000000,
    remainingAmount: 180000000,
    interestRate: 2.8,
  },
  'loan-4': {
    loanDisplayName: '자동차대출',
    loanType: LoanType.LOAN_TYPE_AUTO,
    principalAmount: 30000000,
    remainingAmount: 22000000,
    interestRate: 5.5,
  },
  'loan-5': {
    loanDisplayName: '학자금대출',
    loanType: LoanType.LOAN_TYPE_STUDENT,
    principalAmount: 20000000,
    remainingAmount: 15000000,
    interestRate: 1.7,
  },
};

export const createUserLoanDetailResponse = (
  loanId?: string
): GetUserLoanDetailResponse => ({
  loan: createUserLoan({
    id: loanId ?? 'loan-1',
    ...loanDetailByLoanId[loanId ?? 'loan-1'],
  }),
});

export const createCreditScore = (
  overrides?: Partial<CreditScore>
): CreditScore => ({
  id: 'score-1',
  provider: CreditScoreProvider.PROVIDER_KCB,
  score: 850,
  grade: '1등급',
  evaluatedAt: '2024-01-20T09:00:00Z',
  changeAmount: 10,
  previousScore: 840,
  ...overrides,
});

export const createCreditScoresResponse = (
  overrides?: Partial<GetUserCreditScoresResponse>
): GetUserCreditScoresResponse => {
  const latestScore = createCreditScore();
  return {
    creditScores: [
      latestScore,
      createCreditScore({
        id: 'score-2',
        score: 840,
        evaluatedAt: '2024-01-10T09:00:00Z',
      }),
    ],
    latestScore,
    ...overrides,
  };
};

export const createBankAccount = (
  overrides?: Partial<BankAccount>
): BankAccount => ({
  id: 'account-1',
  accountNumber: '123-456-789012',
  accountName: '급여통장',
  accountType: BankAccountType.ACCOUNT_TYPE_CHECKING,
  status: BankAccountStatus.ACCOUNT_STATUS_ACTIVE,
  balance: 5000000,
  availableBalance: 4500000,
  currency: 'KRW',
  bank: createOrganization({
    id: 'bank-1',
    name: 'KB국민은행',
    logoUrl: '/logos/kb.svg',
  }),
  createdAt: '2023-01-01T00:00:00Z',
  updatedAt: '2024-01-01T00:00:00Z',
  ...overrides,
});

export const createTransaction = (
  overrides?: Partial<Transaction>
): Transaction => ({
  id: 'txn-1',
  accountId: 'account-1',
  transactionType: TransactionType.TRANSACTION_TYPE_DEPOSIT,
  amount: 3000000,
  balance: 5000000,
  description: '급여',
  merchantName: '(주)ABC뱅크',
  transactionAt: '2024-01-25T09:00:00Z',
  createdAt: '2024-01-25T09:00:00Z',
  ...overrides,
});

export const createBankAccountsResponse = (
  overrides?: Partial<GetUserBankAccountsResponse>
): GetUserBankAccountsResponse => ({
  accounts: [
    createBankAccount(),
    createBankAccount({
      id: 'account-2',
      accountNumber: '987-654-321098',
      accountName: '저축통장',
      accountType: BankAccountType.ACCOUNT_TYPE_SAVINGS,
      balance: 10000000,
      bank: createOrganization({
        id: 'bank-2',
        name: '신한은행',
        logoUrl: '/logos/shinhan.svg',
      }),
    }),
  ],
  pagination: createPagination({ totalItems: 2 }),
  ...overrides,
});

export const createBankAccountDetailResponse = (
  accountId?: string
): GetBankAccountDetailResponse => ({
  account: createBankAccount({ id: accountId ?? 'account-1' }),
});

export const createBankAccountTransactionsResponse = (
  overrides?: Partial<GetBankAccountTransactionsResponse>
): GetBankAccountTransactionsResponse => ({
  transactions: [
    createTransaction(),
    createTransaction({
      id: 'txn-2',
      transactionType: TransactionType.TRANSACTION_TYPE_WITHDRAWAL,
      amount: -50000,
      balance: 4950000,
      description: '카페',
      merchantName: '스타벅스',
    }),
  ],
  pagination: createPagination({ totalItems: 2 }),
  ...overrides,
});

export const createInsurancePolicy = (
  overrides?: Partial<InsurancePolicy>
): InsurancePolicy => ({
  id: 'insurance-1',
  policyNumber: 'INS-2024-001',
  policyName: '무배당 종합건강보험',
  insuranceType: InsuranceType.INSURANCE_TYPE_HEALTH,
  status: InsuranceStatus.INSURANCE_STATUS_ACTIVE,
  premium: 150000,
  paymentCycle: PaymentCycle.PAYMENT_CYCLE_MONTHLY,
  coverageAmount: 100000000,
  startDate: '2024-01-01',
  endDate: '2044-01-01',
  insurer: createOrganization({
    id: 'insurer-1',
    name: '삼성생명',
    logoUrl: '/logos/samsung.svg',
  }),
  insurerContact: '1588-0000',
  beneficiary: '홍길동',
  createdAt: '2024-01-01T00:00:00Z',
  updatedAt: '2024-01-01T00:00:00Z',
  ...overrides,
});

export const createInsuranceClaim = (
  overrides?: Partial<InsuranceClaim>
): InsuranceClaim => ({
  id: 'claim-1',
  policyId: 'insurance-1',
  claimNumber: 'CLM-2024-001',
  claimType: 'CLAIM_TYPE_MEDICAL',
  claimStatus: ClaimStatus.CLAIM_STATUS_APPROVED,
  claimAmount: 500000,
  approvedAmount: 450000,
  claimDate: '2024-01-15',
  processedDate: '2024-01-20',
  description: '병원 진료비',
  ...overrides,
});

export const createInsurancesResponse = (
  overrides?: Partial<GetUserInsurancesResponse>
): GetUserInsurancesResponse => ({
  insurances: [
    createInsurancePolicy(),
    createInsurancePolicy({
      id: 'insurance-2',
      policyNumber: 'INS-2024-002',
      policyName: '자동차보험',
      insuranceType: InsuranceType.INSURANCE_TYPE_AUTO,
      premium: 80000,
      insurer: createOrganization({
        id: 'insurer-2',
        name: '현대해상',
        logoUrl: '/logos/hyundai.svg',
      }),
    }),
  ],
  pagination: createPagination({ totalItems: 2 }),
  ...overrides,
});

export const createInsuranceDetailResponse = (
  insuranceId?: string
): GetInsuranceDetailResponse => ({
  insurance: createInsurancePolicy({ id: insuranceId ?? 'insurance-1' }),
});

export const createInsuranceClaimsResponse = (
  overrides?: Partial<GetInsuranceClaimsResponse>
): GetInsuranceClaimsResponse => ({
  claims: [
    createInsuranceClaim(),
    createInsuranceClaim({
      id: 'claim-2',
      claimNumber: 'CLM-2024-002',
      claimStatus: ClaimStatus.CLAIM_STATUS_UNDER_REVIEW,
      claimAmount: 200000,
      approvedAmount: undefined,
      processedDate: undefined,
    }),
  ],
  pagination: createPagination({ totalItems: 2 }),
  ...overrides,
});

export const createLoanTypeSpecificInfo = (
  loanId: string,
  loanType: string,
  overrides?: Partial<LoanTypeSpecificInfo>
): LoanTypeSpecificInfo => {
  const base: LoanTypeSpecificInfo = { loanId, loanType };

  switch (loanType) {
    case 'LOAN_TYPE_CREDIT_LOAN':
      return { ...base, creditGrade: '1등급', creditScore: 950, ...overrides };
    case 'LOAN_TYPE_MORTGAGE':
      return {
        ...base,
        propertyAddress: '서울시 강남구 테헤란로 123',
        propertyValue: 500000000,
        ltv: 40,
        ...overrides,
      };
    case 'LOAN_TYPE_JEONSE':
      return {
        ...base,
        leaseEndDate: '2025-12-31',
        landlordName: '김철수',
        deposit: 200000000,
        ...overrides,
      };
    case 'LOAN_TYPE_AUTO':
      return {
        ...base,
        vehicleModel: '현대 아반떼 2024',
        vehicleNumber: '12가 3456',
        vehicleValue: 30000000,
        ...overrides,
      };
    case 'LOAN_TYPE_STUDENT':
      return {
        ...base,
        schoolName: '서울대학교',
        enrollmentStatus: '재학중',
        graduationDate: '2025-02-28',
        ...overrides,
      };
    default:
      return { ...base, ...overrides };
  }
};

export const createLoanTypeSpecificInfoResponse = (
  loanId: string,
  loanType: string
): GetLoanTypeSpecificInfoResponse => ({
  info: createLoanTypeSpecificInfo(loanId, loanType),
});
