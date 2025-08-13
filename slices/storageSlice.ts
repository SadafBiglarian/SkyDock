import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { ServiceError } from "../types/global";
import { toast } from "react-toastify";
import { DEFAULT_ERROR_MESSAGE } from "@/utils/global";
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

export const getUserStorageList = createAsyncThunk(
  "storage/getUserStorageList",
  async (userId: number, thunkAPI) => {
    try {
      return await getUserStorageListService(userId);
    } catch (error: unknown) {
      const typedError = error as ServiceError;
      return thunkAPI.rejectWithValue(typedError.message);
    }
  }
);

export const getUserStorageUsage = createAsyncThunk(
  "storage/getUserStorageUsage",
  async (userId: number, thunkAPI) => {
    try {
      return await getUserStorageUsageService(userId);
    } catch (error: unknown) {
      const typedError = error as ServiceError;
      return thunkAPI.rejectWithValue(typedError.message);
    }
  }
);

export const createStorageFolder = createAsyncThunk(
  "storage/createStorageFolder",
  async (
    { userId, folderName }: { userId: number; folderName: string },
    thunkAPI
  ) => {
    try {
      await createStorageFolderService(userId, folderName);
      return folderName;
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
      userId,
      folderName,
      formData,
    }: { userId: number; folderName: string; formData: FormData },
    thunkAPI
  ) => {
    try {
      return await uploadFileToStorageFolderService(
        userId,
        folderName,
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
      userId,
      oldFolderName,
      newFolderName,
    }: { userId: number; oldFolderName: string; newFolderName: string },
    thunkAPI
  ) => {
    try {
      await renameStorageFolderService(userId, oldFolderName, newFolderName);
      return { oldFolderName, newFolderName };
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
      userId,
      oldFolderName,
      newFolderName,
      fileName,
    }: {
      userId: number;
      oldFolderName: string;
      newFolderName: string;
      fileName: string;
    },
    thunkAPI
  ) => {
    try {
      await moveStoregeFileService(
        userId,
        oldFolderName,
        newFolderName,
        fileName
      );
      return { oldFolderName, newFolderName, fileName };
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
      userId,
      folderName,
    }: {
      userId: number;
      folderName: string;
    },
    thunkAPI
  ) => {
    try {
      await deleteStorageFolderService(userId, folderName);
      return folderName;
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
      userId,
      fileName,
    }: {
      userId: number;
      fileName: string;
    },
    thunkAPI
  ) => {
    try {
      await deleteStorageFileService(userId, fileName);
      return fileName;
    } catch (error: unknown) {
      const typedError = error as ServiceError;
      return thunkAPI.rejectWithValue(typedError.message);
    }
  }
);

export const downloadUserStorageFile = createAsyncThunk(
  "storage/downloadUserStorageFile",
  async (
    {
      userId,
      folderName,
      fileName,
    }: { userId: number; folderName: string; fileName: string },
    thunkAPI
  ) => {
    try {
      return await downloadUserStorageFileService(userId, folderName, fileName);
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
      await getAdminStoragesService();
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
    userStorageList: [],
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
        toast.success("فضای ذخیره سازی با موفقیت خریداری شد.");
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
        state.userStorage = action.payload;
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
      .addCase(getUserStorageList.pending, (state) => {
        state.isStorageLoading = true;
      })
      .addCase(getUserStorageList.fulfilled, (state, action) => {
        if (Array.isArray(action.payload)) {
          const foldersMap = new Map<string, IUserStorageFolder>();
          action.payload.forEach((path) => {
            if (path.endsWith("/")) {
              const folderName = path.slice(0, -1);
              if (!foldersMap.has(folderName)) {
                foldersMap.set(folderName, { name: folderName, files: [] });
              }
            } else {
              const pathParts = path.split("/");
              const folderName = pathParts[0];
              const fileName = pathParts.slice(1).join("/");
              if (!foldersMap.has(folderName)) {
                foldersMap.set(folderName, { name: folderName, files: [] });
              }
              const folder = foldersMap.get(folderName);
              if (folder) {
                folder.files.push(fileName);
              }
            }
          });
          state.userStorageList = Array.from(foldersMap.values());
        }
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
      .addCase(createStorageFolder.pending, (state) => {
        state.isStorageLoading = true;
      })
      .addCase(createStorageFolder.fulfilled, (state, action) => {
        if (action.payload) {
          state.userStorageList = [
            ...state.userStorageList,
            { name: action.payload, files: [] },
          ];
          toast.success(`پوشه ${action.payload} با موفقیت ایجاد شد.`);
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
          const url = new URL(action.payload?.url);
          const pathParts = url.pathname.split("/").filter((part) => part);
          if (pathParts.length >= 2) {
            const fileName = pathParts[pathParts.length - 1];
            const folderName = pathParts[pathParts.length - 2];
            const targetFolder = state.userStorageList.find(
              (folder) => folder.name === folderName
            );
            if (targetFolder) {
              targetFolder.files.push(fileName);
              toast.success(
                `فایل ${fileName} با موفیقت به پوشه ${folderName} اضافه شد.`
              );
            } else {
              toast.error(DEFAULT_ERROR_MESSAGE);
            }
          } else {
            toast.error(DEFAULT_ERROR_MESSAGE);
          }
        } catch {
          toast.error(DEFAULT_ERROR_MESSAGE);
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
        const { oldFolderName, newFolderName } = action.payload;
        const folderToRename = state.userStorageList.find(
          (folder) => folder.name === oldFolderName
        );
        if (folderToRename) {
          folderToRename.name = newFolderName;
          toast.success(
            `نام پوشه از ${oldFolderName} به ${newFolderName} با موفقیت تغییر یافت.`
          );
        } else {
          toast.error(DEFAULT_ERROR_MESSAGE);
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
        const { oldFolderName, newFolderName, fileName } = action.payload;
        const sourceFolder = state.userStorageList.find(
          (folder) => folder.name === oldFolderName
        );
        const destinationFolder = state.userStorageList.find(
          (folder) => folder.name === newFolderName
        );
        if (sourceFolder && destinationFolder) {
          const fileIndex = sourceFolder.files.indexOf(fileName);
          if (fileIndex > -1) {
            sourceFolder.files.splice(fileIndex, 1);
            destinationFolder.files.push(fileName);
            toast.success(
              `فایل ${fileName} از پوشه ${oldFolderName} به پوشه ${newFolderName} با موفقیت انتقال یافت.`
            );
          } else {
            toast.error(DEFAULT_ERROR_MESSAGE);
          }
        } else {
          if (!sourceFolder) {
            toast.error(DEFAULT_ERROR_MESSAGE);
          }
          if (!destinationFolder) {
            toast.error(DEFAULT_ERROR_MESSAGE);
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
        const folderNameToDelete = action.payload;
        const folderIndex = state.userStorageList.findIndex(
          (folder) => folder.name === folderNameToDelete
        );
        if (folderIndex > -1) {
          state.userStorageList.splice(folderIndex, 1);
          toast.success(`پوشه ${folderNameToDelete} با موفقیت حذف شد.`);
        } else {
          toast.error(DEFAULT_ERROR_MESSAGE);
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
        const fileNameToDelete = action.payload;
        let fileFoundAndDeleted = false;
        for (const folder of state.userStorageList) {
          const fileIndex = folder.files.findIndex(
            (file) => file === fileNameToDelete
          );
          if (fileIndex > -1) {
            folder.files.splice(fileIndex, 1);
            fileFoundAndDeleted = true;
            break;
          }
        }
        if (!fileFoundAndDeleted) {
          toast.error(DEFAULT_ERROR_MESSAGE);
        } else {
          toast.success(`فایل ${fileNameToDelete} با موفقیت حذف شد.`);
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
          toast.success("فضای ذخیره سازی با موفقیت ویرایش ساخته شد.");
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
        toast.success("فضای ذخیره سازی با موفقیت حذف ساخته شد.");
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
