
import { useEffect } from "react";
import { Link, useParams } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import PageContainer from "@/components/common/PageContainer";
import PageHeader from "@/components/common/PageHeader";
import { SectionCard } from "@/components/common/SectionCard";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { useGetClientById } from "../hooks/useGetClientById";
import { useUpdateClient } from "../hooks/useUpdateClient";

import {
  clientSchema,
  type ClientFormValues,
} from "../schemas/clientSchema";
import { editClientRoute } from "@/app/router/client/editClientRoute";

const EditClientPage = () => {
  const { gymId, clientId } = editClientRoute.useParams()

  const { data: client, isLoading, isError } = useGetClientById(
    gymId,
    clientId
  );

  const updateClientMutation = useUpdateClient();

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

  useEffect(() => {
    if (client) {
      reset({
        first_name: client.first_name,
        last_name: client.last_name,
        email: client.email ?? "",
        phone: client.phone,
        date_of_birth: client.date_of_birth
          ? client.date_of_birth.slice(0, 10)
          : "",
        gender: (client.gender ?? "") as ClientFormValues["gender"],
      });
    }
  }, [client, reset]);

  const onSubmit = (values: ClientFormValues) => {
    updateClientMutation.mutate({
      gym_id: gymId,
      client_id: clientId,
      data: {
        first_name: values.first_name,
        last_name: values.last_name,
        email: values.email || null,
        phone: values.phone,
        date_of_birth: values.date_of_birth || null,
        gender: values.gender || null,
      },
    });
  };

  if (isLoading) {
    return <PageContainer>Loading client...</PageContainer>;
  }

  if (isError || !client) {
    return (
      <PageContainer>
        <PageHeader
          title="Edit Client"
          description="Unable to load client information."
        />
        <Button asChild variant="outline">
          <Link
            to="/gym-owner/clients/$gymId/$clientId"
            params={{ gymId, clientId }}
          >
            Back to Client
          </Link>
        </Button>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <PageHeader
        title="Edit Client"
        description={`Update information for ${client.first_name} ${client.last_name}.`}
      />

      <SectionCard
        title="Personal Information"
        description="Update the client's personal details."
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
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
              <Label htmlFor="email">Email</Label>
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
            <Button asChild type="button" variant="outline">
              <Link
                to="/gym-owner/clients/$gymId/$clientId"
                params={{ gymId, clientId }}
              >
                Cancel
              </Link>
            </Button>

            <Button type="submit" disabled={updateClientMutation.isPending}>
              {updateClientMutation.isPending
                ? "Saving..."
                : "Save Changes"}
            </Button>
          </div>
        </form>
      </SectionCard>
    </PageContainer>
  );
};

export default EditClientPage;
