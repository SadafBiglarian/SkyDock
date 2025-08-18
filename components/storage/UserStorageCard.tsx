"use client";

import { IUserStorage } from "@/types/storage";
import { dateGregorianToJalali } from "@/utils/global";
import { useRouter } from "next/navigation";
import React from "react";

export default function UserStorageCard({
  userStorage,
}: {
  userStorage: IUserStorage;
}) {
  const router = useRouter();

  return (
    <article
      onClick={() => router.push(`/storagePanel/${userStorage.userStorageID}`)}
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
        hover:shadow-lg hover:border-[#1F6E8C] transition-all cursor-pointer
      "
    >
      <h3 className="font-sans text-xl font-normal text-gray-800 mb-2">
        {userStorage.storageType.title}
      </h3>

      <p className="font-vazir text-2xl font-bold text-gray-900 mb-2">
        {userStorage.storageType.price.toLocaleString("Fa")} تومان
      </p>

      <p className="font-vazir text-lg font-normal text-gray-700 mb-2">
        {userStorage.storageType.capacity} گیگابایت{" "}
        {userStorage.storageType.month} ماهه
      </p>

      <p className="font-vazir text-lg text-gray-600">
        از {dateGregorianToJalali(userStorage.startDate)} تا{" "}
        {dateGregorianToJalali(userStorage.endDate)}
      </p>
    </article>
  );
}
