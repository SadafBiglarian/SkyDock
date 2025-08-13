"use client";

import { RootState } from "@/app/store";
import { AppThunkDispatch } from "@/types/global";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import StorageCard from "../storage/StorageCard";
import { getStorages } from "@/slices/storageSlice";

export default function StorageShop() {
  const dispatch = useDispatch<AppThunkDispatch>();
  const { storages } = useSelector((state: RootState) => state.storage);

  useEffect(() => {
    dispatch(getStorages());
  }, [dispatch]);

  return (
    <div className="flex flex-col items-center p-8">
      <h1 className="font-vazir text-black text-3xl text-center mb-8">
        {" "}
        💾 فضای ذخیره سازی{" "}
      </h1>
      <hr className="my-6 border-gray-400 border-t-2 w-full max-w-2xl" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8 w-full max-w-6xl">
        {storages.map((storage) => (
          <StorageCard key={storage.storageTypeID} storage={storage} />
        ))}
      </div>
    </div>
  );
}
