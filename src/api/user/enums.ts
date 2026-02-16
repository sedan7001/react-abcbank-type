export const UserStatus = {
  USER_STATUS_UNSPECIFIED: 'USER_STATUS_UNSPECIFIED',
  USER_STATUS_ACTIVE: 'USER_STATUS_ACTIVE',
  USER_STATUS_INACTIVE: 'USER_STATUS_INACTIVE',
  USER_STATUS_SUSPENDED: 'USER_STATUS_SUSPENDED',
  USER_STATUS_DELETED: 'USER_STATUS_DELETED',
} as const;

export type UserStatus = (typeof UserStatus)[keyof typeof UserStatus];

export const UserGender = {
  GENDER_UNSPECIFIED: 'GENDER_UNSPECIFIED',
  GENDER_MALE: 'GENDER_MALE',
  GENDER_FEMALE: 'GENDER_FEMALE',
} as const;

export type UserGender = (typeof UserGender)[keyof typeof UserGender];
