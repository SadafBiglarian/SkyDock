import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { ServiceError } from "../types/global";
import { toast } from "react-toastify";
import { DEFAULT_ERROR_MESSAGE, extractNameFromPath } from "@/utils/global";
import {
  buyStorageService,
  getUserStorageListService,
  getStoragesService,
  getUserStoragesService,
  createStorageFolderService,
  uploadFileToStorageFolderService,
  renameStorageFolderService,
  moveStoregeFileService,
  deleteStorageFolderService,
  deleteStorageFileService,
  getUserStorageUsageService,
  extendUserStorageTimeService,
  downloadUserStorageFileService,
  getAdminStoragesService,
  createAdminStorageService,
  updateAdminStorageService,
  deleteAdminStorageService,
  activeUserStorageService,
  getUserStoragePublicLinkFileService,
  getUserStorageService,
  changeUserStoragePublicPrivateService,
} from "@/services/storage";
import {
  ICreateStorageForm,
  IStorage,
  IStorageState,
  IUserStorageFolder,
} from "@/types/storage";

export const getStorages = createAsyncThunk(
  "storage/getStorages",
  async (_, thunkAPI) => {
    try {
      return await getStoragesService();
    } catch (error: unknown) {
      const typedError = error as ServiceError;
      return thunkAPI.rejectWithValue(typedError.message);
    }
  }
);

export const buyStorage = createAsyncThunk(
  "storage/buyStorage",
  async (
    { userID, storageTypeID }: { userID: number; storageTypeID: number },
    thunkAPI
  ) => {
    try {
      return await buyStorageService(userID, storageTypeID);
    } catch (error: unknown) {
      const typedError = error as ServiceError;
      return thunkAPI.rejectWithValue(typedError.message);
    }
  }
);

export const activeUserStorage = createAsyncThunk(
  "storage/activeUserStorage",
  async (
    { userStorageId, authority }: { userStorageId: number; authority: string },
    thunkAPI
  ) => {
    try {
      return await activeUserStorageService(userStorageId, authority);
    } catch (error: unknown) {
      const typedError = error as ServiceError;
      return thunkAPI.rejectWithValue(typedError.message);
    }
  }
);

export const getUserStorages = createAsyncThunk(
  "storage/getUserStorages",
  async (userId: number, thunkAPI) => {
    try {
      return await getUserStoragesService(userId);
    } catch (error: unknown) {
      const typedError = error as ServiceError;
      return thunkAPI.rejectWithValue(typedError.message);
    }
  }
);

export const extendUserStorageTime = createAsyncThunk(
  "storage/extendUserStorageTime",
  async ({ userID, month }: { userID: number; month: number }, thunkAPI) => {
    try {
      await extendUserStorageTimeService(userID, month);
      return month;
    } catch (error: unknown) {
      const typedError = error as ServiceError;
      return thunkAPI.rejectWithValue(typedError.message);
    }
  }
);

export const getUserStorage = createAsyncThunk(
  "storage/getUserStorage",
  async (userStorageId: number, thunkAPI) => {
    try {
      return await getUserStorageService(userStorageId);
    } catch (error: unknown) {
      const typedError = error as ServiceError;
      return thunkAPI.rejectWithValue(typedError.message);
    }
  }
);

export const getUserStorageList = createAsyncThunk(
  "storage/getUserStorageList",
  async (
    {
      userStorageId,
      folderPath,
    }: { userStorageId: number; folderPath: string },
    thunkAPI
  ) => {
    try {
      const response = await getUserStorageListService(
        userStorageId,
        folderPath
      );
      return { response, folderPath };
    } catch (error: unknown) {
      const typedError = error as ServiceError;
      return thunkAPI.rejectWithValue(typedError.message);
    }
  }
);

export const getUserStorageUsage = createAsyncThunk(
  "storage/getUserStorageUsage",
  async (userStorageId: number, thunkAPI) => {
    try {
      return await getUserStorageUsageService(userStorageId);
    } catch (error: unknown) {
      const typedError = error as ServiceError;
      return thunkAPI.rejectWithValue(typedError.message);
    }
  }
);

export const changeUserStoragePublicPrivate = createAsyncThunk(
  "storage/changeUserStoragePublicPrivate",
  async (userStorageId: number, thunkAPI) => {
    try {
      return await changeUserStoragePublicPrivateService(userStorageId);
    } catch (error: unknown) {
      const typedError = error as ServiceError;
      return thunkAPI.rejectWithValue(typedError.message);
    }
  }
);

export const createStorageFolder = createAsyncThunk(
  "storage/createStorageFolder",
  async (
    {
      userStorageId,
      folderPath,
    }: { userStorageId: number; folderPath: string },
    thunkAPI
  ) => {
    try {
      await createStorageFolderService(userStorageId, folderPath);
      return folderPath;
    } catch (error: unknown) {
      const typedError = error as ServiceError;
      return thunkAPI.rejectWithValue(typedError.message);
    }
  }
);

export const uploadFileToStorageFolder = createAsyncThunk(
  "storage/uploadFileToStorageFolder",
  async (
    {
      userStorageId,
      folderPath,
      formData,
    }: { userStorageId: number; folderPath: string; formData: FormData },
    thunkAPI
  ) => {
    try {
      return await uploadFileToStorageFolderService(
        userStorageId,
        folderPath,
        formData
      );
    } catch (error: unknown) {
      const typedError = error as ServiceError;
      return thunkAPI.rejectWithValue(typedError.message);
    }
  }
);

export const renameStorageFolder = createAsyncThunk(
  "storage/renameStorageFolder",
  async (
    {
      userStorageId,
      oldFolderPath,
      newFolderPath,
    }: { userStorageId: number; oldFolderPath: string; newFolderPath: string },
    thunkAPI
  ) => {
    try {
      await renameStorageFolderService(
        userStorageId,
        oldFolderPath,
        newFolderPath
      );
      return { oldFolderPath, newFolderPath };
    } catch (error: unknown) {
      const typedError = error as ServiceError;
      return thunkAPI.rejectWithValue(typedError.message);
    }
  }
);

export const moveStoregeFile = createAsyncThunk(
  "storage/moveStoregeFile",
  async (
    {
      userStorageId,
      oldFolderPath,
      newFolderPath,
      fileName,
    }: {
      userStorageId: number;
      oldFolderPath: string;
      newFolderPath: string;
      fileName: string;
    },
    thunkAPI
  ) => {
    try {
      await moveStoregeFileService(
        userStorageId,
        oldFolderPath,
        newFolderPath,
        fileName
      );
      return { oldFolderPath, newFolderPath, fileName };
    } catch (error: unknown) {
      const typedError = error as ServiceError;
      return thunkAPI.rejectWithValue(typedError.message);
    }
  }
);

export const deleteStorageFolder = createAsyncThunk(
  "storage/deleteStorageFolder",
  async (
    {
      userStorageId,
      folderPath,
    }: {
      userStorageId: number;
      folderPath: string;
    },
    thunkAPI
  ) => {
    try {
      await deleteStorageFolderService(userStorageId, folderPath);
      return folderPath;
    } catch (error: unknown) {
      const typedError = error as ServiceError;
      return thunkAPI.rejectWithValue(typedError.message);
    }
  }
);

export const deleteStorageFile = createAsyncThunk(
  "storage/deleteStorageFile",
  async (
    {
      userStorageId,
      filePath,
    }: {
      userStorageId: number;
      filePath: string;
    },
    thunkAPI
  ) => {
    try {
      await deleteStorageFileService(userStorageId, filePath);
      return filePath;
    } catch (error: unknown) {
      const typedError = error as ServiceError;
      return thunkAPI.rejectWithValue(typedError.message);
    }
  }
);

export const downloadUserStorageFile = createAsyncThunk(
  "storage/downloadUserStorageFile",
  async (
    { userStorageId, filePath }: { userStorageId: number; filePath: string },
    thunkAPI
  ) => {
    try {
      return await downloadUserStorageFileService(userStorageId, filePath);
    } catch (error: unknown) {
      const typedError = error as ServiceError;
      return thunkAPI.rejectWithValue(typedError.message);
    }
  }
);

export const getUserStoragePublicLinkFile = createAsyncThunk(
  "storage/getUserStoragePublicLinkFile",
  async (
    { userStorageId, filePath }: { userStorageId: number; filePath: string },
    thunkAPI
  ) => {
    try {
      return await getUserStoragePublicLinkFileService(userStorageId, filePath);
    } catch (error: unknown) {
      const typedError = error as ServiceError;
      return thunkAPI.rejectWithValue(typedError.message);
    }
  }
);

export const getAdminStorages = createAsyncThunk(
  "storage/getAdminStorages",
  async (_, thunkAPI) => {
    try {
      return await getAdminStoragesService();
    } catch (error: unknown) {
      const typedError = error as ServiceError;
      return thunkAPI.rejectWithValue(typedError.message);
    }
  }
);

export const createAdminStorage = createAsyncThunk(
  "storage/createAdminStorage",
  async (formData: ICreateStorageForm, thunkAPI) => {
    try {
      return await createAdminStorageService(formData);
    } catch (error: unknown) {
      const typedError = error as ServiceError;
      return thunkAPI.rejectWithValue(typedError.message);
    }
  }
);

export const updateAdminStorage = createAsyncThunk(
  "storage/updateAdminStorage",
  async (formData: IStorage, thunkAPI) => {
    try {
      return await updateAdminStorageService(formData);
    } catch (error: unknown) {
      const typedError = error as ServiceError;
      return thunkAPI.rejectWithValue(typedError.message);
    }
  }
);

export const deleteAdminStorage = createAsyncThunk(
  "storage/deleteAdminStorage",
  async (id: number, thunkAPI) => {
    try {
      await deleteAdminStorageService(id);
      return id;
    } catch (error: unknown) {
      const typedError = error as ServiceError;
      return thunkAPI.rejectWithValue(typedError.message);
    }
  }
);

const storageSlice = createSlice({
  name: "storage",
  initialState: {
    storages: [],
    userStorages: [],
    userStorageFolder: {
      folderPath: "",
      folders: [],
      files: [],
    },
    userStorageUsage: {
      sizeInBytes: 0,
      sizeInMB: 0,
    },
    isStorageLoading: false,
  } as IStorageState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getStorages.pending, (state) => {
        state.isStorageLoading = true;
      })
      .addCase(getStorages.fulfilled, (state, action) => {
        state.storages = Array.isArray(action.payload) ? action.payload : [];
        state.isStorageLoading = false;
      })
      .addCase(getStorages.rejected, (state, action) => {
        state.isStorageLoading = false;
        toast.error(
          action?.payload ? action?.payload?.toString() : DEFAULT_ERROR_MESSAGE
        );
      })
      .addCase(buyStorage.pending, (state) => {
        state.isStorageLoading = true;
      })
      .addCase(buyStorage.fulfilled, (state) => {
        state.isStorageLoading = false;
      })
      .addCase(buyStorage.rejected, (state, action) => {
        state.isStorageLoading = false;
        toast.error(
          action?.payload ? action?.payload?.toString() : DEFAULT_ERROR_MESSAGE
        );
      })
      .addCase(getUserStorages.pending, (state) => {
        state.isStorageLoading = true;
      })
      .addCase(getUserStorages.fulfilled, (state, action) => {
        state.userStorages = Array.isArray(action.payload)
          ? action.payload
          : [];
        state.isStorageLoading = false;
      })
      .addCase(getUserStorages.rejected, (state, action) => {
        state.isStorageLoading = false;
        toast.error(
          action?.payload ? action?.payload?.toString() : DEFAULT_ERROR_MESSAGE
        );
      })
      .addCase(extendUserStorageTime.pending, (state) => {
        state.isStorageLoading = true;
      })
      .addCase(extendUserStorageTime.fulfilled, (state, action) => {
        state.isStorageLoading = false;
        toast.success(
          `اشتراک فضای ذخیره سازی شما به مدت ${action.payload} ماه تمدید شد.`
        );
      })
      .addCase(extendUserStorageTime.rejected, (state, action) => {
        state.isStorageLoading = false;
        toast.error(
          action?.payload ? action?.payload?.toString() : DEFAULT_ERROR_MESSAGE
        );
      })
      .addCase(getUserStorage.pending, (state) => {
        state.isStorageLoading = true;
      })
      .addCase(getUserStorage.fulfilled, (state, action) => {
        state.userStorage = action.payload;
        state.isStorageLoading = false;
      })
      .addCase(getUserStorage.rejected, (state, action) => {
        state.isStorageLoading = false;
        toast.error(
          action?.payload ? action?.payload?.toString() : DEFAULT_ERROR_MESSAGE
        );
      })
      .addCase(getUserStorageList.pending, (state) => {
        state.isStorageLoading = true;
      })
      .addCase(getUserStorageList.fulfilled, (state, action) => {
        const { folderPath, response } = action.payload;
        const folders = response.item1.map(extractNameFromPath);
        const files = response.item2.map(extractNameFromPath);
        const newFolderContents: IUserStorageFolder = {
          folderPath,
          folders,
          files,
        };
        state.userStorageFolder = newFolderContents;
        state.isStorageLoading = false;
      })
      .addCase(getUserStorageList.rejected, (state, action) => {
        state.isStorageLoading = false;
        toast.error(
          action?.payload ? action?.payload?.toString() : DEFAULT_ERROR_MESSAGE
        );
      })
      .addCase(getUserStorageUsage.pending, (state) => {
        state.isStorageLoading = true;
      })
      .addCase(getUserStorageUsage.fulfilled, (state, action) => {
        if (action.payload?.sizeInBytes) {
          state.userStorageUsage.sizeInBytes = action.payload.sizeInBytes;
        }
        if (action.payload?.sizeInMB) {
          state.userStorageUsage.sizeInMB = action.payload.sizeInMB;
        }
        state.isStorageLoading = false;
      })
      .addCase(getUserStorageUsage.rejected, (state, action) => {
        state.isStorageLoading = false;
        toast.error(
          action?.payload ? action?.payload?.toString() : DEFAULT_ERROR_MESSAGE
        );
      })
      .addCase(changeUserStoragePublicPrivate.pending, (state) => {
        state.isStorageLoading = true;
      })
      .addCase(changeUserStoragePublicPrivate.fulfilled, (state) => {
        if (state.userStorage) {
          state.userStorage.isPublic = !state.userStorage.isPublic;
        }
        state.isStorageLoading = false;
      })
      .addCase(changeUserStoragePublicPrivate.rejected, (state, action) => {
        state.isStorageLoading = false;
        toast.error(
          action?.payload ? action?.payload?.toString() : DEFAULT_ERROR_MESSAGE
        );
      })
      .addCase(createStorageFolder.pending, (state) => {
        state.isStorageLoading = true;
      })
      .addCase(createStorageFolder.fulfilled, (state, action) => {
        if (action.payload && state.userStorageFolder) {
          const newFolderPath = action.payload;
          const newFolderName = newFolderPath.split("/").pop() || "";
          const pathParts = newFolderPath.split("/");
          pathParts.pop();
          const parentPath = pathParts.join("/");
          if (state.userStorageFolder.folderPath === parentPath) {
            if (!state.userStorageFolder.folders.includes(newFolderName)) {
              state.userStorageFolder.folders.push(newFolderName);
              toast.success(`پوشه ${newFolderName} با موفقیت ایجاد شد.`);
            }
          }
        }
        state.isStorageLoading = false;
      })
      .addCase(createStorageFolder.rejected, (state, action) => {
        state.isStorageLoading = false;
        toast.error(
          action?.payload ? action?.payload?.toString() : DEFAULT_ERROR_MESSAGE
        );
      })
      .addCase(uploadFileToStorageFolder.pending, (state) => {
        state.isStorageLoading = true;
      })
      .addCase(uploadFileToStorageFolder.fulfilled, (state, action) => {
        try {
          if (action.payload?.url && state.userStorageFolder) {
            const url = new URL(action.payload.url);
            const encodedPathParts = url.pathname
              .split("/")
              .filter((part) => part)
              .slice(1);
            const decodedPathParts = encodedPathParts.map((part) =>
              decodeURIComponent(part)
            );
            const fileName = decodedPathParts.pop() || "";
            const parentPath = decodedPathParts.join("/");
            if (fileName && state.userStorageFolder.folderPath === parentPath) {
              if (!state.userStorageFolder.files.includes(fileName)) {
                state.userStorageFolder.files.push(fileName);
                toast.success(`فایل ${fileName} با موفقیت آپلود شد.`);
              }
            }
          }
        } catch {
          toast.error("خطایی در به‌روزرسانی لیست فایل‌ها رخ داد.");
        }
        state.isStorageLoading = false;
      })
      .addCase(uploadFileToStorageFolder.rejected, (state, action) => {
        state.isStorageLoading = false;
        toast.error(
          action?.payload ? action?.payload?.toString() : DEFAULT_ERROR_MESSAGE
        );
      })
      .addCase(renameStorageFolder.pending, (state) => {
        state.isStorageLoading = true;
      })
      .addCase(renameStorageFolder.fulfilled, (state, action) => {
        if (action.payload && state.userStorageFolder) {
          const { oldFolderPath, newFolderPath } = action.payload;
          const oldPathParts = oldFolderPath.split("/");
          const oldFolderName = oldPathParts.pop() || "";
          const parentPath = oldPathParts.join("/");
          if (state.userStorageFolder.folderPath === parentPath) {
            const newFolderName = newFolderPath.split("/").pop() || "";
            const folderIndex =
              state.userStorageFolder.folders.indexOf(oldFolderName);
            if (folderIndex > -1) {
              state.userStorageFolder.folders[folderIndex] = newFolderName;
              toast.success(
                `نام پوشه با موفقیت به ${newFolderName} تغییر یافت.`
              );
            }
          }
        }
        state.isStorageLoading = false;
      })
      .addCase(renameStorageFolder.rejected, (state, action) => {
        state.isStorageLoading = false;
        toast.error(
          action?.payload ? action?.payload?.toString() : DEFAULT_ERROR_MESSAGE
        );
      })
      .addCase(moveStoregeFile.pending, (state) => {
        state.isStorageLoading = true;
      })
      .addCase(moveStoregeFile.fulfilled, (state, action) => {
        if (action.payload && state.userStorageFolder) {
          const { oldFolderPath, newFolderPath, fileName } = action.payload;
          let updateOccurred = false;
          if (state.userStorageFolder.folderPath === oldFolderPath) {
            const fileIndex = state.userStorageFolder.files.indexOf(fileName);
            if (fileIndex > -1) {
              state.userStorageFolder.files.splice(fileIndex, 1);
              updateOccurred = true;
            }
          } else if (state.userStorageFolder.folderPath === newFolderPath) {
            if (!state.userStorageFolder.files.includes(fileName)) {
              state.userStorageFolder.files.push(fileName);
              updateOccurred = true;
            }
          }
          if (updateOccurred) {
            toast.success(`فایل ${fileName} با موفقیت انتقال یافت.`);
          }
        }
        state.isStorageLoading = false;
      })
      .addCase(moveStoregeFile.rejected, (state, action) => {
        state.isStorageLoading = false;
        toast.error(
          action?.payload ? action?.payload?.toString() : DEFAULT_ERROR_MESSAGE
        );
      })
      .addCase(deleteStorageFolder.pending, (state) => {
        state.isStorageLoading = true;
      })
      .addCase(deleteStorageFolder.fulfilled, (state, action) => {
        if (action.payload && state.userStorageFolder) {
          const deletedFolderPath = action.payload;
          const pathParts = deletedFolderPath.split("/");
          const folderNameToDelete = pathParts.pop() || "";
          const parentPath = pathParts.join("/");
          if (state.userStorageFolder.folderPath === parentPath) {
            const folderIndex =
              state.userStorageFolder.folders.indexOf(folderNameToDelete);
            if (folderIndex > -1) {
              state.userStorageFolder.folders.splice(folderIndex, 1);
              toast.success(`پوشه ${folderNameToDelete} با موفقیت حذف شد.`);
            }
          }
        }
        state.isStorageLoading = false;
      })
      .addCase(deleteStorageFolder.rejected, (state, action) => {
        state.isStorageLoading = false;
        toast.error(
          action?.payload ? action?.payload?.toString() : DEFAULT_ERROR_MESSAGE
        );
      })
      .addCase(deleteStorageFile.pending, (state) => {
        state.isStorageLoading = true;
      })
      .addCase(deleteStorageFile.fulfilled, (state, action) => {
        if (action.payload && state.userStorageFolder) {
          const deletedFilePath = action.payload;
          const pathParts = deletedFilePath.split("/");
          const fileNameToDelete = pathParts.pop() || "";
          const parentPath = pathParts.join("/");
          if (state.userStorageFolder.folderPath === parentPath) {
            const fileIndex =
              state.userStorageFolder.files.indexOf(fileNameToDelete);
            if (fileIndex > -1) {
              state.userStorageFolder.files.splice(fileIndex, 1);
              toast.success(`فایل ${fileNameToDelete} با موفقیت حذف شد.`);
            }
          }
        }
        state.isStorageLoading = false;
      })
      .addCase(deleteStorageFile.rejected, (state, action) => {
        state.isStorageLoading = false;
        toast.error(
          action?.payload ? action?.payload?.toString() : DEFAULT_ERROR_MESSAGE
        );
      })
      .addCase(downloadUserStorageFile.pending, (state) => {
        state.isStorageLoading = true;
      })
      .addCase(downloadUserStorageFile.fulfilled, (state) => {
        state.isStorageLoading = false;
      })
      .addCase(downloadUserStorageFile.rejected, (state, action) => {
        state.isStorageLoading = false;
        toast.error(
          action?.payload ? action?.payload?.toString() : DEFAULT_ERROR_MESSAGE
        );
      })
      .addCase(getUserStoragePublicLinkFile.pending, (state) => {
        state.isStorageLoading = true;
      })
      .addCase(getUserStoragePublicLinkFile.fulfilled, (state) => {
        state.isStorageLoading = false;
      })
      .addCase(getUserStoragePublicLinkFile.rejected, (state, action) => {
        state.isStorageLoading = false;
        toast.error(
          action?.payload ? action?.payload?.toString() : DEFAULT_ERROR_MESSAGE
        );
      })
      .addCase(getAdminStorages.pending, (state) => {
        state.isStorageLoading = true;
      })
      .addCase(getAdminStorages.fulfilled, (state, action) => {
        state.storages = Array.isArray(action.payload) ? action.payload : [];
        state.isStorageLoading = false;
      })
      .addCase(getAdminStorages.rejected, (state, action) => {
        state.isStorageLoading = false;
        toast.error(
          action?.payload ? action?.payload?.toString() : DEFAULT_ERROR_MESSAGE
        );
      })
      .addCase(createAdminStorage.pending, (state) => {
        state.isStorageLoading = true;
      })
      .addCase(createAdminStorage.fulfilled, (state, action) => {
        if (action.payload) {
          state.storages = [...state.storages, action.payload];
          toast.success("فضای ذخیره سازی با موفقیت ساخته شد.");
        }
        state.isStorageLoading = false;
      })
      .addCase(createAdminStorage.rejected, (state, action) => {
        state.isStorageLoading = false;
        toast.error(
          action?.payload ? action?.payload?.toString() : DEFAULT_ERROR_MESSAGE
        );
      })
      .addCase(updateAdminStorage.pending, (state) => {
        state.isStorageLoading = true;
      })
      .addCase(updateAdminStorage.fulfilled, (state, action) => {
        if (action.payload) {
          state.storages = state.storages.map((storage) =>
            storage.storageTypeID === action.payload.storageTypeID
              ? action.payload
              : storage
          );
          toast.success("فضای ذخیره سازی با موفقیت ویرایش شد.");
        }
        state.isStorageLoading = false;
      })
      .addCase(updateAdminStorage.rejected, (state, action) => {
        state.isStorageLoading = false;
        toast.error(
          action?.payload ? action?.payload?.toString() : DEFAULT_ERROR_MESSAGE
        );
      })
      .addCase(deleteAdminStorage.pending, (state) => {
        state.isStorageLoading = true;
      })
      .addCase(deleteAdminStorage.fulfilled, (state, action) => {
        state.storages = state.storages.filter(
          (storage) => storage.storageTypeID !== action.payload
        );
        toast.success("فضای ذخیره سازی با موفقیت حذف شد.");
        state.isStorageLoading = false;
      })
      .addCase(deleteAdminStorage.rejected, (state, action) => {
        state.isStorageLoading = false;
        toast.error(
          action?.payload ? action?.payload?.toString() : DEFAULT_ERROR_MESSAGE
        );
      });
  },
});

export default storageSlice.reducer;
