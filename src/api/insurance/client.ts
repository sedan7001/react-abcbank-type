import type { ClientConstructorParams } from '../common';
import type {
  GetUserInsurancesRequest,
  GetUserInsurancesResponse,
  GetInsuranceDetailRequest,
  GetInsuranceDetailResponse,
  GetInsuranceClaimsRequest,
  GetInsuranceClaimsResponse,
} from './types';

export class InsuranceClient {
  constructor(private params: ClientConstructorParams) {}

  async GetUserInsurances(
    req: GetUserInsurancesRequest
  ): Promise<{ data: GetUserInsurancesResponse }> {
    return this.params.axiosInstance.get('/external/v1/insurances/me', {
      params: req,
    });
  }

  async GetInsuranceDetail(
    req: GetInsuranceDetailRequest
  ): Promise<{ data: GetInsuranceDetailResponse }> {
    return this.params.axiosInstance.get(
      `/external/v1/insurances/me/${req.insuranceId}`
    );
  }

  async GetInsuranceClaims(
    req: GetInsuranceClaimsRequest
  ): Promise<{ data: GetInsuranceClaimsResponse }> {
    return this.params.axiosInstance.get(
      `/external/v1/insurances/me/${req.insuranceId}/claims`,
      {
        params: { page: req.page, limit: req.limit },
      }
    );
  }
}
