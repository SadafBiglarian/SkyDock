import { Action, ThunkDispatch } from "@reduxjs/toolkit";
import { RootState } from "@/app/store";

export type AppThunkDispatch = ThunkDispatch<RootState, unknown, Action>;

export type ServiceError = {
  error: string;
  message?: string;
};