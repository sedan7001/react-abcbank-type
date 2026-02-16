import type { ClientConstructorParams } from '../common';
import type {
  GetUserRequest,
  GetUserResponse,
  UpdateUserRequest,
  UpdateUserResponse,
} from './types';

export class UserClient {
  constructor(private params: ClientConstructorParams) {}

  async GetUser(req: GetUserRequest): Promise<{ data: GetUserResponse }> {
    return this.params.axiosInstance.get('/external/v1/users/me');
  }

  async UpdateUser(
    req: UpdateUserRequest
  ): Promise<{ data: UpdateUserResponse }> {
    return this.params.axiosInstance.put('/external/v1/users/me', req);
  }
}
