import { axiosInstance } from '../common';
import { UserClient } from './client';

export { UserClient } from './client';
export { UserStatus, UserGender } from './enums';
export type {
  UserStatus as UserStatusType,
  UserGender as UserGenderType,
} from './enums';
export type {
  User,
  GetUserRequest,
  GetUserResponse,
  UpdateUserRequest,
  UpdateUserResponse,
} from './types';

export const userClient = new UserClient({ axiosInstance });
