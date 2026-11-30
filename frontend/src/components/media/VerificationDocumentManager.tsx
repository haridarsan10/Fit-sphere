
import { useEffect, useState } from "react";
import { FileText, Image as ImageIcon, Trash2, X } from "lucide-react";

import type { ChangeEvent } from "react";

import { Button } from "@/components/ui/button";

interface VerificationDocumentManagerProps {
  files: File[];
  onFilesChange: (files: File[]) => void;
}

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ALLOWED_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
];

export default function VerificationDocumentManager({
  files,
  onFilesChange,
}: VerificationDocumentManagerProps) {
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);

  useEffect(() => {
    const urls = files.map((file) =>
      file.type.startsWith("image/")
        ? URL.createObjectURL(file)
        : ""
    );

    setPreviewUrls(urls);

    return () => {
      urls.forEach((url) => {
        if (url) URL.revokeObjectURL(url);
      });
    };
  }, [files]);

  const handleFileSelect = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files ?? []);

    // Allow selecting the same file again.
    event.target.value = "";

    const validFiles: File[] = [];

    for (const file of selectedFiles) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        alert(`${file.name}: Only PDF, JPG, PNG and WEBP files are allowed.`);
        continue;
      }

      if (file.size > MAX_FILE_SIZE) {
        alert(`${file.name}: File size must not exceed 5 MB.`);
        continue;
      }

      validFiles.push(file);
    }

    if (validFiles.length > 0) {
      onFilesChange([...files, ...validFiles]);
    }
  };

  const handleRemoveFile = (index: number) => {
    onFilesChange(files.filter((_, fileIndex) => fileIndex !== index));
  };

  const handleClearAll = () => {
    onFilesChange([]);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-sm font-semibold">
            Verification Documents
          </h3>

          <p className="text-sm text-muted-foreground">
            Upload business registration, ownership proof or other
            supporting documents. PDF and image formats are supported.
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

      <div className="rounded-lg border border-dashed p-6 text-center">
        <input
          id="verification-documents"
          type="file"
          accept=".pdf,.jpg,.jpeg,.png,.webp"
          multiple
          onChange={handleFileSelect}
          className="hidden"
        />

        <label
          htmlFor="verification-documents"
          className="flex cursor-pointer flex-col items-center gap-2"
        >
          <FileText className="h-8 w-8 text-muted-foreground" />

          <span className="text-sm font-medium">
            Click to upload verification documents
          </span>

          <span className="text-xs text-muted-foreground">
            PDF, JPG, PNG or WEBP · Maximum 5 MB per file
          </span>
        </label>
      </div>

      {files.length > 0 && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {files.map((file, index) => {
            const isImage = file.type.startsWith("image/");

            return (
              <div
                key={`${file.name}-${file.lastModified}-${index}`}
                className="flex items-center gap-3 rounded-lg border p-3"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-md bg-muted">
                  {isImage && previewUrls[index] ? (
                    <img
                      src={previewUrls[index]}
                      alt={file.name}
                      className="h-full w-full object-cover"
                    />
                  ) : isImage ? (
                    <ImageIcon className="h-6 w-6 text-muted-foreground" />
                  ) : (
                    <FileText className="h-6 w-6 text-muted-foreground" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">
                    {file.name}
                  </p>

                  <p className="text-xs text-muted-foreground">
                    {(file.size / (1024 * 1024)).toFixed(2)} MB
                  </p>
                </div>

                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => handleRemoveFile(index)}
                  aria-label={`Remove ${file.name}`}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
