
import { apiClient } from "@/services/apiClient";
import type { GymMediaType } from "@/shared/types/gym/GymTypes";

export interface UpdateGymMediaInput {
  gym_id: string;
  media_id: string;
  file?: File;
  caption?: string;
  display_order?: number;
}

export const updateGymMedia = async (data: UpdateGymMediaInput) => {
  const formData = new FormData();

  if (data.file) {
    formData.append("file", data.file);
  }

  if (data.caption !== undefined) {
    formData.append("caption", data.caption);
  }

  if (data.display_order !== undefined) {
    formData.append("display_order", String(data.display_order));
  }

  const response = await apiClient.patch(
    `/gymMedia/${data.gym_id}/media/${data.media_id}`,
    formData
  );

  return response.data;
};

export default updateGymMedia;
