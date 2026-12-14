
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import PageContainer from "@/components/common/PageContainer";
import PageHeader from "@/components/common/PageHeader";
import { SectionCard } from "@/components/common/SectionCard";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { useGetGym } from "@/features/gym/hooks/useGetGym";
import { useAddClient } from "../hooks/useAddClient";

import {
  clientSchema,
  type ClientFormValues,
} from "../schemas/clientSchema";

const AddClientPage = () => {
  const { data: gymData, isLoading: isLoadingGyms } = useGetGym();
  const addClientMutation = useAddClient();

  const gyms = gymData?.gyms ?? [];

  const [selectedGymId, setSelectedGymId] = useState("");

  useEffect(() => {
    if (!selectedGymId && gyms.length > 0) {
      setSelectedGymId(gyms[0].id);
    }
  }, [gyms, selectedGymId]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ClientFormValues>({
    resolver: zodResolver(clientSchema),
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      phone: "",
      date_of_birth: "",
      gender: "",
    },
  });

  const onSubmit = (values: ClientFormValues) => {
    if (!selectedGymId) return;

    addClientMutation.mutate(
      {
        gym_id: selectedGymId,
        first_name: values.first_name,
        last_name: values.last_name,
        email: values.email || null,
        phone: values.phone,
        date_of_birth: values.date_of_birth || null,
        gender: values.gender || null,
      },
      {
        onSuccess: () => reset(),
      }
    );
  };

  if (isLoadingGyms) {
    return <PageContainer>Loading gyms...</PageContainer>;
  }

  if (gyms.length === 0) {
    return (
      <PageContainer>
        <PageHeader
          title="Add Client"
          description="Register a new client."
        />
        <h4>
          You need to create a gym before adding clients.
        </h4>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <PageHeader
        title="Add Client"
        description="Register a new client under one of your gyms."
      />

      <SectionCard
        title="Client Information"
        description="Enter the client's basic personal information."
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="gym_id">Gym</Label>
            <select
              id="gym_id"
              value={selectedGymId}
              onChange={(event) => setSelectedGymId(event.target.value)}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              {gyms.map((gym) => (
                <option key={gym.id} value={gym.id}>
                  {gym.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="first_name">First Name</Label>
              <Input id="first_name" {...register("first_name")} />
              {errors.first_name && (
                <p className="text-sm text-destructive">
                  {errors.first_name.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="last_name">Last Name</Label>
              <Input id="last_name" {...register("last_name")} />
              {errors.last_name && (
                <p className="text-sm text-destructive">
                  {errors.last_name.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email (Optional)</Label>
              <Input id="email" type="email" {...register("email")} />
              {errors.email && (
                <p className="text-sm text-destructive">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" {...register("phone")} />
              {errors.phone && (
                <p className="text-sm text-destructive">
                  {errors.phone.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="date_of_birth">Date of Birth</Label>
              <Input
                id="date_of_birth"
                type="date"
                {...register("date_of_birth")}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="gender">Gender</Label>
              <select
                id="gender"
                {...register("gender")}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="">Select gender</option>
                <option value="MALE">Male</option>
                <option value="FEMALE">Female</option>
                <option value="OTHER">Other</option>
              </select>
              {errors.gender && (
                <p className="text-sm text-destructive">
                  {errors.gender.message}
                </p>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => reset()}
            >
              Reset
            </Button>

            <Button
              type="submit"
              disabled={!selectedGymId || addClientMutation.isPending}
            >
              {addClientMutation.isPending ? "Adding..." : "Add Client"}
            </Button>
          </div>
        </form>
      </SectionCard>
    </PageContainer>
  );
};

export default AddClientPage;
