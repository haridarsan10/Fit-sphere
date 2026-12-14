
import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";

import PageContainer from "@/components/common/PageContainer";
import PageHeader from "@/components/common/PageHeader";
import { SectionCard } from "@/components/common/SectionCard";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

import { useGetGym } from "@/features/gym/hooks/useGetGym";
import { useGetTrainers } from "../hooks/useGetTrainers";

import type { TrainerStatus } from "@/shared/types/trainer/TrainerTypes";

const TrainerListPage = () => {
  const { data: gymData, isLoading: isLoadingGyms } = useGetGym();

  const gyms = gymData?.gyms ?? [];

  const [selectedGymId, setSelectedGymId] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | TrainerStatus>(
    "ALL"
  );

  const gymId = selectedGymId || gyms[0]?.id || "";

  const {
    data: trainerData,
    isLoading: isLoadingTrainers,
    isError,
  } = useGetTrainers(gymId);

  const trainers = trainerData?.trainers ?? [];

  const filteredTrainers = useMemo(() => {
    return trainers.filter((trainer) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        `${trainer.first_name} ${trainer.last_name}`
          .toLowerCase()
          .includes(search) ||
        trainer.email?.toLowerCase().includes(search) ||
        trainer.phone.includes(search);

      const matchesStatus =
        statusFilter === "ALL" || trainer.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [trainers, searchTerm, statusFilter]);

  if (isLoadingGyms) {
    return <PageContainer>Loading gyms...</PageContainer>;
  }

  if (gyms.length === 0) {
    return (
      <PageContainer>
        <PageHeader
          title="Trainers"
          description="Manage your gym trainers."
        />
        <h4>You need to create a gym first.</h4>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <PageHeader
        title="Trainers"
        description="Manage trainers working in your gyms."
        actions={
          <Button asChild>
            <Link to="/gym-owner/trainers/add">Add Trainer</Link>
          </Button>
        }
      />

      <SectionCard title="Trainer Management">
        <div className="mb-6 grid gap-4 md:grid-cols-3">
          <select
            value={gymId}
            onChange={(event) => setSelectedGymId(event.target.value)}
            className="h-10 rounded-md border border-input bg-background px-3 text-sm"
          >
            {gyms.map((gym) => (
              <option key={gym.id} value={gym.id}>
                {gym.name}
              </option>
            ))}
          </select>

          <Input
            placeholder="Search name, email or phone..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />

          <select
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value as "ALL" | TrainerStatus)
            }
            className="h-10 rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="ALL">All Statuses</option>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
            <option value="SUSPENDED">Suspended</option>
          </select>
        </div>

        {isLoadingTrainers ? (
          <p>Loading trainers...</p>
        ) : isError ? (
          <p className="text-sm text-destructive">
            Failed to load trainers.
          </p>
        ) : filteredTrainers.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No trainers found.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left">
                  <th className="p-3">Trainer</th>
                  <th className="p-3">Phone</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Experience</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredTrainers.map((trainer) => (
                  <tr key={trainer.id} className="border-b">
                    <td className="p-3 font-medium">
                      {trainer.first_name} {trainer.last_name}
                    </td>
                    <td className="p-3">{trainer.phone}</td>
                    <td className="p-3">
                      {trainer.email || "Not provided"}
                    </td>
                    <td className="p-3">
                      {trainer.experience_years} years
                    </td>
                    <td className="p-3">
                      <Badge variant="outline">{trainer.status}</Badge>
                    </td>
                    <td className="p-3">
                      <Button asChild size="sm" variant="outline">
                        <Link
                          to="/gym-owner/trainers/$gymId/$trainerId"
                          params={{
                            gymId,
                            trainerId: trainer.id,
                          }}
                        >
                          View
                        </Link>
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </SectionCard>
    </PageContainer>
  );
};

export default TrainerListPage;
