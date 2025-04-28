import axios from "axios";
import { RUN_STATUS_URL, STAGING_REQUEST_URL, STAGING_OUTPUT_URL } from "./constants"

export const createStagingRequest = async(token: string | null, formData: FormData) => {
    const response = await axios.post(
        STAGING_REQUEST_URL,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            // Authorization: `Bearer ${token}`,
            // 'Content-Type': 'multipart/form-data',
          },
        }
      );
    return response;
}

export const getRunStatus = async(token: string | null, runId: string) => {
    let data = new FormData();
    data.append('run_id', runId);
    const response = await axios.post(
        RUN_STATUS_URL,
        data,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );
    return response
}

export const getStagingOutput = async (token: string | null, runId: string, imageId: string) => {
    let data = new FormData();
    data.append('run_id', runId);
    data.append('input_image_id', imageId);

    const response = await axios.post(
        STAGING_OUTPUT_URL,
        data,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );
    return response

}