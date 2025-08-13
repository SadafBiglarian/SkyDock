"use client";

import { RootState } from "@/app/store";
import { editUser } from "@/slices/authSlice";
import { IUserEditForm } from "@/types/auth";
import { AppThunkDispatch } from "@/types/global";
import { ChangeEvent, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

export default function EditInfo() {
  const dispatch = useDispatch<AppThunkDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const [formData, setFormData] = useState<IUserEditForm>({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    nationalID: "",
    password: "",
  });

  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user?.firstName || "",
        lastName: user?.lastName || "",
        phone: user?.phone || "",
        email: user?.email || "",
        nationalID: user?.nationalID || "",
        password: "",
      });
    }
  }, [user]);

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (user) {
      if (formData.email) {
        dispatch(editUser({ userId: user?.id, formData }));
      } else {
        toast.error("وارد کردن ایمیل الزامی است.");
      }
    }
  }

  return (
    <div className="flex flex-col items-center p-8">
      <h1 className="font-vazir text-black text-3xl text-center mb-8">
        ℹ️ اطلاعات کاربری
      </h1>
      <hr className="my-6 border-gray-400 border-t-2 w-full max-w-2xl mb-10 " />
      <div className="flex flex-col w-full  max-w-2xl">
        <form
          onSubmit={handleSubmit}
          className="flex font-vazir flex-col justify-center  gap-4 rounded-lg "
        >
          <label
            htmlFor="firstName"
            className="text-username text-right text-xl font-bold max-sm:text-lg"
          >
            <p className="text-black mx-2 px-2">نام</p>
            <input
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
              type="text"
              className="mx-2 px-2 text-gray-500 border-[#178AD0] rounded-2xl border-solid border-2
               border-loginBorder hover:bg-blue-100 focus:outline-none
                focus:bg-white h-14 w-72 max-sm:h-10 max-sm:w-60"
            />
          </label>

          <label
            htmlFor="lastName"
            className="text-username text-right text-xl font-bold max-sm:text-lg"
          >
            <p className="text-black mx-2 px-2">نام خانوادگی</p>
            <input
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleInputChange}
              type="text"
              className="mx-2 px-2 text-gray-500 border-[#178AD0] rounded-2xl border-solid border-2
               border-loginBorder hover:bg-blue-100 focus:outline-none
                focus:bg-white h-14 w-72 max-sm:h-10 max-sm:w-60"
            />
          </label>

          <label
            htmlFor="email"
            className="text-username text-right text-xl font-bold max-sm:text-lg"
          >
            <p className="text-black mx-2 px-2"> ایمیل</p>
            <input
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              type="email"
              className="mx-2 px-2 text-gray-500 border-[#178AD0] rounded-2xl border-solid border-2
               border-loginBorder hover:bg-blue-100 focus:outline-none
                focus:bg-white h-14 w-72 max-sm:h-10 max-sm:w-60"
            />
          </label>

          <label
            htmlFor="phone"
            className="text-username text-right text-xl font-bold max-sm:text-lg"
          >
            <p className="text-black mx-2 px-2">شماره تماس</p>

            <input
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              type="tel"
              className="mx-2 px-2 text-gray-500 border-[#178AD0] rounded-2xl border-solid border-2
               border-loginBorder hover:bg-blue-100 focus:outline-none
                focus:bg-white  h-14 w-72 max-sm:h-10 max-sm:w-60 hide-number-spinner"
            />
          </label>

          <label
            htmlFor="nationalID"
            className="text-username text-right text-xl font-bold max-sm:text-lg"
          >
            <p className="text-black mx-2 px-2">کد ملی</p>
            <input
              id="nationalID"
              name="nationalID"
              value={formData.nationalID}
              onChange={handleInputChange}
              type="text"
              className="mx-2 px-2 text-gray-500 border-[#178AD0] rounded-2xl border-solid border-2
               border-loginBorder hover:bg-blue-100 focus:outline-none
                focus:bg-white h-14 w-72 max-sm:h-10 max-sm:w-60"
            />
          </label>

          <label
            htmlFor="password"
            className="text-username text-right text-xl font-bold max-sm:text-lg"
          >
            <p className="text-black mx-2 px-2">رمز عبور</p>
            <input
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              type="password"
              className="mx-2 px-2 text-gray-500 border-[#178AD0] rounded-2xl border-solid border-2
               border-loginBorder hover:bg-blue-100 focus:outline-none
                focus:bg-white  h-14 w-72 max-sm:h-10 max-sm:w-60"
            />
          </label>

          <button
            type="submit"
            className="flex justify-center items-center self-start  mx-4 rounded-2xl
            border-solid border-2 bg-loginBorder text-[#12812F] w-20 h-10 cursor-pointer"
          >
            تایید
          </button>
        </form>
      </div>
    </div>
  );
}
