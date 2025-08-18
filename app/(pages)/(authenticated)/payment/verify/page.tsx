"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useDispatch } from "react-redux";
import { useSearchParams, useRouter } from "next/navigation";
import { AppThunkDispatch } from "@/types/global";
import { activeUserStorage } from "@/slices/storageSlice";
import { Result, Button, Spin, Flex } from "antd";

function PaymentVerificationClient() {
  const dispatch = useDispatch<AppThunkDispatch>();
  const searchParams = useSearchParams();
  const router = useRouter();

  const [status, setStatus] = useState<"loading" | "success" | "error">(
    "loading"
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const userStorageId = searchParams.get("userStorageId");
    const authority = searchParams.get("Authority");

    if (userStorageId && authority) {
      dispatch(
        activeUserStorage({ userStorageId: Number(userStorageId), authority })
      )
        .unwrap()
        .then(() => {
          setStatus("success");
        })
        .catch(() => {
          setStatus("error");
          const message =
            "پرداخت با خطا مواجه شد. لطفا با پشتیبانی تماس بگیرید.";
          setErrorMessage(message);
        });
    } else {
      setStatus("error");
      setErrorMessage("اطلاعات پرداخت در آدرس صفحه یافت نشد.");
    }
  }, [dispatch, searchParams]);

  if (status === "loading") {
    return (
      <Flex align="center" justify="center" style={{ minHeight: "100vh" }}>
        <Spin tip="در حال بررسی اطلاعات پرداخت..." size="large" />
      </Flex>
    );
  }

  return (
    <Result
      status={status}
      title={
        status === "success" ? "پرداخت با موفقیت انجام شد!" : "خطا در پرداخت"
      }
      subTitle={
        status === "success"
          ? "سرویس شما با موفقیت فعال شد و هم اکنون قابل استفاده است."
          : errorMessage
      }
      extra={[
        <Button
          type="primary"
          key="dashboard"
          onClick={() => router.push("/dashboard")}
        >
          بازگشت به داشبورد
        </Button>,
      ]}
    />
  );
}

export default function PaymentVerify() {
  return (
    <section className="bg-white min-h-screen flex items-center justify-center">
      <Suspense fallback={<Spin size="large" />}>
        <PaymentVerificationClient />
      </Suspense>
    </section>
  );
}
