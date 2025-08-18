export interface IStorageState {
  storages: IStorage[];
  userStorages: IUserStorage[];
  userStorage?: IUserStorage;
  userStorageFolder: IUserStorageFolder;
  userStorageUsage: IUserStorageUsage;
  isStorageLoading: boolean;
}

export interface IStorage {
  storageTypeID: number;
  title: string;
  capacity: number;
  price: number;
  month: number;
}

export interface IUserStorage {
  userStorageID: number;
  storageTypeID: number;
  storageType: {
    storageTypeID: number;
    title: string;
    capacity: number;
    price: number;
    month: number;
  };
  userID: number;
  startDate: string;
  endDate: string;
  isActive: boolean;
  isPublic: boolean;
}

export interface IUserStorageFolder {
  folderPath: string;
  folders: string[];
  files: string[];
}

export interface IUserStorageUsage {
  sizeInBytes: number;
  sizeInMB: number;
}

export type ICreateStorageForm = Omit<IStorage, "storageTypeID">;
