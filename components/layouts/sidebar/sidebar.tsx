"use client";
import Image from "next/image";
import Link from "next/link";

export default function Sidebar() {
  return (
    <div
      className="bg-linear-to-b from-[#0C2D42] to-[#1D6B9C] w-24
    fixed z-20 flex flex-col h-full px-1 gap-4 py-4"
    >
      <Link href={"/"} className="text-lg text-white font-vazir flex gap-1 items-center">
        <Image alt="" width={20} height={20} src="/images/house-solid.svg" />
        <p>خانه</p>
      </Link>
      <Link href={"/dashboard"} className="text-lg text-white font-vazir flex gap-1 items-center">
        {" "}
        <Image alt="" width={20} height={20} src="/images/shopping.svg" />
        <p>پنل کاربری</p>
      </Link>{" "}
      <Link
        href={"/cloudShop"}
        className="font-vazir w-full text-sm text-white"
      >
        <p> ☁️ سرور ابری</p>
      </Link>
      <Link
        href={"/storageShop"}
        className="font-vazir w-full text-sm text-white"
      >
        <p> 💾 فضای ذخیره سازی </p>
      </Link>
    </div>
  );
}
