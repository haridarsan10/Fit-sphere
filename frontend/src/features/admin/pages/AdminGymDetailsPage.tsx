
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  Building2,
  MapPin,
  Phone,
  Mail,
  Globe,
  Camera,
  Play,
  CalendarDays,
  Users,
  Dumbbell,
  Clock,
  Image as ImageIcon,
  FileText,
  CheckCircle,
  XCircle,
} from "lucide-react";

import { adminGymDetailsRoute } from "@/app/router/admin/adminGymDetailsRoute";

import PageContainer from "@/components/common/PageContainer";
import PageHeader from "@/components/common/PageHeader";
import { SectionCard } from "@/components/common/SectionCard";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import { useApproveGym } from "../hooks/useApproveGym";
import { useRejectGym } from "../hooks/useRejectGym";
import { useGetGymByIdAdmin } from "../hooks/useGetGymByIdAdmin";

// --------------------
// Types
// --------------------

interface GymMediaItem {
  id: string;
  url: string;
  caption?: string | null;
  file_name?: string | null;
  mime_type?: string | null;
}

// --------------------
// Constants
// --------------------

const operatingDays = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const;

// --------------------
// Helpers
// --------------------

function getStatusVariant(status: string) {
  switch (status.toUpperCase()) {
    case "APPROVED":
    case "ACTIVE":
      return "default";

    case "PENDING":
      return "secondary";

    case "REJECTED":
    case "SUSPENDED":
      return "destructive";

    default:
      return "outline";
  }
}

function InfoItem({
  label,
  value,
}: {
  label: string;
  value?: string | number | null;
}) {
  return (
    <div className="min-w-0 space-y-1">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="break-words text-sm font-medium">
        {value ?? "Not provided"}
      </p>
    </div>
  );
}

function MediaGrid({
  items,
  emptyMessage,
}: {
  items?: GymMediaItem[];
  emptyMessage: string;
}) {
  if (!items?.length) {
    return (
      <div className="rounded-lg border border-dashed p-6 text-center">
        <ImageIcon className="mx-auto mb-2 size-6 text-muted-foreground" />
        <p className="text-sm text-muted-foreground">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {items.map((media) => (
        <div key={media.id} className="min-w-0">
          <img
            src={media.url}
            alt={media.caption || "Gym media"}
            className="h-36 w-full rounded-lg border object-cover"
          />

          {media.caption && (
            <p className="mt-1 truncate text-xs text-muted-foreground">
              {media.caption}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

// --------------------
// Page
// --------------------

export default function AdminGymDetailsPage() {
  const navigate = useNavigate();

  const { gymId } = adminGymDetailsRoute.useParams();

  // Data query
  const {
    data: gym,
    isLoading,
    isError,
  } = useGetGymByIdAdmin(gymId);

  // Mutation hooks
  // Keeping your current hook signature.
  const {
    mutate: approve,
    isPending: isApproving,
  } = useApproveGym(gymId);

  const {
    mutate: reject,
    isPending: isRejecting,
  } = useRejectGym(gymId);

  // Loading and error states
  if (isLoading) {
    return (
      <PageContainer>
        <div className="flex min-h-64 items-center justify-center">
          <p className="text-sm text-muted-foreground">
            Loading gym details...
          </p>
        </div>
      </PageContainer>
    );
  }

  if (isError || !gym) {
    return (
      <PageContainer>
        <div className="flex min-h-64 flex-col items-center justify-center gap-3">
          <Building2 className="size-10 text-muted-foreground" />

          <p className="font-medium">Unable to load gym details.</p>
        </div>
      </PageContainer>
    );
  }

  // --------------------
  // Handlers
  // --------------------

  const onApprove = () => {
    approve();
  };

  const onReject = () => {
    reject();
  };

  const handleBack = () => {
    navigate({ to: "/admin/gyms" });
  };

  // --------------------
  // Derived values
  // --------------------

  const status = gym.status?.toUpperCase() ?? "UNKNOWN";

  const isPending = status === "PENDING";

  const isProcessing = isApproving || isRejecting;

  const fullAddress = [
    gym.address?.address_line_1,
    gym.address?.address_line_2,
    gym.address?.city,
    gym.address?.district,
    gym.address?.state,
    gym.address?.pincode,
    gym.address?.country,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <PageContainer>
      <PageHeader
        title={gym.name}
        description="Review gym information and registration details."
      />

      {/* Navigation and status */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <Button variant="outline" onClick={handleBack}>
          <ArrowLeft className="mr-2 size-4" />
          Back to Registered Gyms
        </Button>

        <Badge variant={getStatusVariant(status)}>
          {status}
        </Badge>
      </div>

      {/* Admin review actions */}
      <div className="mt-6 rounded-xl border bg-card p-4">
        {isPending ? (
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-semibold">Review this gym</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Review the submitted information and verification
                documents before making a decision.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button
                variant="destructive"
                onClick={onReject}
                disabled={isProcessing}
              >
                <XCircle className="mr-2 size-4" />
                {isRejecting ? "Rejecting..." : "Reject Gym"}
              </Button>

              <Button
                onClick={onApprove}
                disabled={isProcessing}
              >
                <CheckCircle className="mr-2 size-4" />
                {isApproving ? "Approving..." : "Approve Gym"}
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted">
              <CheckCircle className="size-5 text-muted-foreground" />
            </div>

            <div>
              <p className="font-medium">No pending review</p>
              <p className="text-sm text-muted-foreground">
                This gym currently has the status: {status}.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Gym Overview */}
      <div className="mt-6 rounded-xl border bg-card p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-muted">
            {gym.media?.logo?.url ? (
              <img
                src={gym.media.logo.url}
                alt={`${gym.name} logo`}
                className="size-full object-cover"
              />
            ) : (
              <Building2 className="size-10 text-muted-foreground" />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="text-xl font-bold">{gym.name}</h2>

            <p className="mt-1 text-sm text-muted-foreground">
              {gym.gym_type}
            </p>

            <div className="mt-3 flex flex-wrap gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <MapPin className="size-4 shrink-0" />
                {gym.address?.city}, {gym.address?.state}
              </span>

              <span className="flex items-center gap-2">
                <Phone className="size-4 shrink-0" />
                {gym.contact_phone}
              </span>
            </div>
          </div>
        </div>

        {gym.description && (
          <div className="mt-5 border-t pt-5">
            <p className="text-sm leading-6 text-muted-foreground">
              {gym.description}
            </p>
          </div>
        )}
      </div>

      {/* Basic Information */}
      <div className="mt-6">
        <SectionCard
          title="Basic Information"
          description="General information about the registered gym."
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <InfoItem label="Gym Name" value={gym.name} />
            <InfoItem label="Gym Type" value={gym.gym_type} />
            <InfoItem label="Gym ID" value={gym.id} />
            <InfoItem label="Established Year" value={gym.established_year} />
            <InfoItem label="Gym Status" value={status} />
            <InfoItem label="Gym Owner ID" value={gym.owner_id} />
          </div>
        </SectionCard>
      </div>

      {/* Address and Contact */}
      <div className="mt-6">
        <SectionCard
          title="Address & Contact Information"
          description="Location and communication details provided by the owner."
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 size-5 shrink-0 text-muted-foreground" />

                <div className="min-w-0">
                  <p className="text-sm font-medium">Gym Address</p>
                  <p className="mt-1 break-words text-sm leading-6 text-muted-foreground">
                    {fullAddress || "Address not provided"}
                  </p>
                </div>
              </div>

              <InfoItem
                label="Coordinates"
                value={
                  gym.address?.coordinates?.latitude != null &&
                  gym.address?.coordinates?.longitude != null
                    ? `${gym.address.coordinates.latitude}, ${gym.address.coordinates.longitude}`
                    : null
                }
              />
            </div>

            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <Phone className="size-5 shrink-0 text-muted-foreground" />
                <InfoItem label="Primary Phone" value={gym.contact_phone} />
              </div>

              <div className="flex items-center gap-3">
                <Mail className="size-5 shrink-0 text-muted-foreground" />
                <InfoItem label="Email" value={gym.email} />
              </div>

              <InfoItem
                label="Alternate Phone"
                value={gym.contact?.alternate_phone}
              />

              <div className="flex items-center gap-3">
                <Globe className="size-5 shrink-0 text-muted-foreground" />

                <div className="min-w-0">
                  <p className="text-sm font-medium">Website</p>

                  {gym.contact?.website ? (
                    <a
                      href={gym.contact.website}
                      target="_blank"
                      rel="noreferrer"
                      className="break-all text-sm text-primary hover:underline"
                    >
                      {gym.contact.website}
                    </a>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      Not provided
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 border-t pt-5">
            <h3 className="mb-4 text-sm font-semibold">Social Media</h3>

            <div className="flex flex-wrap gap-5">
              {gym.contact?.social_links?.instagram && (
                <a
                  href={gym.contact.social_links.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
                >
                  <Camera className="size-4" />
                  Instagram
                </a>
              )}

              {gym.contact?.social_links?.facebook && (
                <a
                  href={gym.contact.social_links.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
                >
                  <Globe className="size-4" />
                  Facebook
                </a>
              )}

              {gym.contact?.social_links?.youtube && (
                <a
                  href={gym.contact.social_links.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
                >
                  <Play className="size-4" />
                  YouTube
                </a>
              )}

              {!gym.contact?.social_links?.instagram &&
                !gym.contact?.social_links?.facebook &&
                !gym.contact?.social_links?.youtube && (
                  <p className="text-sm text-muted-foreground">
                    No social media links added.
                  </p>
                )}
            </div>
          </div>
        </SectionCard>
      </div>

      {/* Gym Media */}
      <div className="mt-6">
        <SectionCard
          title="Gym Media"
          description="Review the logo, cover image and uploaded images."
        >
          <div className="space-y-6">
            <div>
              <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
                <ImageIcon className="size-4" />
                Cover Image
              </h3>

              {gym.media?.cover_image?.url ? (
                <img
                  src={gym.media.cover_image.url}
                  alt="Gym cover"
                  className="h-52 w-full rounded-lg border object-cover"
                />
              ) : (
                <div className="flex h-40 items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground">
                  No cover image uploaded.
                </div>
              )}
            </div>

            <div>
              <h3 className="mb-3 text-sm font-semibold">Gallery</h3>
              <MediaGrid
                items={gym.media?.gallery}
                emptyMessage="No gallery images uploaded."
              />
            </div>

            <div>
              <h3 className="mb-3 text-sm font-semibold">
                Facility Images
              </h3>
              <MediaGrid
                items={gym.media?.facility_images}
                emptyMessage="No facility images uploaded."
              />
            </div>

            {/* Verification Documents */}
            <div>
              <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
                <FileText className="size-4" />
                Verification Documents
              </h3>

              {gym.media?.verification_documents?.length ? (
                <div className="space-y-2">
                  {gym.media.verification_documents.map((media) => (
                    <div
                      key={media.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-3"
                    >
                      <div className="min-w-0">
                        <p className="break-words text-sm font-medium">
                          {media.file_name || media.caption || "Document"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {media.mime_type || "File"}
                        </p>
                      </div>

                      <Button variant="outline" size="sm" asChild>
                        <a
                          href={media.url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          View Document
                        </a>
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No verification documents uploaded.
                </p>
              )}
            </div>
          </div>
        </SectionCard>
      </div>

      {/* Facilities */}
      <div className="mt-6">
        <SectionCard
          title="Facilities"
          description="Facilities and amenities provided by the gym."
        >
          {gym.facilities?.length ? (
            <div className="flex flex-wrap gap-2">
              {gym.facilities.map((facility, index) => (
                <span
                  key={`${facility}-${index}`}
                  className="rounded-full border bg-muted/50 px-3 py-2 text-sm"
                >
                  {facility}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              No facilities added.
            </p>
          )}
        </SectionCard>
      </div>

      {/* Operating Hours */}
      <div className="mt-6">
        <SectionCard
          title="Operating Hours"
          description="Weekly opening and closing schedule."
        >
          {gym.operating_hours ? (
            <div className="space-y-3">
              {operatingDays.map((day) => {
                const hours = gym.operating_hours?.[day];

                return (
                  <div
                    key={day}
                    className="flex flex-wrap items-center justify-between gap-2 border-b pb-3 last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <Clock className="size-4 text-muted-foreground" />
                      <span className="text-sm font-medium capitalize">
                        {day}
                      </span>
                    </div>

                    {hours?.is_open ? (
                      <span className="text-sm text-muted-foreground">
                        {hours.open} - {hours.close}
                      </span>
                    ) : (
                      <span className="text-sm text-muted-foreground">
                        Closed
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              Operating hours have not been configured.
            </p>
          )}
        </SectionCard>
      </div>

      {/* Business Details */}
      <div className="mt-6">
        <SectionCard
          title="Business Details"
          description="Legal and registration information submitted by the owner."
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <InfoItem
              label="Legal Business Name"
              value={gym.business_details?.legal_name}
            />

            <InfoItem
              label="GSTIN"
              value={gym.business_details?.gstin}
            />

            <InfoItem
              label="Registration Number"
              value={gym.business_details?.registration_number}
            />
          </div>
        </SectionCard>
      </div>

      {/* Capacity and Records */}
      <div className="mt-6">
        <SectionCard
          title="Gym Capacity & Records"
          description="Capacity and registration information."
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex items-center gap-3">
              <Users className="size-5 shrink-0 text-muted-foreground" />
              <InfoItem label="Maximum Members" value={gym.max_members} />
            </div>

            <div className="flex items-center gap-3">
              <Dumbbell className="size-5 shrink-0 text-muted-foreground" />
              <InfoItem label="Maximum Trainers" value={gym.max_trainers} />
            </div>

            <div className="flex items-center gap-3">
              <CalendarDays className="size-5 shrink-0 text-muted-foreground" />
              <InfoItem
                label="Registered On"
                value={
                  gym.created_at
                    ? new Date(gym.created_at).toLocaleDateString()
                    : null
                }
              />
            </div>
          </div>
        </SectionCard>
      </div>
    </PageContainer>
  );
}
