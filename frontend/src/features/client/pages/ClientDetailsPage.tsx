
import { Link, useParams } from "@tanstack/react-router";
import { useChangeClientStatus } from "../hooks/useChangeClientStatus";
import type { ClientStatus } from "@/shared/types/client/ClientTypes";

import PageContainer from "@/components/common/PageContainer";
import PageHeader from "@/components/common/PageHeader";
import { SectionCard } from "@/components/common/SectionCard";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import { useGetClientById } from "../hooks/useGetClientById";
import { clientDetailsRoute } from "@/app/router/client/clientDetailsRoute";

const ClientDetailsPage = () => {
const { gymId: gym_id,clientId: client_id }=clientDetailsRoute.useParams();

  const { data: client, isLoading, isError } = useGetClientById(
    gym_id,
    client_id
  );

  const changeStatusMutation = useChangeClientStatus();

  const handleStatusChange = (status: ClientStatus) => {
    changeStatusMutation.mutate({
      gym_id,
      client_id,
      data: { status },
    });
  };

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



  return (
    <PageContainer>
      <PageHeader
        title={fullName}
        description="View and manage client information."
        actions={
          <Button asChild>
            <Link
              to="/gym-owner/clients/$gymId/$clientId/edit"
              params={{ gym_id, client_id }}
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
