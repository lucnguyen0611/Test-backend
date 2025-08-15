// interface UserBaseI {
//   name: string;
//   email: string;
//   password: string;
//   role: string;
// }
//
// export interface UserI extends UserBaseI {
//   id: number;
// }
//
// // create or update
// export interface UserReqI extends UserBaseI {}
//
// // response
// export interface UserResI extends UserI {}


export enum UserRole {
  BUYER = 'buyer',
  DRIVER = 'driver',
  RESTAURANT_OWNER = 'restaurant_owner',
}

interface UserBaseI {
  name: string;
  email: string;
  phone: number;
  password: string;
  role: UserRole;
}

export interface UserI extends UserBaseI {
  id: number;
}

// create or update
export interface UserReqI extends UserBaseI {}

// response
export interface UserResI extends UserI {}
