import axios from "axios";
import { API_URL, userAxios } from "./axios";

export async function saveMediaService(formData: FormData) {
  try {
    const response = await userAxios.post("media/Media/save", formData);
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw error.response?.data ?? "An error occurred";
    }
    throw "An unexpected error occurred";
  }
}

export function getMediaLink(filename: string) {
  return `${API_URL}media/Media/GetMedia?filename=${filename}`;
}
