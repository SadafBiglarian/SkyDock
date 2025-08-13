import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { ServiceError } from "../types/global";
import { toast } from "react-toastify";
import { IAuthState, IAuthForm, IUserEditForm } from "@/types/auth";
import {
  checkTokenService,
  editUserService,
  getAllUsersService,
  loginAdminService,
  loginUserService,
  registerUserService,
  setUserAvatarService,
  verifyUserService,
} from "@/services/auth";
import { DEFAULT_ERROR_MESSAGE } from "@/utils/global";
import {
  AUTH_ADMIN_TOKEN_KEY,
  AUTH_USER_TOKEN_KEY,
  getItem,
  removeItem,
  setItem,
} from "@/services/local-storage";

export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (formData: IAuthForm, thunkAPI) => {
    try {
      return await registerUserService(formData);
    } catch (error: unknown) {
      const typedError = error as ServiceError;
      return thunkAPI.rejectWithValue(typedError.message);
    }
  }
);

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (formData: IAuthForm, thunkAPI) => {
    try {
      return await loginUserService(formData);
    } catch (error: unknown) {
      const typedError = error as ServiceError;
      return thunkAPI.rejectWithValue(typedError.message);
    }
  }
);

export const checkUserToken = createAsyncThunk(
  "auth/checkUserToken",
  async (_, thunkAPI) => {
    try {
      const token = getItem(AUTH_USER_TOKEN_KEY);
      if (token) {
        return await checkTokenService(token);
      }
      throw new Error("Token not found");
    } catch (error: unknown) {
      const typedError = error as ServiceError;
      return thunkAPI.rejectWithValue(typedError.message);
    }
  }
);

export const editUser = createAsyncThunk(
  "auth/editUser",
  async (
    { userId, formData }: { userId: number; formData: IUserEditForm },
    thunkAPI
  ) => {
    try {
      return await editUserService(userId, formData);
    } catch (error: unknown) {
      const typedError = error as ServiceError;
      return thunkAPI.rejectWithValue(typedError.message);
    }
  }
);

export const loginAdmin = createAsyncThunk(
  "auth/loginAdmin",
  async (formData: IAuthForm, thunkAPI) => {
    try {
      return await loginAdminService(formData);
    } catch (error: unknown) {
      const typedError = error as ServiceError;
      return thunkAPI.rejectWithValue(typedError.message);
    }
  }
);

export const checkAdminToken = createAsyncThunk(
  "auth/checkAdminToken",
  async (_, thunkAPI) => {
    try {
      const token = getItem(AUTH_ADMIN_TOKEN_KEY);
      if (token) {
        return await checkTokenService(token);
      }
      throw new Error("Token not found");
    } catch (error: unknown) {
      const typedError = error as ServiceError;
      return thunkAPI.rejectWithValue(typedError.message);
    }
  }
);

export const setUserAvatar = createAsyncThunk(
  "auth/setUserAvatar",
  async ({ userID, avatar }: { userID: number; avatar: string }, thunkAPI) => {
    try {
      return await setUserAvatarService(userID, avatar);
    } catch (error: unknown) {
      const typedError = error as ServiceError;
      return thunkAPI.rejectWithValue(typedError.message);
    }
  }
);

export const getAllUsers = createAsyncThunk(
  "auth/getAllUsers",
  async (_, thunkAPI) => {
    try {
      return await getAllUsersService();
    } catch (error: unknown) {
      const typedError = error as ServiceError;
      return thunkAPI.rejectWithValue(typedError.message);
    }
  }
);

export const verifyUser = createAsyncThunk(
  "auth/verifyUser",
  async ({ token, code }: { token: string; code: string }, thunkAPI) => {
    try {
      return await verifyUserService(token, code);
    } catch (error: unknown) {
      const typedError = error as ServiceError;
      return thunkAPI.rejectWithValue(typedError.message);
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    users: [],
    isAuthLoading: false,
  } as IAuthState,
  reducers: {
    logoutUser: (state) => {
      state.user = undefined;
      removeItem(AUTH_USER_TOKEN_KEY);
    },
    logoutAdmin: (state) => {
      state.admin = undefined;
      removeItem(AUTH_ADMIN_TOKEN_KEY);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.isAuthLoading = true;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.isAuthLoading = false;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isAuthLoading = false;
        toast.error(
          action?.payload ? action?.payload?.toString() : DEFAULT_ERROR_MESSAGE
        );
      })
       .addCase(verifyUser.pending, (state) => {
        state.isAuthLoading = true;
      })
      .addCase(verifyUser.fulfilled, (state) => {
        state.isAuthLoading = false;
      })
      .addCase(verifyUser.rejected, (state, action) => {
        state.isAuthLoading = false;
        toast.error(
          action?.payload ? action?.payload?.toString() : DEFAULT_ERROR_MESSAGE
        );
      })
      .addCase(loginUser.pending, (state) => {
        state.isAuthLoading = true;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        setItem(AUTH_USER_TOKEN_KEY, action.payload.token);
        state.isAuthLoading = false;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isAuthLoading = false;
        toast.error(
          action?.payload ? action?.payload?.toString() : DEFAULT_ERROR_MESSAGE
        );
      })
      .addCase(checkUserToken.pending, (state) => {
        state.isAuthLoading = true;
      })
      .addCase(checkUserToken.fulfilled, (state, action) => {
        state.user = { ...action.payload, ...action.payload?.user };
        state.isAuthLoading = false;
      })
      .addCase(checkUserToken.rejected, (state) => {
        state.isAuthLoading = false;
      })
      .addCase(editUser.pending, (state) => {
        state.isAuthLoading = true;
      })
      .addCase(editUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthLoading = false;
        toast.success("اطلاعات شما با موفقیت ثبت شد.");
      })
      .addCase(editUser.rejected, (state, action) => {
        state.isAuthLoading = false;
        toast.error(
          action?.payload ? action?.payload?.toString() : DEFAULT_ERROR_MESSAGE
        );
      })
      .addCase(loginAdmin.pending, (state) => {
        state.isAuthLoading = true;
      })
      .addCase(loginAdmin.fulfilled, (state, action) => {
        setItem(AUTH_ADMIN_TOKEN_KEY, action.payload.token);
        state.isAuthLoading = false;
      })
      .addCase(loginAdmin.rejected, (state, action) => {
        state.isAuthLoading = false;
        toast.error(
          action?.payload ? action?.payload?.toString() : DEFAULT_ERROR_MESSAGE
        );
      })
      .addCase(checkAdminToken.pending, (state) => {
        state.isAuthLoading = true;
      })
      .addCase(checkAdminToken.fulfilled, (state, action) => {
        state.admin = action.payload;
        state.isAuthLoading = false;
      })
      .addCase(checkAdminToken.rejected, (state) => {
        state.isAuthLoading = false;
      })
      .addCase(setUserAvatar.pending, (state) => {
        state.isAuthLoading = true;
      })
      .addCase(setUserAvatar.fulfilled, (state, action) => {
        if (state.user) {
          state.user = { ...state.user, avatar: action.payload };
        }
        state.isAuthLoading = false;
        toast.success("آواتار شما با موفقیت ثبت شد.");
      })
      .addCase(setUserAvatar.rejected, (state, action) => {
        state.isAuthLoading = false;
        toast.error(
          action?.payload ? action?.payload?.toString() : DEFAULT_ERROR_MESSAGE
        );
      })
      .addCase(getAllUsers.pending, (state) => {
        state.isAuthLoading = true;
      })
      .addCase(getAllUsers.fulfilled, (state, action) => {
        state.users = Array.isArray(action.payload) ? action.payload : [];
        state.isAuthLoading = false;
      })
      .addCase(getAllUsers.rejected, (state, action) => {
        state.isAuthLoading = false;
        toast.error(
          action?.payload ? action?.payload?.toString() : DEFAULT_ERROR_MESSAGE
        );
      });
  },
});

export const { logoutUser, logoutAdmin } = authSlice.actions;
export default authSlice.reducer;
