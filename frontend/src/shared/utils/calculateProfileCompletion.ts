import type { Gym } from "../types/gym/GymTypes";

export const operatingDays = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const;

interface OperatingHoursEntry {
  is_open?: boolean;
  open?: string | null;
  close?: string | null;
}

interface ProfileCompletionGym {
  name?: string;
  description?: string;
  gym_type?: string;
  address?: {
    address_line_1?: string;
    city?: string;
    state?: string;
    country?: string;
    pincode?: string;
  };
  contact_phone?: string;
  email?: string;
  operating_hours?: Record<string, OperatingHoursEntry> | null;
  facilities?: string[];
  media?: {
    logo?: unknown;
    cover_image?: unknown;
    verification_documents?: unknown[];
  };
}

export function calculateProfileCompletion(gym: Gym): number {
  const operatingHoursComplete = operatingDays.every((day) => {
    const hours = gym.operating_hours?.[day];

    if (!hours) return false;

    // A configured closed day is complete.
    if (!hours.is_open) return true;

    // An open day must have both opening and closing times.
    return Boolean(hours.open?.trim() && hours.close?.trim());
  });

  const checks = [
    (gym.name ?? "").trim().length >= 3,
    Boolean(gym.description?.trim()),
    Boolean(gym.gym_type?.trim()),

    Boolean(gym.address?.address_line_1?.trim()),
    Boolean(gym.address?.city?.trim()),
    Boolean(gym.address?.state?.trim()),
    Boolean(gym.address?.country?.trim()),
    Boolean(gym.address?.pincode?.trim()),

    Boolean(gym.contact_phone?.trim()),
    Boolean(gym.email?.trim()),

    operatingHoursComplete,
    (gym.facilities?.length ?? 0) > 0,

    gym.media?.logo != null,
    gym.media?.cover_image != null,
    (gym.media?.verification_documents?.length ?? 0) > 0,
  ];

  const completed = checks.filter(Boolean).length;

  return Math.round((completed / checks.length) * 100);
}
