export interface IStorageState {
  storages: IStorage[];
  userStorage?: IUserStorage;
  userStorageList: IUserStorageFolder[];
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
  totalPrice: number;
  startDate: string;
  endDate: string;
  isActive: boolean;
}

export interface IUserStorageFolder {
  name: string;
  files: string[];
}

export interface IUserStorageUsage {
  sizeInBytes: number;
  sizeInMB: number;
}

export type ICreateStorageForm = Omit<IStorage, "storageTypeID">;
