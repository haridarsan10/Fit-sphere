
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

import { useChangeClientStatus } from "../hooks/useChangeClientStatus";
import { useGetClientById } from "../hooks/useGetClientById";
import { clientDetailsRoute } from "@/app/router/client/clientDetailsRoute";

import { useGetTrainers } from "@/features/trainer/hooks/useGetTrainers";
import useGetClientAssignmentHistory from "@/features/assignment/hooks/useGetClientAssignmentHistory";
import { useCreateAssignment } from "@/features/assignment/hooks/useCreateAssignment";
import useReassignTrainer from "@/features/assignment/hooks/useReassignTrainer";

import type { ClientStatus } from "@/shared/types/client/ClientTypes";

import PageContainer from "@/components/common/PageContainer";
import PageHeader from "@/components/common/PageHeader";
import { SectionCard } from "@/components/common/SectionCard";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const ClientDetailsPage = () => {
  const { gymId: gym_id, clientId: client_id } =
    clientDetailsRoute.useParams();

  const [selectedTrainerId, setSelectedTrainerId] = useState("");

  const {
    data: client,
    isLoading,
    isError,
  } = useGetClientById(gym_id, client_id);

  const {
    data: trainersData,
    isLoading: trainersLoading,
    isError: trainersError,
  } = useGetTrainers(gym_id);

  const {
    data: assignmentData,
    isLoading: assignmentsLoading,
    isError: assignmentsError,
  } = useGetClientAssignmentHistory(gym_id, client_id);

  const changeStatusMutation = useChangeClientStatus();
  const createAssignmentMutation = useCreateAssignment();
  const reassignMutation = useReassignTrainer();

  const trainers = trainersData?.trainers ?? [];
  const assignments = assignmentData?.assignments ?? [];

  const activeAssignment = assignments.find(
    (assignment) => assignment.status === "ACTIVE"
  );

  const availableTrainers = trainers.filter(
    (trainer) => trainer.status === "ACTIVE"
  );

  useEffect(() => {
    setSelectedTrainerId(activeAssignment?.trainer_id ?? "");
  }, [activeAssignment?.trainer_id]);

  const handleStatusChange = (status: ClientStatus) => {
    changeStatusMutation.mutate({
      gym_id,
      client_id,
      data: { status },
    });
  };

  const handleTrainerAssignment = () => {
    if (!selectedTrainerId) return;

    if (activeAssignment) {
      reassignMutation.mutate({
        gym_id,
        client_id,
        new_trainer_id: selectedTrainerId,
      });
    } else {
      createAssignmentMutation.mutate({
        gym_id,
        client_id,
        trainer_id: selectedTrainerId,
      });
    }
  };

  const isAssignmentPending =
    createAssignmentMutation.isPending || reassignMutation.isPending;

  if (isLoading) {
    return <PageContainer>Loading client details...</PageContainer>;
  }

  if (isError || !client) {
    return (
      <PageContainer>
        <PageHeader
          title="Client Details"
          description="Unable to load client information."
        />
        <Button asChild variant="outline">
          <Link to="/gym-owner/clients">Back to Clients</Link>
        </Button>
      </PageContainer>
    );
  }

  const fullName = `${client.first_name} ${client.last_name}`;

  const getTrainerName = (trainer_id: string) => {
    const trainer = trainers.find((item) => item.id === trainer_id);

    return trainer
      ? `${trainer.first_name} ${trainer.last_name}`
      : "Trainer information unavailable";
  };

  return (
    <PageContainer>
      <PageHeader
        title={fullName}
        description="View and manage client information."
        actions={
          <Button asChild>
            <Link
              to="/gym-owner/clients/$gymId/$clientId/edit"
              params={{ gymId: gym_id, clientId: client_id }}
            >
              Edit Client
            </Link>
          </Button>
        }
      />

      <SectionCard title="Personal Information">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <p className="text-sm text-muted-foreground">First Name</p>
            <p className="font-medium">{client.first_name}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Last Name</p>
            <p className="font-medium">{client.last_name}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Email</p>
            <p className="font-medium">{client.email || "Not provided"}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Phone</p>
            <p className="font-medium">{client.phone}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Date of Birth</p>
            <p className="font-medium">
              {client.date_of_birth
                ? new Date(client.date_of_birth).toLocaleDateString()
                : "Not provided"}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Gender</p>
            <p className="font-medium">{client.gender || "Not provided"}</p>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Membership Information">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <p className="text-sm text-muted-foreground">Status</p>
            <Badge variant="outline">{client.status}</Badge>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Joined Date</p>
            <p className="font-medium">
              {new Date(client.joined_at).toLocaleDateString()}
            </p>
          </div>
        </div>
      </SectionCard>

      {/* Trainer Assignment */}
      <SectionCard title="Trainer Assignment">
        {assignmentsLoading || trainersLoading ? (
          <p className="text-sm text-muted-foreground">
            Loading assignment information...
          </p>
        ) : assignmentsError || trainersError ? (
          <p className="text-sm text-destructive">
            Unable to load trainer assignment information.
          </p>
        ) : (
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">
                Currently Assigned Trainer
              </p>

              {activeAssignment ? (
                <p className="font-medium">
                  {getTrainerName(activeAssignment.trainer_id)}
                </p>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No trainer assigned.
                </p>
              )}
            </div>

            {availableTrainers.length > 0 ? (
              <div className="space-y-3">
                <label
                  htmlFor="trainer-select"
                  className="text-sm font-medium"
                >
                  {activeAssignment ? "Select New Trainer" : "Select Trainer"}
                </label>

                <select
                  id="trainer-select"
                  value={selectedTrainerId}
                  onChange={(event) =>
                    setSelectedTrainerId(event.target.value)
                  }
                  className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                >
                  <option value="">Choose a trainer</option>

                  {availableTrainers.map((trainer) => (
                    <option key={trainer.id} value={trainer.id}>
                      {trainer.first_name} {trainer.last_name}
                    </option>
                  ))}
                </select>

                <Button
                  onClick={handleTrainerAssignment}
                  disabled={
                    !selectedTrainerId ||
                    selectedTrainerId === activeAssignment?.trainer_id ||
                    isAssignmentPending
                  }
                >
                  {isAssignmentPending
                    ? "Saving..."
                    : activeAssignment
                      ? "Reassign Trainer"
                      : "Assign Trainer"}
                </Button>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                No active trainers available in this gym.
              </p>
            )}

            {(createAssignmentMutation.isError ||
              reassignMutation.isError) && (
              <p className="text-sm text-destructive">
                Unable to update trainer assignment. Please try again.
              </p>
            )}
          </div>
        )}
      </SectionCard>

      {/* Assignment History */}
      <SectionCard title="Assignment History">
        {assignmentsLoading ? (
          <p className="text-sm text-muted-foreground">
            Loading assignment history...
          </p>
        ) : assignmentsError ? (
          <p className="text-sm text-destructive">
            Unable to load assignment history.
          </p>
        ) : assignments.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No assignment history available.
          </p>
        ) : (
          <div className="space-y-4">
            {assignments.map((assignment) => (
              <div
                key={assignment.id}
                className="flex flex-col gap-2 rounded-md border p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-medium">
                    {getTrainerName(assignment.trainer_id)}
                  </p>

                  <Badge variant="outline">{assignment.status}</Badge>
                </div>

                <p className="text-sm text-muted-foreground">
                  Assigned:{" "}
                  {new Date(assignment.assigned_at).toLocaleDateString()}
                </p>

                {assignment.ended_at && (
                  <p className="text-sm text-muted-foreground">
                    Ended:{" "}
                    {new Date(assignment.ended_at).toLocaleDateString()}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </SectionCard>

      <div className="space-y-3">
        <p className="text-sm text-muted-foreground">Manage Status</p>

        <div className="flex flex-wrap gap-2">
          {client.status !== "ACTIVE" && (
            <Button
              size="sm"
              onClick={() => handleStatusChange("ACTIVE")}
              disabled={changeStatusMutation.isPending}
            >
              Activate
            </Button>
          )}

          {client.status !== "INACTIVE" && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleStatusChange("INACTIVE")}
              disabled={changeStatusMutation.isPending}
            >
              Deactivate
            </Button>
          )}

          {client.status !== "SUSPENDED" && (
            <Button
              size="sm"
              variant="destructive"
              onClick={() => handleStatusChange("SUSPENDED")}
              disabled={changeStatusMutation.isPending}
            >
              Suspend
            </Button>
          )}
        </div>
      </div>
    </PageContainer>
  );
};

export default ClientDetailsPage;
