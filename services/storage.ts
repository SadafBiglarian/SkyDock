import axios from "axios";
import { adminAxios, userAxios } from "./axios";
import { ICreateStorageForm, IStorage } from "@/types/storage";

export async function getStoragesService() {
  try {
    const response = await userAxios.get("storage/StorageType/Get");
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw error.response?.data ?? "An error occurred";
    }
    throw "An unexpected error occurred";
  }
}

export async function buyStorageService(userID: number, storageTypeID: number) {
  try {
    const response = await userAxios.post("storage/UserStorage/Buy", {
      userID,
      storageTypeID,
    });
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw error.response?.data ?? "An error occurred";
    }
    throw "An unexpected error occurred";
  }
}

export async function getUserStoragesService(userId: number) {
  try {
    const response = await userAxios.get(
      `storage/UserStorage/GetUserStorage?id=${userId}`
    );
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw error.response?.data ?? "An error occurred";
    }
    throw "An unexpected error occurred";
  }
}

export async function extendUserStorageTimeService(
  userID: number,
  month: number
) {
  try {
    const response = await userAxios.post("storage/UserStorage/extendtime", {
      userID,
      month,
    });
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw error.response?.data ?? "An error occurred";
    }
    throw "An unexpected error occurred";
  }
}

export async function getUserStorageListService(userId: number) {
  try {
    const response = await userAxios.get(
      `storage/storage/list?userId=${userId}`
    );
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw error.response?.data ?? "An error occurred";
    }
    throw "An unexpected error occurred";
  }
}

export async function getUserStorageUsageService(userId: number) {
  try {
    const response = await userAxios.get(
      `storage/storage/usage?userId=${userId}`
    );
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw error.response?.data ?? "An error occurred";
    }
    throw "An unexpected error occurred";
  }
}

export async function createStorageFolderService(
  userId: number,
  folderName: string
) {
  try {
    const response = await userAxios.post(
      `storage/storage/create-folder?userId=${userId}&folderName=${folderName}`
    );
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw error.response?.data ?? "An error occurred";
    }
    throw "An unexpected error occurred";
  }
}

export async function uploadFileToStorageFolderService(
  userId: number,
  folderName: string,
  formData: FormData
) {
  try {
    const response = await userAxios.post(
      `storage/storage/upload?userId=${userId}&folder=${folderName}`,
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

export async function renameStorageFolderService(
  userId: number,
  oldFolderName: string,
  newFolderName: string
) {
  try {
    const response = await userAxios.post(
      `storage/storage/move-folder?userId=${userId}&oldFolder=${oldFolderName}&newFolder=${newFolderName}`
    );
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw error.response?.data ?? "An error occurred";
    }
    throw "An unexpected error occurred";
  }
}

export async function moveStoregeFileService(
  userId: number,
  oldFolderName: string,
  newFolderName: string,
  fileName: string
) {
  try {
    const response = await userAxios.post(
      `storage/storage/move?userId=${userId}&oldPath=${oldFolderName}/${fileName}&newPath=${newFolderName}/${fileName}`
    );
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw error.response?.data ?? "An error occurred";
    }
    throw "An unexpected error occurred";
  }
}

export async function deleteStorageFolderService(
  userId: number,
  folderName: string
) {
  try {
    const response = await userAxios.delete(
      `storage/storage/delete-folder?userId=${userId}&folderPath=${folderName}`
    );
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw error.response?.data ?? "An error occurred";
    }
    throw "An unexpected error occurred";
  }
}

export async function deleteStorageFileService(
  userId: number,
  fileName: string
) {
  try {
    const response = await userAxios.delete(
      `storage/storage?userId=${userId}&fileName=${fileName}`
    );
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw error.response?.data ?? "An error occurred";
    }
    throw "An unexpected error occurred";
  }
}

export async function downloadUserStorageFileService(
  userId: number,
  folderName: string,
  fileName: string
) {
  try {
    const response = await userAxios.get(
      `storage/storage/download?userId=${userId}&fileName=${folderName}/${fileName}`,
      {
        responseType: "blob",
      }
    );
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw error.response?.data ?? "An error occurred";
    }
    throw "An unexpected error occurred";
  }
}

export async function getAdminStoragesService() {
  try {
    const response = await adminAxios.get("storage/StorageType/Get");
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw error.response?.data ?? "An error occurred";
    }
    throw "An unexpected error occurred";
  }
}

export async function createAdminStorageService(formData: ICreateStorageForm) {
  try {
    const response = await adminAxios.post(
      "storage/StorageType/Create",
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

export async function updateAdminStorageService(formData: IStorage) {
  try {
    const response = await adminAxios.post(
      "storage/StorageType/Update",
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

export async function deleteAdminStorageService(id: number) {
  try {
    const response = await adminAxios.delete(
      `storage/StorageType/delete?id=${id}`
    );
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw error.response?.data ?? "An error occurred";
    }
    throw "An unexpected error occurred";
  }
}
