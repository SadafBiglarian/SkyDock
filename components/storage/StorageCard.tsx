"use client";

import { RootState } from "@/app/store";
import { buyStorage } from "@/slices/storageSlice";
import { AppThunkDispatch } from "@/types/global";
import { IStorage } from "@/types/storage";
import React from "react";
import { useDispatch, useSelector } from "react-redux";

export default function StorageCard({ storage }: { storage: IStorage }) {
  const dispatch = useDispatch<AppThunkDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);

  const handleBuyStorage = () => {
    if (user) {
      dispatch(
        buyStorage({ userID: user.id, storageTypeID: storage.storageTypeID })
      ).then((result) => {
        if (result.meta.requestStatus == "fulfilled") {
          if (result.payload?.link) {
            open(result.payload.link);
          }
        }
      });
    }
  };

  return (
    <article
      className="
        bg-white                   
        rounded-lg                 
        border-2 border-solid     
        border-[#0C344D]           
        shadow-md                  
        p-6                        
        flex flex-col items-center 
        text-center                
        w-full max-w-[280px]       
        mx-auto my-4
        hover:shadow-lg hover:border-[#1F6E8C] transition-all 
      "
    >
      <h3 className="font-sans text-xl font-normal text-gray-800 mb-2">
        {storage.title}
      </h3>

      <p className="font-vazir text-2xl font-bold text-gray-900 mb-2">
        {storage.price.toLocaleString("Fa")} تومان
      </p>

      <p className="font-vazir text-lg font-normal text-gray-700">
        {storage.capacity} گیگابایت {storage.month} ماهه
      </p>

      {user && (
        <button
          onClick={handleBuyStorage}
          className="mt-4 px-6 py-2 cursor-pointer bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          خرید
        </button>
      )}
    </article>
  );
}
