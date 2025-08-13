import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { ServiceError } from "../types/global";
import { toast } from "react-toastify";
import { DEFAULT_ERROR_MESSAGE } from "@/utils/global";
import { saveMediaService } from "@/services/media";
import { IMediaState } from "@/types/media";

export const saveMedia = createAsyncThunk(
  "media/saveMedia",
  async (formData: FormData, thunkAPI) => {
    try {
      return await saveMediaService(formData);
    } catch (error: unknown) {
      const typedError = error as ServiceError;
      return thunkAPI.rejectWithValue(typedError.message);
    }
  }
);

const mediaSlice = createSlice({
  name: "media",
  initialState: {
    isMediaLoading: false,
  } as IMediaState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(saveMedia.pending, (state) => {
        state.isMediaLoading = true;
      })
      .addCase(saveMedia.fulfilled, (state) => {
        state.isMediaLoading = false;
      })
      .addCase(saveMedia.rejected, (state, action) => {
        state.isMediaLoading = false;
        toast.error(
          action?.payload ? action?.payload?.toString() : DEFAULT_ERROR_MESSAGE
        );
      });
  },
});

export default mediaSlice.reducer;
