export interface IAuthState {
  user?: IUser;
  admin?: IAdmin;
  users: IAdminUser[];
  isAuthLoading: boolean;
}

export interface IAuthForm {
  email: string;
  password: string;
}

export type RoleType = "User" | "Admin";

export interface IUser {
  id: number;
  email: string;
  role: RoleType;
  firstName?: string;
  lastName?: string;
  phone?: string;
  nationalID?: string;
  avatar: string;
}

export interface IAdminUser extends Omit<IUser, "id" | "role"> {
  userId: number;
  registerDate: string;
  isActive: boolean;
}

export interface IUserEditForm extends Omit<IUser, "id" | "role" | "avatar"> {
  password: string;
}

export interface IAdmin {
  id: number;
  email: string;
  role: RoleType;
}
