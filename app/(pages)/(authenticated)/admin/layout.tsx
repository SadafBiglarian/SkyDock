"use client";

import AdminHeader from "@/components/admin/layouts/adminHeader/adminHeader";
import AdminSidebar from "@/components/admin/layouts/adminSidebar";
import { checkAdminToken } from "@/slices/authSlice";
import { AppThunkDispatch } from "@/types/global";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const HEADER_HEIGHT = "40px";
  const SIDEBAR_WIDTH = "120px";
  const dispatch = useDispatch<AppThunkDispatch>();
  const router = useRouter();

  useEffect(() => {
    dispatch(checkAdminToken()).then((result) => {
      if (result.meta.requestStatus === "rejected") {
        router.push("/admin/login");
        toast.info("لطفا ابتدا وارد حساب خود شوید.");
      }
    });
  }, [dispatch, router]);

  return (
    <div className="flex h-screen overflow-hidden bg-[#E6EDEF] ">
      <AdminSidebar />
      <div className="flex flex-col flex-1 ">
        <AdminHeader />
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
