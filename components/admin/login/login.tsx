"use client";

import { loginAdmin } from "@/slices/authSlice";
import { IAuthForm } from "@/types/auth";
import { AppThunkDispatch } from "@/types/global";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ChangeEvent, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

export default function Login() {
  const dispatch = useDispatch<AppThunkDispatch>();
  const router = useRouter();
  const [formData, setFormData] = useState<IAuthForm>({
    email: "",
    password: "",
  });

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (formData.email && formData.password) {
      dispatch(loginAdmin(formData)).then((result) => {
        if (result.meta.requestStatus === "fulfilled") {
          toast.success("ورود با موفقیت انجام شد.");
          router.push("/admin");
        }
      });
    }
  }

  return (
    <div
      className="min-h-screen bg-white flex flex-col
         lg:flex-row-reverse items-center justify-center gap-4"
    >
      <Image src="/images/AdminLogin.webp" alt="" width={400} height={700} />

      <div className="flex items-center justify-center">
        <form
          onSubmit={handleSubmit}
          className="flex px-7 font-vazir flex-col justify-center gap-4 rounded-lg lg:h-screen py-4"
        >
          <h2 className="text-[#154F74] text-3xl font-vazir self-center">
            ورود
          </h2>
          <label
            htmlFor="email"
            className="text-username text-right text-xl font-bold max-sm:text-lg"
          >
            <input
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              type="email"
              placeholder="ایمیل خود را وارد کنید"
              className="m-2 p-2 text-gray-500 border-[#178AD0] rounded-2xl border-solid border-2
                   border-loginBorder hover:bg-blue-100 focus:outline-none
                    focus:bg-white h-14 w-72 max-sm:h-10 max-sm:w-60"
            />
          </label>

          <label
            htmlFor="password"
            className="text-username text-right text-xl font-bold max-sm:text-lg"
          >
            <input
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              type="password"
              placeholder="رمز عبور خود را وارد کنید"
              className="m-2 p-2 text-gray-500 border-[#178AD0] rounded-2xl border-solid border-2
                   border-loginBorder hover:bg-blue-100 focus:outline-none
                    focus:bg-white  h-14 w-72 max-sm:h-10 max-sm:w-60"
            />
          </label>
          <button
            type="submit"
            className="flex justify-center items-center self-center rounded-2xl
                border-solid border-2 bg-loginBorder text-[#12812F] w-20 h-10 cursor-pointer"
          >
            تایید
          </button>
        </form>
      </div>
    </div>
  );
}
