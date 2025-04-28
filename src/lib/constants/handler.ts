import { HistoryData } from "@/components/gallery/GalleryGrid";
import { User } from "@/store/userSlice";
import axios from "axios";

interface HandlerResponse {
  success: boolean;
  data: User | null;
  errorMessage: string;
}

interface HandlerHistoryResponse {
  success: boolean;
  data: HistoryData[] | null;
  count: number;
  errorMessage: string;
}

export const handleFethUserInfo = async (
  token: string
): Promise<HandlerResponse> => {
  try {
    // const baseurl = import.meta.env.VITE_BASE_URL;

    // console.log(baseurl);

    const response = await axios.get(`https://staging.styly.io/api/profile/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (response.status === 200) {
      const userData = response.data.data;
      return {
        success: true,
        data: userData,
        errorMessage: "",
      };
    } else {
      throw new Error(response.data.message || "Fail to fetch user info.");
    }
  } catch (error: unknown) {
    let errorMessage = "Fail to fetch user info.. Please try again.";
    // Check if error is an AxiosError
    if (axios.isAxiosError(error)) {
      errorMessage = error.response?.data?.message || errorMessage;
    } else if (error instanceof Error) {
      // Handle general Error objects
      errorMessage = error.message || errorMessage;
    }
    return {
      success: false,
      data: null,
      errorMessage: errorMessage,
    };
  }
};

export const handleFetchHistory = async (
  token: string
): Promise<HandlerHistoryResponse> => {
  try {
    // const baseurl = import.meta.env.VITE_BASE_URL;
    const response = await axios.get(
      `https://staging.styly.io/api/load_more_images/`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.status === 200) {
      const historyData = response.data.results;
      const count = response.data.count;
      return {
        success: true,
        data: historyData,
        count: count,
        errorMessage: "",
      };
    } else {
      throw new Error(response.data.message || "Fail to fetch user info.");
    }
  } catch (error: unknown) {
    let errorMessage = "Fail to fetch user info.. Please try again.";
    // Check if error is an AxiosError
    if (axios.isAxiosError(error)) {
      errorMessage = error.response?.data?.message || errorMessage;
    } else if (error instanceof Error) {
      // Handle general Error objects
      errorMessage = error.message || errorMessage;
    }
    return {
      success: false,
      data: null,
      count: 0,
      errorMessage: errorMessage,
    };
  }
};
