import type { Organization, PaginationInfo } from '../common';
import type {
  InsuranceType,
  InsuranceStatus,
  PaymentCycle,
  ClaimStatus,
} from './enums';

export interface InsurancePolicy {
  id: string;
  policyNumber: string;
  policyName: string;
  insuranceType: InsuranceType;
  status: InsuranceStatus;
  premium: number;
  paymentCycle: PaymentCycle;
  coverageAmount: number;
  startDate: string;
  endDate?: string;
  insurer?: Organization;
  insurerContact?: string;
  beneficiary?: string;
  createdAt: string;
  updatedAt: string;
}

export interface InsuranceClaim {
  id: string;
  policyId: string;
  claimNumber: string;
  claimType: string;
  claimStatus: ClaimStatus;
  claimAmount: number;
  approvedAmount?: number;
  claimDate: string;
  processedDate?: string;
  description?: string;
}

export interface GetUserInsurancesRequest {
  abcbankUserId: string;
  page?: number;
  limit?: number;
}

export interface GetUserInsurancesResponse {
  insurances?: InsurancePolicy[];
  pagination?: PaginationInfo;
}

export interface GetInsuranceDetailRequest {
  abcbankUserId: string;
  insuranceId: string;
}

export interface GetInsuranceDetailResponse {
  insurance?: InsurancePolicy;
}

export interface GetInsuranceClaimsRequest {
  abcbankUserId: string;
  insuranceId: string;
  page?: number;
  limit?: number;
}

export interface GetInsuranceClaimsResponse {
  claims?: InsuranceClaim[];
  pagination?: PaginationInfo;
}
