"use client";

import BasicHeader from "@/components/layouts/basicHeader/basicHeader";
import Sidebar from "@/components/layouts/sidebar/sidebar";
import { checkUserToken } from "@/slices/authSlice";
import { AppThunkDispatch } from "@/types/global";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const HEADER_HEIGHT = "40px";
  const SIDEBAR_WIDTH = "120px";
  const dispatch = useDispatch<AppThunkDispatch>();
  const router = useRouter();

  useEffect(() => {
    dispatch(checkUserToken()).then((result) => {
      if (result.meta.requestStatus === "rejected") {
        router.push("/");
        toast.info("لطفا ابتدا وارد حساب کاربری خود شوید.")
      }
    });
  }, [dispatch, router]);

  return (
    <div className="flex h-screen overflow-hidden bg-[#E6EDEF] ">
      <Sidebar />
      <div className="flex flex-col flex-1 ">
        <BasicHeader />
        <main
          className="flex-1 p-6 overflow-y-auto hide-scrollbar"
          style={{
            paddingRight: SIDEBAR_WIDTH,
            paddingTop: HEADER_HEIGHT,
          }}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
