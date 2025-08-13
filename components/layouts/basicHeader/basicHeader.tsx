"use client";

import Linkdialog from "@/components/linkdialog/linkdialog";
import Image from "next/image";
import { useState } from "react";
import Sidebar from "../sidebar/sidebar";
import { RootState } from "@/app/store";
import { useDispatch, useSelector } from "react-redux";
import { getUsernameFromEmail } from "@/utils/global";
import { AppThunkDispatch } from "@/types/global";
import { useRouter } from "next/navigation";
import { logoutUser } from "@/slices/authSlice";

export default function BasicHeader() {
  const dispatch = useDispatch<AppThunkDispatch>();
  const router = useRouter();
  const [showDialog, setShowDialog] = useState(false);
  const { user } = useSelector((state: RootState) => state.auth);

  const logout = () => {
    dispatch(logoutUser());
    router.push("/");
  };

  return (
    <div>
      <header className="bg-gradient-to-l z-40  from-[#0C2D42] to-[#1D6B9C] sticky top-0 text-white w-full flex  items-center justify-between md:gap-20  p-2 sm:gap-7">
        <div>
          <Image src="/images/logo.webp" alt={"logo"} width={80} height={80} />
        </div>
        {user && (
          <div className="relative">
            <button
              className="flex gap-1 items-center border-2 border-white rounded-2xl px-6 py-2 cursor-pointer"
              onClick={() => {
                setShowDialog((prev) => !prev);
              }}
            >
              <Image
                alt=""
                src="/images/user-solid.png"
                width={32}
                height={32}
              />
              <p className="text-white text-lg hidden sm:block">
                {user?.firstName || user?.lastName
                  ? `${user?.firstName} ${user.lastName}`
                  : getUsernameFromEmail(user?.email || "")}
              </p>
            </button>
            {showDialog && (
              <Linkdialog
                id={user.id}
                name={
                  user?.firstName || user?.lastName
                    ? `${user?.firstName} ${user.lastName}`
                    : getUsernameFromEmail(user?.email || "")
                }
                role={user.role}
                avatar={user.avatar}
                logout={logout}
              />
            )}
          </div>
        )}
      </header>
      <Sidebar />
    </div>
  );
}
