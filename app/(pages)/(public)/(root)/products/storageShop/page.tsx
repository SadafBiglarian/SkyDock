"use client";

import StorageShop from "@/components/storageShop/storageShop";
import { checkUserToken } from "@/slices/authSlice";
import { AppThunkDispatch } from "@/types/global";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

export default function Page() {
  const dispatch = useDispatch<AppThunkDispatch>();

  useEffect(() => {
    dispatch(checkUserToken());
  }, [dispatch]);

  return <StorageShop />;
}
