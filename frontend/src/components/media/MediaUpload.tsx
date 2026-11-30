
import { useEffect, useRef, useState } from "react";
import { ImagePlus, X, Trash2 } from "lucide-react";
import type { ChangeEvent } from "react";


import { Button } from "@/components/ui/button";
import MediaCropper from "./MediaCropper";
import { toast } from "react-toastify";

interface MediaUploadProps {
  mediaType: "LOGO" | "COVER_IMAGE" | "GALLERY" | "FACILITY";
  title: string;
  description: string;
  files: File[];
  onFilesChange: (files: File[]) => void;
  multiple?: boolean;
  cropMode?: "auto" | "manual" | "none";
  maxFiles?: number;
  existingCount?: number;
}

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

const getAspectRatio = (mediaType: MediaUploadProps["mediaType"]) => {
  switch (mediaType) {
    case "LOGO":
      return 1;
    case "COVER_IMAGE":
      return 16 / 9;
    default:
      return 4 / 3;
  }
};

export default function MediaUpload({
  mediaType,
  title,
  description,
  files,
  onFilesChange,
  multiple = false,
  cropMode = "none",
  maxFiles,
  existingCount = 0,
}: MediaUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [cropIndex, setCropIndex] = useState<number | null>(null);
  const [cropUrl, setCropUrl] = useState<string | null>(null);
  const [cropFile, setCropFile] = useState<File | null>(null);

  const fileLimit =
    maxFiles ?? (mediaType === "GALLERY" ? 6 : undefined);

  const totalCount = existingCount + files.length;

  const remainingSlots =
    fileLimit !== undefined
      ? Math.max(0, fileLimit - totalCount)
      : Infinity;

  const isLimitReached = remainingSlots <= 0;

  // Generate preview URLs for pending files.
  useEffect(() => {
    const urls = files.map((file) => URL.createObjectURL(file));

    setPreviewUrls(urls);

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [files]);

  // Revoke crop URL only when it is replaced or cleared.
  useEffect(() => {
    if (!cropUrl) return;

    return () => URL.revokeObjectURL(cropUrl);
  }, [cropUrl]);

  const closeCropper = () => {
    setCropIndex(null);
    setCropUrl(null);
    setCropFile(null);
  };

  const openCropper = (file: File, index: number | null) => {
    setCropFile(file);
    setCropIndex(index);
    setCropUrl(URL.createObjectURL(file));
  };

  const handleFileSelect = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files ?? []);

    event.target.value = "";

    if (isLimitReached) return;

    const validFiles: File[] = [];

    for (const file of selectedFiles) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        alert(`${file.name}: Only JPG, PNG and WEBP images are allowed.`);
        continue;
      }

      if (file.size > MAX_FILE_SIZE) {
        alert(`${file.name}: Image size must not exceed 5 MB.`);
        continue;
      }

      validFiles.push(file);
    }

    if (validFiles.length === 0) return;

    if (!multiple) {
      const selectedFile = validFiles[0];

      if (cropMode === "auto") {
        // Keep the existing pending file until crop confirmation.
        openCropper(selectedFile, null);
      } else {
        onFilesChange([selectedFile]);
      }

      return;
    }

    const acceptedFiles = validFiles.slice(0, remainingSlots);

    if (validFiles.length > acceptedFiles.length) {
      toast(
        `You can upload only ${fileLimit} images in total.`
      );
    }

    if (acceptedFiles.length > 0) {
      const updatedFiles = [...files, ...acceptedFiles];

      onFilesChange(updatedFiles);

      // Manual cropping is initiated individually from each preview.
    }
  };

  const handleCropConfirm = (croppedFile: File) => {
    if (!cropFile) return;

    if (cropIndex === null) {
      // Logo or cover: add the new file only after crop succeeds.
      onFilesChange([croppedFile]);
    } else {
      // Gallery or facility: replace only the selected pending file.
      const updatedFiles = [...files];
      updatedFiles[cropIndex] = croppedFile;
      onFilesChange(updatedFiles);
    }

    closeCropper();
  };

  const handleCropCancel = () => {
    // Discard a newly selected file when crop is cancelled.
    // Existing pending files remain unchanged.
    closeCropper();
  };

  const handleRemoveFile = (index: number) => {
    const updatedFiles = files.filter(
      (_, fileIndex) => fileIndex !== index
    );

    onFilesChange(updatedFiles);

    if (cropIndex === index) {
      closeCropper();
    } else if (cropIndex !== null && cropIndex > index) {
      setCropIndex(cropIndex - 1);
    }
  };

  const handleClearAll = () => {
    onFilesChange([]);
    closeCropper();
  };

  const openManualCrop = (index: number) => {
    if (cropMode !== "manual" || !files[index]) return;

    openCropper(files[index], index);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-sm font-semibold">{title}</h3>
          <p className="text-sm text-muted-foreground">
            {description}
          </p>
        </div>

        {files.length > 0 && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleClearAll}
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Clear All
          </Button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple={multiple}
        onChange={handleFileSelect}
        className="hidden"
      />

      <div className="flex items-center justify-between">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={isLimitReached}
          onClick={() => inputRef.current?.click()}
        >
          <ImagePlus className="mr-2 h-4 w-4" />
          {files.length > 0 ? "Add More Images" : "Choose Images"}
        </Button>

        <span className="text-xs text-muted-foreground">
          {fileLimit !== undefined
            ? `${totalCount}/${fileLimit} images`
            : `${files.length} selected`}
        </span>
      </div>

      {files.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {files.map((file, index) => (
            <div
              key={`${file.name}-${file.lastModified}-${index}`}
              className="group relative overflow-hidden rounded-lg border"
            >
              <img
                src={previewUrls[index] || ""}
                alt={file.name}
                className="aspect-square w-full object-cover"
              />

              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-black/60 p-2 text-white">
                <span className="max-w-[65%] truncate text-xs">
                  {file.name}
                </span>

                <div className="flex items-center gap-1">
                  {cropMode === "manual" && (
                    <Button
                      type="button"
                      size="sm"
                      variant="secondary"
                      className="h-7 px-2 text-xs"
                      onClick={() => openManualCrop(index)}
                    >
                      Crop
                    </Button>
                  )}

                  <Button
                    type="button"
                    size="icon"
                    variant="destructive"
                    className="h-7 w-7"
                    onClick={() => handleRemoveFile(index)}
                    aria-label={`Remove ${file.name}`}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-10 text-center">
          <ImagePlus className="mb-2 h-8 w-8 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            No images selected yet
          </p>
        </div>
      )}

      <p className="text-xs text-muted-foreground">
        JPG, PNG and WEBP · Maximum 5 MB per image
      </p>

      {cropUrl && cropFile && (
        <MediaCropper
          imageSrc={cropUrl}
          fileName={cropFile.name}
          fileType={cropFile.type}
          aspect={getAspectRatio(mediaType)}
          onConfirm={handleCropConfirm}
          onCancel={handleCropCancel}
        />
      )}
    </div>
  );
}
