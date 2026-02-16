import { axiosInstance } from '../common';
import { InsuranceClient } from './client';

export { InsuranceClient } from './client';
export {
  InsuranceType,
  InsuranceStatus,
  PaymentCycle,
  ClaimStatus,
} from './enums';
export type {
  InsuranceType as InsuranceTypeType,
  InsuranceStatus as InsuranceStatusType,
  PaymentCycle as PaymentCycleType,
  ClaimStatus as ClaimStatusType,
} from './enums';
export type {
  InsurancePolicy,
  InsuranceClaim,
  GetUserInsurancesRequest,
  GetUserInsurancesResponse,
  GetInsuranceDetailRequest,
  GetInsuranceDetailResponse,
  GetInsuranceClaimsRequest,
  GetInsuranceClaimsResponse,
} from './types';

export const insuranceClient = new InsuranceClient({ axiosInstance });
