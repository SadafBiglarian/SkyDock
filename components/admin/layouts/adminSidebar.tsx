"use client";
import Link from "next/link";
import { UserOutlined } from "@ant-design/icons";

export default function AdminSidebar() {
  return (
    <div
      className="bg-linear-to-b from-[#0C2D42] to-[#1D6B9C] w-24
    fixed z-20 flex flex-col h-full px-1 gap-4 py-4"
    >
      <Link
        href={"/admin"}
        className="font-vazir w-full text-sm text-white mt-20"
      >
        <div className="flex items-center gap-x-1">
          <UserOutlined />
          <p>کاربران</p>
        </div>
      </Link>
      <Link
        href={"/admin/cloud"}
        className="font-vazir w-full text-sm text-white"
      >
        <p> ☁️ سرور ابری</p>
      </Link>
      <Link
        href={"/admin/storage"}
        className="font-vazir w-full text-sm text-white"
      >
        <p> 💾 فضای ذخیره سازی </p>
      </Link>
    </div>
  );
}
