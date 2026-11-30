
import MediaUpload from "./MediaUpload";

interface GalleryManagerProps {
  files: File[];
  onFilesChange: (files: File[]) => void;
  existingCount?: number;
}

export default function GalleryManager({
  files,
  onFilesChange,
  existingCount = 0,
}: GalleryManagerProps) {
  return (
    <MediaUpload
      mediaType="GALLERY"
      title="Gallery Images"
      description="Upload up to 6 images showcasing your gym. You can add, remove and crop individual images."
      files={files}
      onFilesChange={onFilesChange}
      multiple
      cropMode="manual"
      maxFiles={6}
      existingCount={existingCount}
    />
  );
}
