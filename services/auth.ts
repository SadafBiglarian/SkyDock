import axios from "axios";
import { userAxios, publiclAxios, adminAxios } from "./axios";
import { IAuthForm, IUserEditForm } from "@/types/auth";

export async function registerUserService(formData: IAuthForm) {
  try {
    const response = await publiclAxios.post(
      "iam/auth/register/user",
      formData
    );
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw error.response?.data ?? "An error occurred";
    }
    throw "An unexpected error occurred";
  }
}

export async function loginUserService(formData: IAuthForm) {
  try {
    const response = await publiclAxios.post("iam/auth/user", formData);
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw error.response?.data ?? "An error occurred";
    }
    throw "An unexpected error occurred";
  }
}

export async function checkTokenService(token: string) {
  try {
    const response = await publiclAxios.post("iam/auth/checkToken", { token });
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw error.response?.data ?? "An error occurred";
    }
    throw "An unexpected error occurred";
  }
}

export async function editUserService(userId: number, formData: IUserEditForm) {
  try {
    const response = await userAxios.post("iam/user/edit", {
      userId,
      ...formData,
    });
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw error.response?.data ?? "An error occurred";
    }
    throw "An unexpected error occurred";
  }
}

export async function loginAdminService(formData: IAuthForm) {
  try {
    const response = await publiclAxios.post("iam/auth/admin", formData);
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw error.response?.data ?? "An error occurred";
    }
    throw "An unexpected error occurred";
  }
}

export async function setUserAvatarService(userID: number, avatar: string) {
  try {
    const response = await userAxios.post("iam/user/Avatar", {
      userID,
      avatar,
    });
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw error.response?.data ?? "An error occurred";
    }
    throw "An unexpected error occurred";
  }
}

export async function getAllUsersService() {
  try {
    const response = await adminAxios.get("iam/user/GetAllUsers");
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw error.response?.data ?? "An error occurred";
    }
    throw "An unexpected error occurred";
  }
}

export async function verifyUserService(token: string, code: string) {
  try {
    const response = await publiclAxios.post(
      `iam/auth/verify/user?token=${token}&code=${code}`
    );
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw error.response?.data ?? "An error occurred";
    }
    throw "An unexpected error occurred";
  }
}
