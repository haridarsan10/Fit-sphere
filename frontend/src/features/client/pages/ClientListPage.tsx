
import { useState } from "react";

import PageContainer from "@/components/common/PageContainer";
import PageHeader from "@/components/common/PageHeader";
import { SectionCard } from "@/components/common/SectionCard";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import { useGetGym } from "@/features/gym/hooks/useGetGym";
import { useGetClients } from "../hooks/useGetClients";

import type { ClientStatus } from "@/shared/types/client/ClientTypes";

import {
  Search,
  Users,
  UserRound,
} from "lucide-react";
import { useNavigate } from "@tanstack/react-router";

const formatStatus = (status: ClientStatus) => {
  const statusStyles: Record<ClientStatus, string> = {
    ACTIVE: "bg-green-100 text-green-700",
    INACTIVE: "bg-yellow-100 text-yellow-700",
    SUSPENDED: "bg-red-100 text-red-700",
  };

  return statusStyles[status] ?? "bg-muted text-muted-foreground";
};

export default function ClientListPage() {
  const [selectedGymId, setSelectedGymId] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const navigate=useNavigate()

  // Fetch owner's gyms
  const {
    data: gymData,
    isLoading: isGymLoading,
    isError: isGymError,
  } = useGetGym();

  const gyms = gymData?.gyms ?? [];

  // Use selected gym, or default to the first gym
  const gymId = selectedGymId || gyms[0]?.id || "";

  // Fetch clients belonging to selected gym
  const {
    data: clientData,
    isLoading: isClientsLoading,
    isError: isClientsError,
    error,
  } = useGetClients(gymId);

  const clients = clientData?.clients ?? [];

  // Search and filter clients
  const filteredClients = clients.filter((client) => {
    const fullName = `${client.first_name} ${client.last_name}`.toLowerCase();

    const matchesSearch =
      fullName.includes(searchTerm.toLowerCase()) ||
      client.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.phone.includes(searchTerm);

    const matchesStatus =
      statusFilter === "ALL" || client.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleAddClient=()=>{
    navigate({
      to: "/gym-owner/clients/add",
    });
  }

  const handleView=(clientId:string,gymId:string)=>{
    navigate({
      to: "/gym-owner/clients/$gymId/$clientId",
      params: { gymId,clientId },
    });
  }

  if (isGymLoading) {
    return (
      <PageContainer>
        <PageHeader
          title="Clients"
          description="Manage your gym members and their information."
        />
        <p className="mt-6 text-sm text-muted-foreground">
          Loading gyms...
        </p>
      </PageContainer>
    );
  }

  if (isGymError) {
    return (
      <PageContainer>
        <PageHeader
          title="Clients"
          description="Manage your gym members and their information."
        />
        <p className="mt-6 text-sm text-destructive">
          Failed to load your gyms.
        </p>
      </PageContainer>
    );
  }

  if (gyms.length === 0) {
    return (
      <PageContainer>
        <PageHeader
          title="Clients"
          description="Manage your gym members and their information."
        />
        <SectionCard
          title="No gyms available"
          description="Add a gym before managing clients."
        >
          <p className="text-sm text-muted-foreground">
            You don't have any gyms yet.
          </p>
        </SectionCard>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <PageHeader
        title="Clients"
        description="Manage your gym members and their information."
        actions={
          <>
            <Button onClick={handleAddClient}>
              Add Client
            </Button>
          </>
        }
      />

      {/* Gym Selection */}
      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium">Select Gym</p>
          <p className="text-xs text-muted-foreground">
            View clients belonging to a particular gym.
          </p>
        </div>

        <select
          value={gymId}
          onChange={(e) => setSelectedGymId(e.target.value)}
          className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
        >
          {gyms.map((gym) => (
            <option key={gym.id} value={gym.id}>
              {gym.name}
            </option>
          ))}
        </select>
      </div>

      {/* Client Overview */}
      <div className="mt-4">
        <SectionCard
          title="Client Overview"
          description="Overview of your gym's registered clients."
        >
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Users className="h-6 w-6 text-primary" />
            </div>

            <div>
              <p className="text-2xl font-bold">
                {clientData?.total ?? 0}
              </p>
              <p className="text-sm text-muted-foreground">
                Total clients
              </p>
            </div>
          </div>
        </SectionCard>
      </div>

      {/* Client List */}
      <div className="mt-4">
        <SectionCard
          title="All Clients"
          description="Search, filter and manage your gym clients."
        >
          {/* Search and Filter */}
          <div className="mb-5 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

              <input
                type="text"
                placeholder="Search by name, email or phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="h-10 w-full rounded-md border bg-background pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="ALL">All Statuses</option>
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
              <option value="SUSPENDED">Suspended</option>
            </select>
          </div>

          {/* Loading */}
          {isClientsLoading && (
            <p className="py-8 text-center text-sm text-muted-foreground">
              Loading clients...
            </p>
          )}

          {/* Error */}
          {isClientsError && (
            <p className="py-8 text-center text-sm text-destructive">
              {error instanceof Error
                ? error.message
                : "Failed to load clients."}
            </p>
          )}

          {/* Empty State */}
          {!isClientsLoading &&
            !isClientsError &&
            filteredClients.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <UserRound className="mb-3 h-10 w-10 text-muted-foreground" />

                <p className="font-medium">
                  {clients.length === 0
                    ? "No clients registered yet"
                    : "No matching clients found"}
                </p>

                <p className="mt-1 text-sm text-muted-foreground">
                  {clients.length === 0
                    ? "Add your first client to get started."
                    : "Try changing your search or status filter."}
                </p>
              </div>
            )}

          {/* Client Table */}
          {!isClientsLoading &&
            !isClientsError &&
            filteredClients.length > 0 && (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b text-left text-muted-foreground">
                      <th className="px-4 py-3 font-medium">Client</th>
                      <th className="px-4 py-3 font-medium">Phone</th>
                      <th className="px-4 py-3 font-medium">Email</th>
                      <th className="px-4 py-3 font-medium">Joined</th>
                      <th className="px-4 py-3 font-medium">Status</th>
                      <th className="px-4 py-3 font-medium">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredClients.map((client) => (
                      <tr
                        key={client.id}
                        className="border-b last:border-0 hover:bg-muted/40"
                      >
                        <td className="px-4 py-4 font-medium">
                          {client.first_name} {client.last_name}
                        </td>

                        <td className="px-4 py-4">
                          {client.phone}
                        </td>

                        <td className="px-4 py-4 text-muted-foreground">
                          {client.email || "Not provided"}
                        </td>

                        <td className="px-4 py-4 text-muted-foreground">
                          {client.joined_at
                            ? new Date(client.joined_at).toLocaleDateString()
                            : "—"}
                        </td>

                        <td className="px-4 py-4">
                          <Badge
                            className={formatStatus(client.status)}
                            variant="outline"
                          >
                            {client.status}
                          </Badge>
                        </td> 

                        <td>
                            <Button  onClick={()=>handleView(client.id,client.gym_id)}>View</Button>
                        </td>   

                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

          {/* Result Count */}
          {!isClientsLoading && !isClientsError && (
            <p className="mt-4 text-xs text-muted-foreground">
              Showing {filteredClients.length} of {clients.length} clients
            </p>
          )}
        </SectionCard>
      </div>
    </PageContainer>
  );
}
