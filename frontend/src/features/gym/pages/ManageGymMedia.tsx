
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ImageIcon, Images, Save, X } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "react-toastify";

import { gymOwnerManageGymMediaRoute } from "@/app/router/gymOwner/gymOwnerManageGymMediaRoute";

import PageContainer from "@/components/common/PageContainer";
import PageHeader from "@/components/common/PageHeader";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { useGetGymById } from "../hooks/useGetGymById";
import { useAddGymMedia } from "../hooks/useAddGymMedia";
import { useUpdateGymMedia } from "../hooks/useUpdateGymMedia";
import { usedeleteGymMedia } from "../hooks/useDeleteGymMedia";

import LogoUpload from "@/components/media/LogoUpload";
import CoverImageUpload from "@/components/media/CoverImageUpload";
import GalleryManager from "@/components/media/GalleryManager";
import FacilityImageManager from "@/components/media/FacilityImageManager";
import VerificationDocumentManager from "@/components/media/VerificationDocumentManager";
import MediaPreview from "@/components/media/MediaPreview";

import type { GymMedia, GymMediaType } from "@/shared/types/gym/GymTypes";

type PendingMedia = {
  logo: File[];
  coverImage: File[];
  gallery: File[];
  facility: File[];
  verificationDocuments: File[];
};

const INITIAL_PENDING_MEDIA: PendingMedia = {
  logo: [],
  coverImage: [],
  gallery: [],
  facility: [],
  verificationDocuments: [],
};

type UploadGroup = {
  key: keyof PendingMedia;
  type: GymMediaType;
  label: string;
};

const UPLOAD_GROUPS: UploadGroup[] = [
  { key: "logo", type: "LOGO", label: "Gym logo" },
  { key: "coverImage", type: "COVER_IMAGE", label: "Cover image" },
  { key: "gallery", type: "GALLERY", label: "Gallery image" },
  { key: "facility", type: "FACILITY", label: "Facility image" },
  {
    key: "verificationDocuments",
    type: "VERIFICATION_DOCUMENT",
    label: "Verification document",
  },
];

interface UploadedMediaSectionProps {
  title: string;
  description: string;
  media: GymMedia[];
  onDelete: (media: GymMedia) => void;
  onUndoDelete: (media: GymMedia) => void;
  pendingDeletions: string[];
}

function UploadedMediaSection({
  title,
  description,
  media,
  onDelete,
  onUndoDelete,
  pendingDeletions,
}: UploadedMediaSectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>

      <CardContent>
        {media.length > 0 ? (
          <div className="space-y-2">
            {media.map((item) => (
              <MediaPreview
                key={item.id}
                media={item}
                onDelete={onDelete}
                onUndoDelete={onUndoDelete}
                isMarkedForDeletion={pendingDeletions.includes(item.id)}
              />
            ))}
          </div>
        ) : (
          <div className="flex h-28 flex-col items-center justify-center rounded-lg border border-dashed bg-muted/20 text-center">
            <ImageIcon className="mb-2 h-6 w-6 text-muted-foreground" />

            <p className="text-sm font-medium">No uploaded media</p>

            <p className="text-xs text-muted-foreground">
              Uploaded files will appear here.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default function ManageGymMedia() {
  const navigate = useNavigate();
  const { gymId } = gymOwnerManageGymMediaRoute.useParams();

  const {
    data: gym,
    isLoading,
    isError,
  } = useGetGymById(gymId);

  const addMediaMutation = useAddGymMedia();
  const updateMediaMutation = useUpdateGymMedia();
  const deleteMediaMutation = usedeleteGymMedia(gymId);

  const [pendingMedia, setPendingMedia] =
    useState<PendingMedia>({ ...INITIAL_PENDING_MEDIA });

  const [pendingDeletions, setPendingDeletions] =
    useState<string[]>([]);

  const [isSaving, setIsSaving] = useState(false);

  const [saveProgress, setSaveProgress] = useState({
    completed: 0,
    total: 0,
    currentAction: "",
  });

  // Clear unsaved changes when switching to another gym.
  useEffect(() => {
    setPendingMedia({ ...INITIAL_PENDING_MEDIA });
    setPendingDeletions([]);
    setSaveProgress({
      completed: 0,
      total: 0,
      currentAction: "",
    });
  }, [gymId]);

  // Parent-controlled file handlers.
  const handleLogoFilesChange = useCallback((files: File[]) => {
    setPendingMedia((previous) => ({
      ...previous,
      logo: files,
    }));
  }, []);

  const handleCoverFilesChange = useCallback((files: File[]) => {
    setPendingMedia((previous) => ({
      ...previous,
      coverImage: files,
    }));
  }, []);

  const handleGalleryFilesChange = useCallback((files: File[]) => {
    setPendingMedia((previous) => ({
      ...previous,
      gallery: files,
    }));
  }, []);

  const handleFacilityFilesChange = useCallback((files: File[]) => {
    setPendingMedia((previous) => ({
      ...previous,
      facility: files,
    }));
  }, []);

  const handleVerificationFilesChange = useCallback(
    (files: File[]) => {
      setPendingMedia((previous) => ({
        ...previous,
        verificationDocuments: files,
      }));
    },
    []
  );

  const handleGoBack = () => {
    navigate({
      to: "/gym-owner/gyms/$gymId",
      params: { gymId },
    });
  };

  // Stage an existing media item for deletion.
  const handleDeleteMedia = (media: GymMedia) => {
    setPendingDeletions((previous) =>
      previous.includes(media.id)
        ? previous
        : [...previous, media.id]
    );
  };

  // Undo a staged deletion.
  const handleUndoDelete = (media: GymMedia) => {
    setPendingDeletions((previous) =>
      previous.filter((id) => id !== media.id)
    );
  };

  const hasPendingUploads = Object.values(pendingMedia).some(
    (files) => files.length > 0
  );

  const hasPendingChanges =
    hasPendingUploads || pendingDeletions.length > 0;

  const pendingUploadCount = Object.values(pendingMedia).reduce(
    (total, files) => total + files.length,
    0
  );

  // Discard all unsaved changes.
  const handleCancelChanges = () => {
    if (isSaving) return;

    setPendingMedia({ ...INITIAL_PENDING_MEDIA });
    setPendingDeletions([]);
    setSaveProgress({
      completed: 0,
      total: 0,
      currentAction: "",
    });
  };

  const removePendingFile = (
    key: keyof PendingMedia,
    file: File
  ) => {
    setPendingMedia((previous) => ({
      ...previous,
      [key]: previous[key].filter(
        (pendingFile) => pendingFile !== file
      ),
    }));
  };

  const completeOperation = () => {
    setSaveProgress((previous) => ({
      ...previous,
      completed: previous.completed + 1,
    }));
  };

  // Save uploads, replacements and deletions sequentially.
  const handleSaveChanges = async () => {
    if (!hasPendingChanges || isSaving || !gym) return;

    setIsSaving(true);

    const totalOperations =
      pendingUploadCount + pendingDeletions.length;

    setSaveProgress({
      completed: 0,
      total: totalOperations,
      currentAction: "Preparing changes...",
    });

    let hasFailure = false;

    try {
      // STEP 1: Upload new files and replace existing logo/cover.
      for (const group of UPLOAD_GROUPS) {
        const files = [...pendingMedia[group.key]];

        for (const file of files) {
          setSaveProgress((previous) => ({
            ...previous,
            currentAction: `Saving ${group.label.toLowerCase()}...`,
          }));

          // Logo and cover are single-record media.
          // Replace the existing record instead of creating a duplicate.
          if (group.key === "logo" || group.key === "coverImage") {
            const existingMedia =
              group.key === "logo"
                ? gym.media?.logo
                : gym.media?.cover_image;

            if (existingMedia) {
              await updateMediaMutation.mutateAsync({
                gym_id: gymId,
                media_id: existingMedia.id,
                file,
              });

              // A replacement supersedes a staged deletion
              // of the same logo/cover record.
              setPendingDeletions((previous) =>
                previous.filter((id) => id !== existingMedia.id)
              );
            } else {
              await addMediaMutation.mutateAsync({
                gym_id: gymId,
                type: group.type,
                file,
              });
            }
          } else {
            // Gallery, facility and verification documents are new records.
            await addMediaMutation.mutateAsync({
              gym_id: gymId,
              type: group.type,
              file,
            });
          }

          // Remove only after the API operation succeeds.
          removePendingFile(group.key, file);
          completeOperation();
        }
      }

      // STEP 2: Process remaining staged deletions.
      // Successfully replaced logo/cover IDs were removed above.
      const deletions = [...pendingDeletions].filter((mediaId) => {
        const replacingLogo =
          pendingMedia.logo.length > 0 &&
          gym.media?.logo?.id === mediaId;

        const replacingCover =
          pendingMedia.coverImage.length > 0 &&
          gym.media?.cover_image?.id === mediaId;

        return !replacingLogo && !replacingCover;
      });

      for (const mediaId of deletions) {
        setSaveProgress((previous) => ({
          ...previous,
          currentAction: "Deleting uploaded media...",
        }));

        await deleteMediaMutation.mutateAsync(mediaId);

        setPendingDeletions((previous) =>
          previous.filter((id) => id !== mediaId)
        );

        completeOperation();
      }

      toast.success("Gym media changes saved successfully.");

      setSaveProgress({
        completed: totalOperations,
        total: totalOperations,
        currentAction: "All changes saved.",
      });
    } catch (error) {
      hasFailure = true;

      console.error("Unable to save gym media changes:", error);

      toast.error(
        "Some changes could not be saved. Your remaining changes are still pending. Please retry."
      );
    } finally {
      setIsSaving(false);

      if (!hasFailure) {
        setSaveProgress((previous) => ({
          ...previous,
          currentAction: "",
        }));
      }
    }
  };

  if (isLoading) {
    return (
      <PageContainer>
        <p className="text-muted-foreground">
          Loading gym media...
        </p>
      </PageContainer>
    );
  }

  if (isError || !gym) {
    return (
      <PageContainer>
        <p className="text-destructive">
          Unable to load gym details. Please try again.
        </p>

        <Button
          variant="outline"
          className="mt-4"
          onClick={handleGoBack}
        >
          Go Back
        </Button>
      </PageContainer>
    );
  }

  // Existing uploaded media from the gym response.
  const logoMedia = gym.media?.logo ? [gym.media.logo] : [];

  const coverMedia = gym.media?.cover_image
    ? [gym.media.cover_image]
    : [];

  const galleryMedia = gym.media?.gallery ?? [];
  const facilityMedia = gym.media?.facility_images ?? [];
  const verificationMedia =
    gym.media?.verification_documents ?? [];

  const progressPercentage =
    saveProgress.total > 0
      ? Math.round(
          (saveProgress.completed / saveProgress.total) * 100
        )
      : 0;

  return (
    <PageContainer>
      {/* Page Header */}
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={handleGoBack}
          disabled={isSaving}
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>

        <PageHeader
          title="Manage Gym Media"
          description="Manage your gym logo, cover image, gallery, facility images and verification documents."
        />
      </div>

      {/* Gym Information */}
      <Card className="mt-6">
        <CardHeader>
          <div className="flex items-center gap-2">
            <ImageIcon className="h-5 w-5 text-muted-foreground" />
            <CardTitle>{gym.name}</CardTitle>
          </div>

          <CardDescription>
            Manage all media associated with this gym.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <p className="text-sm text-muted-foreground">
            {gym.address.city}, {gym.address.state}
          </p>
        </CardContent>
      </Card>

      {/* Upload Media */}
      <div className="mt-8 space-y-4">
        <div>
          <h2 className="text-lg font-semibold">Upload Media</h2>

          <p className="text-sm text-muted-foreground">
            Select, crop and organize your media before saving.
            Your changes will not be uploaded until you click Save Changes.
          </p>
        </div>

        {/* Logo and Cover */}
        <div className="grid gap-6 lg:grid-cols-2">
          <LogoUpload
            files={pendingMedia.logo}
            onFilesChange={handleLogoFilesChange}
          />

          <CoverImageUpload
            files={pendingMedia.coverImage}
            onFilesChange={handleCoverFilesChange}
          />
        </div>

        {/* Gallery and Facility */}
        <div className="grid gap-6 lg:grid-cols-2">
          <GalleryManager
            files={pendingMedia.gallery}
            onFilesChange={handleGalleryFilesChange}
            existingCount={
              galleryMedia.filter(
                (media) => !pendingDeletions.includes(media.id)
              ).length
            }
          />

          <FacilityImageManager
            files={pendingMedia.facility}
            onFilesChange={handleFacilityFilesChange}
          />
        </div>

        {/* Verification Documents */}
        <VerificationDocumentManager
          files={pendingMedia.verificationDocuments}
          onFilesChange={handleVerificationFilesChange}
        />

        {/* Common Save and Cancel Actions */}
        <Card>
          <CardContent className="flex flex-col justify-between gap-4 pt-6 sm:flex-row sm:items-center">
            <div className="min-w-0">
              <p className="text-sm font-medium">
                {hasPendingChanges
                  ? "You have unsaved changes"
                  : "All changes are saved"}
              </p>

              <p className="text-xs text-muted-foreground">
                {hasPendingUploads &&
                  `${pendingUploadCount} file(s) waiting to upload`}

                {hasPendingUploads && pendingDeletions.length > 0
                  ? " · "
                  : ""}

                {pendingDeletions.length > 0 &&
                  `${pendingDeletions.length} file(s) marked for deletion`}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={handleCancelChanges}
                disabled={!hasPendingChanges || isSaving}
              >
                <X className="mr-2 h-4 w-4" />
                Cancel
              </Button>

              <Button
                type="button"
                onClick={handleSaveChanges}
                disabled={!hasPendingChanges || isSaving}
              >
                <Save className="mr-2 h-4 w-4" />
                {isSaving ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </CardContent>

          {/* Save Progress */}
          {isSaving && (
            <CardContent className="space-y-2 pt-0">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{saveProgress.currentAction}</span>
                <span>
                  {saveProgress.completed}/{saveProgress.total}
                </span>
              </div>

              <div
                className="h-2 w-full overflow-hidden rounded-full bg-muted"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progressPercentage}
              >
                <div
                  className="h-full rounded-full bg-primary transition-all"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </CardContent>
          )}
        </Card>
      </div>

      {/* Uploaded Media */}
      <div className="mt-10 space-y-4">
        <div className="flex items-center gap-2">
          <Images className="h-5 w-5 text-muted-foreground" />

          <div>
            <h2 className="text-lg font-semibold">
              Uploaded Media
            </h2>

            <p className="text-sm text-muted-foreground">
              View and manage files already uploaded to your gym.
            </p>
          </div>
        </div>

        {/* Logo and Cover */}
        <div className="grid gap-6 lg:grid-cols-2">
          <UploadedMediaSection
            title="Gym Logo"
            description="Currently uploaded gym logo."
            media={logoMedia}
            onDelete={handleDeleteMedia}
            onUndoDelete={handleUndoDelete}
            pendingDeletions={pendingDeletions}
          />

          <UploadedMediaSection
            title="Cover Image"
            description="Currently uploaded gym cover image."
            media={coverMedia}
            onDelete={handleDeleteMedia}
            onUndoDelete={handleUndoDelete}
            pendingDeletions={pendingDeletions}
          />
        </div>

        {/* Gallery and Facility */}
        <div className="grid gap-6 lg:grid-cols-2">
          <UploadedMediaSection
            title="Gallery Images"
            description={`${galleryMedia.length} uploaded gallery image(s).`}
            media={galleryMedia}
            onDelete={handleDeleteMedia}
            onUndoDelete={handleUndoDelete}
            pendingDeletions={pendingDeletions}
          />

          <UploadedMediaSection
            title="Facility Images"
            description={`${facilityMedia.length} uploaded facility image(s).`}
            media={facilityMedia}
            onDelete={handleDeleteMedia}
            onUndoDelete={handleUndoDelete}
            pendingDeletions={pendingDeletions}
          />
        </div>

        {/* Verification Documents */}
        <UploadedMediaSection
          title="Verification Documents"
          description={`${verificationMedia.length} uploaded verification document(s).`}
          media={verificationMedia}
          onDelete={handleDeleteMedia}
          onUndoDelete={handleUndoDelete}
          pendingDeletions={pendingDeletions}
        />
      </div>
    </PageContainer>
  );
}
