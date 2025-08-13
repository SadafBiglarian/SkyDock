"use client";
import { RootState } from "@/app/store";
import Linkdialog from "@/components/linkdialog/linkdialog";
import { logoutAdmin } from "@/slices/authSlice";
import { AppThunkDispatch } from "@/types/global";
import { getUsernameFromEmail } from "@/utils/global";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function AdminHeader() {
  const { admin } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch<AppThunkDispatch>();
  const router = useRouter();
  const [showDialog, setShowDialog] = useState(false);

  const logout = () => {
    dispatch(logoutAdmin());
    router.push("/");
  };

  return (
    <div>
      <header className="bg-gradient-to-l z-40  from-[#0C2D42] to-[#5B9FC9] sticky top-0 text-white w-full flex  items-center justify-between md:gap-20  p-2 sm:gap-7">
        <div>
          <Image src="/images/logo.webp" alt={"logo"} width={80} height={80} />
        </div>
        {admin && (
          <div className="relative">
            <button
              className="flex cursor-pointer gap-1 items-center text-[#0C344D] border-2 bg-white border-white rounded-2xl px-6 py-2 "
              onClick={() => {
                setShowDialog((prev) => !prev);
              }}
            >
              <Image
                alt=""
                src="/images/user-solid 1(1).png"
                width={32}
                height={32}
              />
              <p className="text-[#0C344D] text-lg hidden sm:block">
                {getUsernameFromEmail(admin?.email || "")}
              </p>
            </button>
            {showDialog && (
              <Linkdialog
                showButton={false}
                id={admin.id}
                name={getUsernameFromEmail(admin?.email || "")}
                role={admin.role}
                logout={logout}
              />
            )}
          </div>
        )}
      </header>
    </div>
  );
}
