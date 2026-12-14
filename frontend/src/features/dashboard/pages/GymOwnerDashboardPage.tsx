
import { useQueries } from "@tanstack/react-query";

import PageContainer from "@/components/common/PageContainer";
import PageHeader from "@/components/common/PageHeader";
import { SectionCard } from "@/components/common/SectionCard";

import { useGetGym } from "@/features/gym/hooks/useGetGym";
import { getClients } from "@/features/client/api/getClients";
import { getTrainers } from "@/features/trainer/api/getTrainers";

import type { Gym } from "@/shared/types/gym/GymTypes";
import type { Client } from "@/shared/types/client/ClientTypes";
import type { Trainer } from "@/shared/types/trainer/TrainerTypes";

// Reusable dashboard statistic card
interface StatCardProps {
  title: string;
  value: number;
  description: string;
  color: string;
}

function StatCard({
  title,
  value,
  description,
  color,
}: StatCardProps) {
  return (
    <div className="rounded-xl border bg-card p-5 shadow-sm">
      <p className="text-sm font-medium text-muted-foreground">
        {title}
      </p>

      <h2 className={`mt-2 text-3xl font-bold ${color}`}>
        {value}
      </h2>

      <p className="mt-1 text-xs text-muted-foreground">
        {description}
      </p>
    </div>
  );
}

// Reusable status badge
function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    ACTIVE: "bg-green-100 text-green-700",
    PENDING: "bg-yellow-100 text-yellow-700",
    INACTIVE: "bg-gray-100 text-gray-700",
    SUSPENDED: "bg-red-100 text-red-700",
    REJECTED: "bg-red-100 text-red-700",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-medium ${
        styles[status] ?? "bg-gray-100 text-gray-700"
      }`}
    >
      {status}
    </span>
  );
}

// Reusable capacity progress bar
function CapacityBar({
  current,
  maximum,
  label,
}: {
  current: number;
  maximum: number;
  label: string;
}) {
  const percentage =
    maximum > 0
      ? Math.min((current / maximum) * 100, 100)
      : 0;

  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">{label}</span>

        <span className="font-medium">
          {current} / {maximum}
        </span>
      </div>

      <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-primary transition-all"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export default function GymOwnerDashboardPage() {
  // Fetch owner's gyms
  const gymQuery = useGetGym();

  const gyms = (gymQuery.data?.gyms ?? []).filter(
    (gym: Gym) => !gym.deleted_at
  );

  // Fetch clients for every gym
  const clientQueries = useQueries({
    queries: gyms.map((gym) => ({
      queryKey: ["clients", gym.id],
      queryFn: () => getClients(gym.id),
      enabled: !!gym.id,
    })),
  });

  // Fetch trainers for every gym
  const trainerQueries = useQueries({
    queries: gyms.map((gym) => ({
      queryKey: ["trainers", gym.id],
      queryFn: () => getTrainers(gym.id),
      enabled: !!gym.id,
    })),
  });

  // Combine all clients and trainers
  const clients: Client[] = clientQueries.flatMap(
    (query) => query.data?.clients ?? []
  );

  const trainers: Trainer[] = trainerQueries.flatMap(
    (query) => query.data?.trainers ?? []
  );

  // Exclude soft-deleted records
  const activeRecords = clients.filter(
    (client) => !client.deleted_at
  );

  const validTrainers = trainers.filter(
    (trainer) => !trainer.deleted_at
  );

  // Client statistics
  const totalClients = activeRecords.length;

  const activeClients = activeRecords.filter(
    (client) => client.status === "ACTIVE"
  ).length;

  const inactiveClients = activeRecords.filter(
    (client) => client.status === "INACTIVE"
  ).length;

  const suspendedClients = activeRecords.filter(
    (client) => client.status === "SUSPENDED"
  ).length;

  // Trainer statistics
  const totalTrainers = validTrainers.length;

  const activeTrainers = validTrainers.filter(
    (trainer) => trainer.status === "ACTIVE"
  ).length;

  const inactiveTrainers = validTrainers.filter(
    (trainer) => trainer.status === "INACTIVE"
  ).length;

  const suspendedTrainers = validTrainers.filter(
    (trainer) => trainer.status === "SUSPENDED"
  ).length;

  // Gym statistics
  const totalGyms = gyms.length;

  const activeGyms = gyms.filter(
    (gym) => gym.status === "ACTIVE"
  ).length;

  const draftGyms=gyms.filter(
    (gym) => gym.status === "DRAFT"
  ).length

  const pendingGyms = gyms.filter(
    (gym) => gym.status === "PENDING"
  ).length;

  const suspendedGyms = gyms.filter(
    (gym) => gym.status === "SUSPENDED"
  ).length;

  const rejectedGyms = gyms.filter(
    (gym) => gym.status === "REJECTED"
  ).length;

  // Loading and error states
  const isLoading =
    gymQuery.isLoading ||
    clientQueries.some((query) => query.isLoading) ||
    trainerQueries.some((query) => query.isLoading);

  const hasDataError =
    clientQueries.some((query) => query.isError) ||
    trainerQueries.some((query) => query.isError);

  if (gymQuery.isLoading) {
    return (
      <PageContainer>
        <PageHeader
          title="Gym Owner Dashboard"
          description="Overview of your gym business."
        />
        <div className="mt-6 text-sm text-muted-foreground">
          Loading dashboard...
        </div>
      </PageContainer>
    );
  }

  if (gymQuery.isError) {
    return (
      <PageContainer>
        <PageHeader
          title="Gym Owner Dashboard"
          description="Overview of your gym business."
        />
        <p className="mt-6 text-sm text-destructive">
          Failed to load your gyms. Please try again.
        </p>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <PageHeader
        title="Gym Owner Dashboard"
        description="Overview of your gym business and management."
      />

      {hasDataError && (
        <div className="mt-6 rounded-lg border border-yellow-300 bg-yellow-50 p-3 text-sm text-yellow-800">
          Some client or trainer information could not be loaded.
          The statistics may be incomplete.
        </div>
      )}

      {isLoading && (
        <p className="mt-4 text-sm text-muted-foreground">
          Loading client and trainer information...
        </p>
      )}

      {/* Main Statistics */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Gyms"
          value={totalGyms}
          description={`${activeGyms} active gyms`}
          color="text-primary"
        />

        <StatCard
          title="Total Clients"
          value={totalClients}
          description={`${activeClients} active clients`}
          color="text-blue-600"
        />

        <StatCard
          title="Total Trainers"
          value={totalTrainers}
          description={`${activeTrainers} active trainers`}
          color="text-green-600"
        />

        <StatCard
          title="Pending Gyms"
          value={pendingGyms}
          description="Awaiting admin approval"
          color="text-yellow-600"
        />
      </div>

      {/* Gym and Client Overview */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">

        <SectionCard
          title="My Gyms"
          description="Overview of your registered gyms."
        >
          <div className="space-y-4">
            {gyms.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                You haven't registered any gyms yet.
              </p>
            ) : (
              gyms.map((gym) => (
                <div
                  key={gym.id}
                  className="flex items-center justify-between gap-3 rounded-lg border p-4"
                >
                  <div className="min-w-0 space-y-1">
                    <h3 className="font-semibold">
                      {gym.name}
                    </h3>

                    <p className="text-sm text-muted-foreground">
                      {gym.address.city}, {gym.address.state}
                    </p>

                    <p className="text-xs text-muted-foreground">
                      {gym.gym_type}
                    </p>
                  </div>

                  <StatusBadge status={gym.status} />
                </div>
              ))
            )}
          </div>
        </SectionCard>

        <SectionCard
          title="Client Overview"
          description="Monitor your client membership status."
        >
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg bg-muted/50 p-4">
              <p className="text-sm text-muted-foreground">
                Total Clients
              </p>
              <h3 className="mt-2 text-2xl font-bold">
                {totalClients}
              </h3>
            </div>

            <div className="rounded-lg bg-green-50 p-4">
              <p className="text-sm text-green-700">
                Active
              </p>
              <h3 className="mt-2 text-2xl font-bold text-green-700">
                {activeClients}
              </h3>
            </div>

            <div className="rounded-lg bg-gray-100 p-4">
              <p className="text-sm text-gray-700">
                Inactive
              </p>
              <h3 className="mt-2 text-2xl font-bold">
                {inactiveClients}
              </h3>
            </div>

            <div className="rounded-lg bg-red-50 p-4">
              <p className="text-sm text-red-700">
                Suspended
              </p>
              <h3 className="mt-2 text-2xl font-bold text-red-700">
                {suspendedClients}
              </h3>
            </div>
          </div>
        </SectionCard>
      </div>

      {/* Trainer and Gym Status Overview */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">

        <SectionCard
          title="Trainer Overview"
          description="Monitor your trainer workforce."
        >
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg bg-muted/50 p-4">
              <p className="text-sm text-muted-foreground">
                Total Trainers
              </p>
              <h3 className="mt-2 text-2xl font-bold">
                {totalTrainers}
              </h3>
            </div>

            <div className="rounded-lg bg-green-50 p-4">
              <p className="text-sm text-green-700">
                Active
              </p>
              <h3 className="mt-2 text-2xl font-bold text-green-700">
                {activeTrainers}
              </h3>
            </div>

            <div className="rounded-lg bg-gray-100 p-4">
              <p className="text-sm text-gray-700">
                Inactive
              </p>
              <h3 className="mt-2 text-2xl font-bold">
                {inactiveTrainers}
              </h3>
            </div>

            <div className="rounded-lg bg-red-50 p-4">
              <p className="text-sm text-red-700">
                Suspended
              </p>
              <h3 className="mt-2 text-2xl font-bold text-red-700">
                {suspendedTrainers}
              </h3>
            </div>
          </div>
        </SectionCard>

        <SectionCard
          title="Gym Status"
          description="Current approval and operational status."
        >
          <div className="space-y-4">
            {[
              { label: "Active", value: activeGyms, color: "text-green-600" },
              { label: "Draft", value: activeGyms, color: "text-grey-600" },
              { label: "Pending", value: pendingGyms, color: "text-yellow-600" },
              { label: "Suspended", value: suspendedGyms, color: "text-red-600" },
              { label: "Rejected", value: rejectedGyms, color: "text-red-600" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between"
              >
                <span className="text-sm text-muted-foreground">
                  {item.label}
                </span>

                <span className={`font-semibold ${item.color}`}>
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      {/* Gym Capacity Overview */}
      <div className="mt-6">
        <SectionCard
          title="Gym Capacity Overview"
          description="Monitor member and trainer capacity across your gyms."
        >
          {gyms.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No gym capacity information available.
            </p>
          ) : (
            <div className="space-y-6">
              {gyms.map((gym, index) => {
                const gymClients = (
                  clientQueries[index]?.data?.clients ?? []
                ).filter((client) => !client.deleted_at);

                const gymTrainers = (
                  trainerQueries[index]?.data?.trainers ?? []
                ).filter((trainer) => !trainer.deleted_at);

                const currentMembers = gymClients.filter(
                  (client) => client.status === "ACTIVE"
                ).length;

                const currentTrainers = gymTrainers.filter(
                  (trainer) => trainer.status === "ACTIVE"
                ).length;

                return (
                  <div
                    key={gym.id}
                    className="space-y-4 rounded-lg border p-4"
                  >
                    <h3 className="font-semibold">
                      {gym.name}
                    </h3>

                    <CapacityBar
                      label="Members"
                      current={currentMembers}
                      maximum={gym.max_members}
                    />

                    <CapacityBar
                      label="Trainers"
                      current={currentTrainers}
                      maximum={gym.max_trainers}
                    />
                  </div>
                );
              })}
            </div>
          )}
        </SectionCard>
      </div>
    </PageContainer>
  );
}
