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

export async function activeUserStorageService(
  userStorageId: number,
  authority: string
) {
  try {
    const response = await userAxios.post(
      `storage/UserStorage/ActiveStorage?userStorageId=${userStorageId}&authority=${authority}`
    );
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
      `storage/UserStorage/GetUserStorages?userId=${userId}`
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

export async function getUserStorageService(userStorageId: number) {
  try {
    const response = await userAxios.get(
      `storage/UserStorage/GetUserStorage?userStorageId=${userStorageId}`
    );
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw error.response?.data ?? "An error occurred";
    }
    throw "An unexpected error occurred";
  }
}

export async function getUserStorageListService(
  userStorageId: number,
  folderPath: string
) {
  try {
    const response = await userAxios.get(
      `storage/storage/list?userStorageId=${userStorageId}&folder=${folderPath}`
    );
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw error.response?.data ?? "An error occurred";
    }
    throw "An unexpected error occurred";
  }
}

export async function getUserStorageUsageService(userStorageId: number) {
  try {
    const response = await userAxios.get(
      `storage/storage/usage?userStorageId=${userStorageId}`
    );
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw error.response?.data ?? "An error occurred";
    }
    throw "An unexpected error occurred";
  }
}

export async function changeUserStoragePublicPrivateService(
  userStorageId: number
) {
  try {
    const response = await userAxios.post(
      `storage/UserStorage/Public-Private?userStorageId=${userStorageId}`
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
  userStorageId: number,
  folderPath: string
) {
  try {
    const response = await userAxios.post(
      `storage/storage/create-folder?userStorageId=${userStorageId}&folderName=${folderPath}`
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
  userStorageId: number,
  folderPath: string,
  formData: FormData
) {
  try {
    const response = await userAxios.post(
      `storage/storage/upload?userStorageId=${userStorageId}&folder=${folderPath}`,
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
  userStorageId: number,
  oldFolderPath: string,
  newFolderPath: string
) {
  try {
    const response = await userAxios.post(
      `storage/storage/move-folder?userStorageId=${userStorageId}&oldFolder=${oldFolderPath}&newFolder=${newFolderPath}`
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
  userStorageId: number,
  oldFolderPath: string,
  newFolderPath: string,
  fileName: string
) {
  try {
    const response = await userAxios.post(
      `storage/storage/move?userStorageId=${userStorageId}&oldPath=${
        oldFolderPath ? `${oldFolderPath}/` : ""
      }${fileName}&newPath=${newFolderPath}/${fileName}`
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
  userStorageId: number,
  folderPath: string
) {
  try {
    const response = await userAxios.delete(
      `storage/storage/delete-folder?userStorageId=${userStorageId}&folderPath=${folderPath}`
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
  userStorageId: number,
  filePath: string
) {
  try {
    const response = await userAxios.delete(
      `storage/storage?userStorageId=${userStorageId}&fileName=${filePath}`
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
  userStorageId: number,
  filePath: string
) {
  try {
    const response = await userAxios.get(
      `storage/storage/download?userStorageId=${userStorageId}&fileName=${filePath}`,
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

export async function getUserStoragePublicLinkFileService(
  userStorageId: number,
  filePath: string
) {
  try {
    const response = await userAxios.get(
      `storage/storage/Create-Public-Download?userStorageId=${userStorageId}&filelink=${filePath}`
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
