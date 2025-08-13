"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { AppThunkDispatch } from "@/types/global";
import { registerUser, verifyUser } from "@/slices/authSlice";
import { toast } from "react-toastify";

export default function SignupForm() {
  const dispatch = useDispatch<AppThunkDispatch>();
  const router = useRouter();
  const [step, setStep] = useState<"register" | "verify">("register");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  async function handleRegisterSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setIsError(false);

    if (password !== confirmPassword) {
      setMessage("رمز عبور و تکرار آن مطابقت ندارند!");
      setIsError(true);
      return;
    }

    setIsLoading(true);
    dispatch(registerUser({ email, password })).then((result) => {
      setIsLoading(false);
      if (result.meta.requestStatus === "fulfilled") {
        toast.success("کد تایید به ایمیل شما ارسال شد.");
        setToken(result.payload.token);
        setStep("verify");
        setMessage("کد ۶ رقمی ارسال شده به ایمیل خود را وارد کنید.");
        setIsError(false);
      } else {
        const errorMessage =
          result.payload?.message ||
          "خطایی در ثبت نام رخ داد. لطفا دوباره تلاش کنید.";
        setMessage(errorMessage);
        setIsError(true);
      }
    });
  }

  async function handleVerifySubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setIsError(false);

    if (!token || code.length !== 6) {
      setMessage("لطفا یک کد ۶ رقمی معتبر وارد کنید.");
      setIsError(true);
      return;
    }

    setIsLoading(true);
    dispatch(verifyUser({ token, code })).then((result) => {
      setIsLoading(false);
      if (result.meta.requestStatus === "fulfilled") {
        toast.success(
          "حساب کاربری شما با موفقیت تایید شد! حالا می‌توانید وارد شوید."
        );
        router.push("/signin");
      } else {
        const errorMessage =
          result.payload?.message || "کد تایید نامعتبر است یا منقضی شده.";
        setMessage(errorMessage);
        setIsError(true);
      }
    });
  }

  return (
    <div className="min-h-screen bg-white flex flex-col lg:flex-row-reverse items-center justify-center gap-4">
      <Image src="/images/login.webp" alt="" width={400} height={700} />
      <div className="flex items-center justify-center">
        <form
          onSubmit={
            step === "register" ? handleRegisterSubmit : handleVerifySubmit
          }
          className="flex px-7 font-vazir flex-col justify-center gap-4 rounded-lg py-4"
        >
          <h2 className="text-[#154F74] text-3xl font-vazir self-center">
            {step === "register" ? "ثبت نام" : "تایید ایمیل"}
          </h2>

          {message && (
            <div
              className={`p-2 rounded text-center ${
                isError
                  ? "bg-red-100 text-red-700"
                  : "bg-green-100 text-green-700"
              }`}
            >
              {message}
            </div>
          )}

          {step === "register" ? (
            <>
              <label
                htmlFor="email"
                className="text-username text-right text-xl font-bold max-sm:text-lg"
              >
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="ایمیل خود را وارد کنید"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="m-2 p-2 text-black border-[#178AD0] rounded-2xl border-solid border-2 border-loginBorder hover:bg-blue-100 focus:outline-none focus:bg-white h-14 w-72 max-sm:h-10 max-sm:w-60"
                  required
                />
              </label>
              <label
                htmlFor="password"
                className="text-username text-right text-xl font-bold max-sm:text-lg"
              >
                <input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="رمز عبور خود را وارد کنید"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="m-2 p-2 text-black border-[#178AD0] rounded-2xl border-solid border-2 border-loginBorder hover:bg-blue-100 focus:outline-none focus:bg-white h-14 w-72 max-sm:h-10 max-sm:w-60"
                  required
                />
              </label>
              <label
                htmlFor="confirmPassword"
                className="text-username text-right text-xl font-bold max-sm:text-lg"
              >
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  placeholder="تکرار رمز عبور"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="m-2 p-2 text-black border-[#178AD0] rounded-2xl border-solid border-2 border-loginBorder hover:bg-blue-100 focus:outline-none focus:bg-white h-14 w-72 max-sm:h-10 max-sm:w-60"
                  required
                />
              </label>
              <Link
                href="/signin"
                title="اینجا کلیک کنید"
                className="text-gray-500 ps-3"
              >
                آیا حساب کاربری دارید؟
              </Link>
              <button
                type="submit"
                className="flex justify-center items-center self-center rounded-2xl border-solid border-2 bg-loginBorder text-[#12812F] w-20 h-10 cursor-pointer"
                disabled={isLoading}
              >
                {isLoading ? "..." : "ثبت نام"}
              </button>
            </>
          ) : (
            <>
              <label
                htmlFor="code"
                className="text-username text-right text-xl font-bold max-sm:text-lg"
              >
                <input
                  id="code"
                  name="code"
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="m-2 p-2 text-black border-[#178AD0] rounded-2xl border-solid border-2 border-loginBorder hover:bg-blue-100 focus:outline-none focus:bg-white h-14 w-72 max-sm:h-10 max-sm:w-60 text-center tracking-[1em]"
                  required
                  maxLength={6}
                />
              </label>
              <button
                type="submit"
                className="flex justify-center items-center self-center rounded-2xl border-solid border-2 bg-loginBorder text-[#12812F] w-20 h-10 cursor-pointer"
                disabled={isLoading}
              >
                {isLoading ? "..." : "تایید"}
              </button>
            </>
          )}
        </form>
      </div>
    </div>
  );
}
