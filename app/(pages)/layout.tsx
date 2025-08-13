"use client";

import { ReactNode } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../store";
import Loading from "@/components/core/Loading";

export default function MainLayout({ children }: { children: ReactNode }) {
  const isLoading = useSelector((state: RootState) =>
    [
      state.auth.isAuthLoading,
      state.storage.isStorageLoading,
      state.media.isMediaLoading,
    ].some(Boolean)
  );

  return (
    <>
      <Loading isLoading={isLoading} />
      {children}
    </>
  );
}
