"use client";

import { ReactNode } from "react";
import { Provider } from "react-redux";
import store from "@/app/store";
import { Slide, ToastContainer } from "react-toastify";
import { AntdRegistry } from "@ant-design/nextjs-registry";

export default function ClientWrapper({ children }: { children: ReactNode }) {
  return (
    <Provider store={store}>
      <AntdRegistry>{children}</AntdRegistry>
      <ToastContainer
        hideProgressBar
        rtl
        toastStyle={{
          fontFamily: "Vazirmatn, sans-serif",
          borderRadius: "8px",
          fontSize: "14px",
          display: "inline-flex",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
          minHeight: 0,
          zIndex: 9999,
        }}
        closeButton={false}
        position="top-center"
        transition={Slide}
      />
    </Provider>
  );
}
