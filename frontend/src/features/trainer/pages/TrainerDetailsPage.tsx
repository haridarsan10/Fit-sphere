
import { Link } from "@tanstack/react-router";

import PageContainer from "@/components/common/PageContainer";
import PageHeader from "@/components/common/PageHeader";
import { SectionCard } from "@/components/common/SectionCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import { useGetTrainerById } from "../hooks/useGetTrainerById";
import { useChangeTrainerStatus } from "../hooks/useChangeTrainerStatus";
import { trainerDetailsRoute } from "@/app/router/trainer/trainerDetailsRoute";

import { useGetClients } from "@/features/client/hooks/useGetClients";
import useGetTrainerAssignments from "@/features/assignment/hooks/useGetTrainerAssignments";

const TrainerDetailsPage = () => {
  const { gymId, trainerId } = trainerDetailsRoute.useParams();

  const {
    data: trainer,
    isLoading,
    isError,
  } = useGetTrainerById(gymId, trainerId);

  const {
    data: clientsData,
    isLoading: clientsLoading,
    isError: clientsError,
  } = useGetClients(gymId);

  const {
    data: assignmentsData,
    isLoading: assignmentsLoading,
    isError: assignmentsError,
  } = useGetTrainerAssignments(gymId, trainerId);

  const changeStatusMutation = useChangeTrainerStatus();

  const handleStatusChange = (
    status: "ACTIVE" | "INACTIVE" | "SUSPENDED"
  ) => {
    changeStatusMutation.mutate({
      gym_id: gymId,
      trainer_id: trainerId,
      data: { status },
    });
  };

  if (isLoading) {
    return <PageContainer>Loading trainer...</PageContainer>;
  }

  if (isError || !trainer) {
    return <PageContainer>Unable to load trainer details.</PageContainer>;
  }

  const clients = clientsData?.clients ?? [];
  const assignments = assignmentsData?.assignments ?? [];

  const activeAssignments = assignments.filter(
    (assignment) => assignment.status === "ACTIVE"
  );

  return (
    <PageContainer>
      <PageHeader
        title={`${trainer.first_name} ${trainer.last_name}`}
        description="View trainer information and manage their profile."
      />

      <div className="flex justify-end gap-3">
        <Link
          to="/gym-owner/trainers/$gymId/$trainerId/edit"
          params={{ gymId, trainerId }}
        >
          <Button>Edit Trainer</Button>
        </Link>

        <Link to="/gym-owner/trainers">
          <Button variant="outline">Back to Trainers</Button>
        </Link>
      </div>

      <SectionCard
        title="Personal Information"
        description="Basic trainer details."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <p className="text-sm text-muted-foreground">First Name</p>
            <p>{trainer.first_name}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Last Name</p>
            <p>{trainer.last_name}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Email</p>
            <p>{trainer.email || "Not provided"}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Phone</p>
            <p>{trainer.phone}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Experience</p>
            <p>{trainer.experience_years} years</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Status</p>
            <p>{trainer.status}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Specializations</p>
            <p>
              {trainer.specializations.length > 0
                ? trainer.specializations.join(", ")
                : "None"}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Joined At</p>
            <p>{new Date(trainer.joined_at).toLocaleDateString()}</p>
          </div>

          <div className="md:col-span-2">
            <p className="text-sm text-muted-foreground">Bio</p>
            <p>{trainer.bio || "No bio provided"}</p>
          </div>
        </div>

        <div className="flex flex-wrap justify-end gap-2">
          {trainer.status !== "ACTIVE" && (
            <Button
              disabled={changeStatusMutation.isPending}
              onClick={() => handleStatusChange("ACTIVE")}
            >
              Activate
            </Button>
          )}

          {trainer.status !== "INACTIVE" && (
            <Button
              variant="outline"
              disabled={changeStatusMutation.isPending}
              onClick={() => handleStatusChange("INACTIVE")}
            >
              Deactivate
            </Button>
          )}

          {trainer.status !== "SUSPENDED" && (
            <Button
              variant="destructive"
              disabled={changeStatusMutation.isPending}
              onClick={() => handleStatusChange("SUSPENDED")}
            >
              Suspend
            </Button>
          )}
        </div>
      </SectionCard>

      <SectionCard
        title="Assigned Clients"
        description={`${activeAssignments.length} active client assignments`}
      >
        {assignmentsLoading || clientsLoading ? (
          <p className="text-sm text-muted-foreground">
            Loading assigned clients...
          </p>
        ) : assignmentsError || clientsError ? (
          <p className="text-sm text-destructive">
            Unable to load assigned clients.
          </p>
        ) : activeAssignments.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No clients are currently assigned to this trainer.
          </p>
        ) : (
          <div className="space-y-3">
            {activeAssignments.map((assignment) => {
              const client = clients.find(
                (item) => item.id === assignment.client_id
              );

              return (
                <div
                  key={assignment.id}
                  className="flex flex-col gap-3 rounded-md border p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="space-y-1">
                    <p className="font-medium">
                      {client
                        ? `${client.first_name} ${client.last_name}`
                        : "Client information unavailable"}
                    </p>

                    <p className="text-sm text-muted-foreground">
                      {client?.phone ?? "Phone not available"}
                    </p>

                    <p className="text-sm text-muted-foreground">
                      Assigned:{" "}
                      {new Date(
                        assignment.assigned_at
                      ).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <Badge variant="outline">ACTIVE</Badge>

                    {client && (
                      <Button asChild size="sm" variant="outline">
                        <Link
                          to="/gym-owner/clients/$gymId/$clientId"
                          params={{
                            gymId,
                            clientId: client.id,
                          }}
                        >
                          View Client
                        </Link>
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </SectionCard>
    </PageContainer>
  );
};

export default TrainerDetailsPage;
