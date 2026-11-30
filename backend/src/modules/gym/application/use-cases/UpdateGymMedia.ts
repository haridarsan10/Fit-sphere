
import type { MediaStorage } from "../services/MediaStorage.js";
import type GymRepository from "../../domain/repositories/GymRepository.js";
import type GymMediaRepository from "../../domain/repositories/GymMediaRepository.js";
import GymMedia from "../../domain/entities/GymMedia.js";
import validateGymMedia from "../validators/validateGymMedia.js";

export type UpdateGymMediaInput = {
  gym_id: string;
  media_id: string;
  ownerId: string;
  file?: Buffer;
  file_name?: string;
  mime_type?: string;
  caption?: string;
  display_order?: number;
};

export default class UpdateGymMedia {
  constructor(
    private mediastorage: MediaStorage,
    private gymRepo: GymRepository,
    private gymMediaRepo: GymMediaRepository
  ) {}

  async execute(data: UpdateGymMediaInput) {
    const gym = await this.gymRepo.findById(data.gym_id);

    if (!gym) {
      throw new Error("Gym not found");
    }

    if (gym.owner_id !== data.ownerId) {
      throw new Error("You are not authorized to access this gym");
    }

    const gymMedia = await this.gymMediaRepo.findById(data.media_id);

    if (!gymMedia) {
      throw new Error("Gym media not found");
    }

    if (gymMedia.gym_id !== data.gym_id) {
      throw new Error("This media does not belong to this gym");
    }

    const hasNewFile = data.file !== undefined;

    let result:
      | Awaited<ReturnType<MediaStorage["upload"]>>
      | undefined;

    // Upload a replacement file only when one is provided.
    if (hasNewFile) {
      if (!data.file_name || !data.mime_type) {
        throw new Error("File name and MIME type are required");
      }

      validateGymMedia(
        gymMedia.type,
        data.mime_type,
        data.file!.length
      );

      const resourceType =
        gymMedia.type === "VERIFICATION_DOCUMENT" ? "raw" : "image";

      result = await this.mediastorage.upload(
        data.file!,
        {
          file_name: data.file_name,
          mime_type: data.mime_type,
        },
        {
          folder: `fitsphere/gyms/${data.gym_id}/${gymMedia.type.toLowerCase()}`,
          resource_type: resourceType,
        }
      );
    }

    let savedMedia;

    try {
      const updatedGymMedia = new GymMedia({
        id: gymMedia.id,
        gym_id: gymMedia.gym_id,
        type: gymMedia.type,

        // Use the new Cloudinary details if replacing the file.
        // Otherwise preserve the existing asset details.
        url: result?.url ?? gymMedia.url,
        public_id: result?.public_id ?? gymMedia.public_id,
        file_name: result ? data.file_name! : gymMedia.file_name,
        mime_type: result ? data.mime_type! : gymMedia.mime_type,
        file_size: result?.file_size ?? gymMedia.file_size,

        caption: data.caption ?? gymMedia.caption,
        display_order: data.display_order ?? gymMedia.display_order,
      });

      savedMedia = await this.gymMediaRepo.update(updatedGymMedia);

      if (!savedMedia) {
        throw new Error("Failed to update gym media");
      }
    } catch (error) {
      // If entity creation or database update fails,
      // clean up the newly uploaded Cloudinary asset.
      if (result) {
        try {
          await this.mediastorage.delete(
            result.public_id,
            result.resource_type
          );
        } catch (cleanupError) {
          console.error(
            "Failed to clean up new Cloudinary asset:",
            cleanupError
          );
        }
      }

      throw error;
    }

    // Delete the old Cloudinary asset only after
    // the database update succeeds.
    if (result && gymMedia.public_id) {
      const oldResourceType =
        gymMedia.type === "VERIFICATION_DOCUMENT" ? "raw" : "image";

      try {
        await this.mediastorage.delete(
          gymMedia.public_id,
          oldResourceType
        );
      } catch (cleanupError) {
        console.error(
          "Failed to delete old Cloudinary asset:",
          cleanupError
        );
      }
    }

    return savedMedia;
  }
}
