
import PageContainer from "@/components/common/PageContainer";
import PageHeader from "@/components/common/PageHeader";
import { SectionCard } from "@/components/common/SectionCard";
import { Button } from "@/components/ui/button";
import { gymOwnerGymDetailsRoute } from "@/app/router/gymOwner/gymOwnerGymDetailsRoute";
import { operatingDays } from "@/shared/utils/calculateProfileCompletion";
import { calculateProfileCompletion } from "@/shared/utils/calculateProfileCompletion";

import { useNavigate } from "@tanstack/react-router";

import { Badge } from "@/components/ui/badge";
import {
  Check,
  PencilIcon,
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
  ArrowLeft,
  CheckCircle2,
  AlertCircle
} from "lucide-react";

import { useGetGymById } from "../hooks/useGetGymById";
import { useSubmitApproval } from "../hooks/useSubmitApproval";



const formatStatus = (status: string) => {
  const statusStyles: Record<string, string> = {
    ACTIVE: "bg-green-100 text-green-700",
    APPROVED: "bg-green-100 text-green-700",
    PENDING: "bg-yellow-100 text-yellow-700",
    SUSPENDED: "bg-red-100 text-red-700",
    REJECTED: "bg-red-100 text-red-700",
  };

  return statusStyles[status] ?? "bg-muted text-muted-foreground";
};

const InfoItem = ({
  label,
  value,
}: {
  label: string;
  value?: string | number | null;
}) => (
  <div className="space-y-1">
    <p className="text-sm text-muted-foreground">{label}</p>
    <p className="text-sm font-medium break-words">
      {value || "Not provided"}
    </p>
  </div>
);

export default function GymDetails() {
  const navigate = useNavigate();

  const { gymId } = gymOwnerGymDetailsRoute.useParams();

  const { data: gym, isLoading, isError, error } = useGetGymById(gymId);
  const { mutate, isPending } = useSubmitApproval(gymId)

  const handleBack = () => {
    navigate({ to: "/gym-owner/gyms" });
  };

  const handleManageGym = () => {
    navigate({
      to: "/gym-owner/gyms/manage-gym/$gymId",
      params: { gymId },
    });
  }

  const handleManageGymMedia = () => {
    navigate({
      to: "/gym-owner/gyms/media/$gymId",
      params: { gymId },
    });
  }

  const handleSubmitApproval = () => {
    mutate()
  }

  const handleReSubmitApproval=()=>{

  }

  if (isLoading) {
    return (
      <PageContainer>
        <PageHeader
          title="Gym Details"
          description="View and manage your gym information."
        />
        <p className="mt-6 text-sm text-muted-foreground">
          Loading gym details...
        </p>
      </PageContainer>
    );
  }

  if (isError || !gym) {
    return (
      <PageContainer>
        <PageHeader
          title="Gym Details"
          description="View and manage your gym information."
        />

        <p className="mt-6 text-sm text-destructive">
          {error instanceof Error
            ? error.message
            : "Failed to load gym details."}
        </p>

        <Button className="mt-4" variant="outline" onClick={handleBack}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to My Gyms
        </Button>
      </PageContainer>
    );
  }

  const profileCompletion = calculateProfileCompletion(gym);

  const fullAddress = [
    gym.address.address_line_1,
    gym.address.address_line_2,
    gym.address.city,
    gym.address.district,
    gym.address.state,
    gym.address.pincode,
    gym.address.country,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <PageContainer>

      <PageHeader
        title={gym.name}
        description="View and manage your gym information."
        actions={
          <>
            <Button onClick={handleManageGym}>
              <PencilIcon />
              Manage Gym
            </Button>

            <Button onClick={handleManageGymMedia}>
              <ImageIcon />
              Manage Gym Media
            </Button>
          </>
        }
      />


      {/* Gym Overview */}
      <div className="mt-3 rounded-xl border bg-card p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">

          {/* Gym Logo */}
          <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-muted">
            {gym.media?.logo?.url ? (
              <img
                src={gym.media.logo.url}
                alt={`${gym.name} logo`}
                className="h-full w-full object-cover"
              />
            ) : (
              <Building2 className="h-10 w-10 text-muted-foreground" />
            )}
          </div>

          {/* Gym Information */}
          <div className="min-w-0 flex-1">
            <h2 className="text-lg font-semibold tracking-tight">{gym.name}</h2>

            <p className="mt-1 text-sm text-muted-foreground">
              {gym.gym_type}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                {gym.address.city}, {gym.address.state}
              </span>

              <span className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                {gym.contact_phone}
              </span>
            </div>
          </div>

          {/* Gym Status */}
          <span
            className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${formatStatus(
              gym.status
            )}`}
          >
            {gym.status}
          </span>
        </div>

        {/* Gym Description */}
        {gym.description && (
          <div className="mt-5 border-t pt-5">
            <p className="text-sm leading-6 text-muted-foreground">
              {gym.description}
            </p>
          </div>
        )}
      </div>


      {/* Profile Completion */}
      <div className="mt-3">
        <SectionCard
          title="Profile Completion"
          description="Complete your gym profile to prepare it for admin approval."
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground">
                  Profile progress
                </p>

                <p className="mt-1 text-2xl font-bold">
                  {profileCompletion}%
                </p>
              </div>

              <Badge
                variant={profileCompletion === 100 ? "default" : "secondary"}
              >
                {profileCompletion === 100 ? "Complete" : "Incomplete"}
              </Badge>
            </div>

            {/* Progress bar */}
            <div
              role="progressbar"
              aria-label="Gym profile completion"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={profileCompletion}
              className="h-2.5 w-full overflow-hidden rounded-full bg-muted"
            >
              <div
                className="h-full rounded-full bg-primary transition-all duration-500"
                style={{ width: `${profileCompletion}%` }}
              />
            </div>

            <p className="text-sm text-muted-foreground">
              {profileCompletion === 100
                ? "Your gym profile has all the required information."
                : "Add the missing information, media and verification documents to complete your profile."}
            </p>
          </div>
        </SectionCard>
      </div>


      {/* Basic Information */}
      <div className="mt-3">
        <SectionCard
          title="Basic Information"
          description="General information about your gym."
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <InfoItem label="Gym Name" value={gym.name} />
            <InfoItem label="Gym Type" value={gym.gym_type} />
            <InfoItem label="Gym ID" value={gym.id} />
            <InfoItem
              label="Established Year"
              value={gym.established_year}
            />
            <InfoItem label="Status" value={gym.status} />
            <InfoItem label="Owner ID" value={gym.owner_id} />
          </div>
        </SectionCard>
      </div>

      {/* Address and Contact */}
      <div className="mt-3">
        <SectionCard
          title="Address & Contact Information"
          description="Location and communication details."
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Gym Address</p>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    {fullAddress}
                  </p>
                </div>
              </div>

              <InfoItem
                label="Coordinates"
                value={
                  gym.address.coordinates?.latitude != null &&
                    gym.address.coordinates?.longitude != null
                    ? `${gym.address.coordinates.latitude}, ${gym.address.coordinates.longitude}`
                    : "Not provided"
                }
              />
            </div>

            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Primary Phone</p>
                  <p className="text-sm text-muted-foreground">
                    {gym.contact_phone}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Email</p>
                  <p className="text-sm text-muted-foreground">
                    {gym.email}
                  </p>
                </div>
              </div>

              <InfoItem
                label="Alternate Phone"
                value={gym.contact?.alternate_phone}
              />

              <div className="flex items-center gap-3">
                <Globe className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Website</p>
                  {gym.contact?.website ? (
                    <a
                      href={gym.contact.website}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-primary hover:underline"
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
                  <Camera className="h-4 w-4" />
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
                  <Globe className="h-4 w-4" />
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
                  <Play className="h-4 w-4" />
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
      <div className="mt-3">
        <SectionCard
          title="Gym Media"
          description="Logo, cover image and gallery images."
        >
          <div className="space-y-6">
            <div>
              <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
                <ImageIcon className="h-4 w-4" />
                Cover Image
              </h3>

              {gym.media?.cover_image ? (
                <img
                  src={gym.media.cover_image.url}
                  alt="Gym cover"
                  className="h-52 w-full rounded-lg object-cover"
                />
              ) : (
                <div className="flex h-40 items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground">
                  No cover image uploaded.
                </div>
              )}
            </div>

            <div>
              <h3 className="mb-3 text-sm font-semibold">Gallery</h3>

              {gym.media?.gallery?.length ? (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                  {gym.media.gallery.map((media) => (
                    <div key={media.id}>
                      <img
                        src={media.url}
                        alt={media.caption || "Gym gallery"}
                        className="h-36 w-full rounded-lg object-cover"
                      />
                      {media.caption && (
                        <p className="mt-1 text-xs text-muted-foreground">
                          {media.caption}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No gallery images uploaded.
                </p>
              )}
            </div>

            <div>
              <h3 className="mb-3 text-sm font-semibold">
                Facility Images
              </h3>

              {gym.media?.facility_images?.length ? (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                  {gym.media.facility_images.map((media) => (
                    <div key={media.id}>
                      <img
                        src={media.url}
                        alt={media.caption || "Facility"}
                        className="h-36 w-full rounded-lg object-cover"
                      />
                      {media.caption && (
                        <p className="mt-1 text-xs text-muted-foreground">
                          {media.caption}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No facility images uploaded.
                </p>
              )}
            </div>

            <div>
              <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
                <FileText className="h-4 w-4" />
                Verification Documents
              </h3>

              {gym.media?.verification_documents?.length ? (
                <div className="space-y-2">
                  {gym.media.verification_documents.map((media) => (
                    <div
                      key={media.id}
                      className="flex items-center justify-between rounded-lg border p-3"
                    >
                      <div>
                        <p className="text-sm font-medium">
                          {media.file_name || media.caption || "Document"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {media.mime_type || "File"}
                        </p>
                      </div>

                      <a
                        href={media.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm text-primary hover:underline"
                      >
                        View
                      </a>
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
      <div className="mt-3">
        <SectionCard
          title="Facilities"
          description="Facilities and amenities available at your gym."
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
              No facilities added yet.
            </p>
          )}
        </SectionCard>
      </div>

      {/* Operating Hours */}
      <div className="mt-3">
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
                      <Clock className="h-4 w-4 text-muted-foreground" />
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
      <div className="mt-3">
        <SectionCard
          title="Business Details"
          description="Legal and registration information."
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

      {/* Gym Capacity and Dates */}
      <div className="mt-3">
        <SectionCard
          title="Gym Capacity & Records"
          description="Membership capacity and registration information."
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex items-center gap-3">
              <Users className="h-5 w-5 text-muted-foreground" />
              <InfoItem
                label="Maximum Members"
                value={gym.max_members}
              />
            </div>

            <div className="flex items-center gap-3">
              <Dumbbell className="h-5 w-5 text-muted-foreground" />
              <InfoItem
                label="Maximum Trainers"
                value={gym.max_trainers}
              />
            </div>

            <div className="flex items-center gap-3">
              <CalendarDays className="h-5 w-5 text-muted-foreground" />
              <InfoItem
                label="Created At"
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

     <SectionCard
  title="Gym Approval"
  description="Submit your gym details for admin approval."
>
  {gym.status === "PENDING" ? (
    <div className="rounded-md border border-blue-200 bg-blue-50 p-4 dark:border-blue-900 dark:bg-blue-950">
      <div className="flex items-start gap-3">
        <Clock className="mt-0.5 h-5 w-5 text-blue-600" />
        <div>
          <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
            Submitted for review
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Your gym has been submitted successfully. Our admin team will review
            your details and update your approval status.
          </p>
        </div>
      </div>
    </div>
  ) : gym.status === "ACTIVE" ? (
    <div className="rounded-md border border-green-200 bg-green-50 p-4 dark:border-green-900 dark:bg-green-950">
      <div className="flex items-start gap-3">
        <CheckCircle2 className="mt-0.5 h-5 w-5 text-green-600" />
        <div>
          <p className="text-sm font-medium text-green-700 dark:text-green-400">
            Gym approved
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Your gym has been approved. You can now access the approved gym features.
          </p>
        </div>
      </div>
    </div>
  ) : gym.status === "REJECTED" ? (
    <div className="space-y-3 rounded-md border border-red-200 bg-red-50 p-4 dark:border-red-900 dark:bg-red-950">
      <div className="flex items-start gap-3">
        <AlertCircle className="mt-0.5 h-5 w-5 text-red-600" />
        <div>
          <p className="text-sm font-medium text-red-700 dark:text-red-400">
            Approval request rejected
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {gym.reject_reason || "Your gym approval request was rejected. Please review your details before resubmitting."}
          </p>
        </div>
      </div>

      {profileCompletion === 100 && (
        <Button onClick={handleSubmitApproval} disabled={isPending}>
          <Check />
          {isPending ? "Resubmitting..." : "Resubmit for approval"}
        </Button>
      )}
    </div>
  ) : profileCompletion === 100 ? (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-muted-foreground">
        Your gym profile is complete. You can now submit it for admin approval.
      </p>

      <Button onClick={handleSubmitApproval} disabled={isPending}>
        <Check />
        {isPending ? "Submitting..." : "Submit for approval"}
      </Button>
    </div>
  ) : (
    <div className="rounded-md border border-dashed p-4">
      <p className="text-sm font-medium">
        Complete your gym profile to continue.
      </p>
      <p className="mt-1 text-sm text-muted-foreground">
        Your profile is currently {profileCompletion}% complete. Please fill in
        all required details, upload your logo, cover image and verification
        documents, and add your facilities before submitting.
      </p>
    </div>
  )}
</SectionCard>

    </PageContainer>
  );
}
