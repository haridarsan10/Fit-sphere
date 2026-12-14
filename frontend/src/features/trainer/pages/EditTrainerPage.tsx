
import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "@tanstack/react-router";
import { Plus, X } from "lucide-react";

import PageContainer from "@/components/common/PageContainer";
import PageHeader from "@/components/common/PageHeader";
import { SectionCard } from "@/components/common/SectionCard";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { useGetTrainerById } from "../hooks/useGetTrainerById";
import { useUpdateTrainer } from "../hooks/useUpdateTrainer";

import {
  trainerSchema,
  type TrainerFormValues,
} from "../schemas/trainerSchema";

import { editTrainerRoute } from "@/app/router/trainer/editTrainerRoute";

const commonSpecializations = [
  "Weight Training",
  "Strength Training",
  "Personal Training",
  "Yoga",
  "Pilates",
  "Cardio",
  "CrossFit",
  "Zumba",
  "Nutrition",
];

const EditTrainerPage = () => {
  const { gymId, trainerId } = editTrainerRoute.useParams();

  const {
    data: trainer,
    isLoading,
    isError,
  } = useGetTrainerById(gymId, trainerId);

  const updateTrainerMutation = useUpdateTrainer();

  const [customSpecialization, setCustomSpecialization] = useState("");

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TrainerFormValues>({
    resolver: zodResolver(trainerSchema),
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      phone: "",
      specializations: [],
      experience_years: 0,
      bio: "",
    },
  });

  useEffect(() => {
    if (trainer) {
      reset({
        first_name: trainer.first_name,
        last_name: trainer.last_name,
        email: trainer.email ?? "",
        phone: trainer.phone,
        specializations: trainer.specializations ?? [],
        experience_years: trainer.experience_years,
        bio: trainer.bio ?? "",
      });
    }
  }, [trainer, reset]);

  const onSubmit = (values: TrainerFormValues) => {
    updateTrainerMutation.mutate({
      gym_id: gymId,
      trainer_id: trainerId,
      data: {
        first_name: values.first_name,
        last_name: values.last_name,
        email: values.email || null,
        phone: values.phone,
        specializations: values.specializations,
        experience_years: values.experience_years,
        bio: values.bio || null,
      },
    });
  };

  if (isLoading) {
    return <PageContainer>Loading trainer...</PageContainer>;
  }

  if (isError || !trainer) {
    return <PageContainer>Unable to load trainer details.</PageContainer>;
  }

  return (
    <PageContainer>
      <PageHeader
        title="Edit Trainer"
        description="Update the trainer's information."
      />

      <SectionCard
        title="Trainer Information"
        description="Modify the trainer's details."
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

          {/* Personal Information */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Personal Information</h3>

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
                <Label htmlFor="experience_years">
                  Experience (Years)
                </Label>
                <Input
                  id="experience_years"
                  type="number"
                  min="0"
                  max="60"
                  {...register("experience_years", {
                    valueAsNumber: true,
                  })}
                />
                {errors.experience_years && (
                  <p className="text-sm text-destructive">
                    {errors.experience_years.message}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Specializations */}
          <div className="space-y-4 border-t pt-5">
            <h3 className="text-sm font-semibold">Specializations</h3>

            <Controller
              control={control}
              name="specializations"
              render={({ field }) => {
                const selectedSpecializations = field.value ?? [];

                const toggleSpecialization = (specialization: string) => {
                  const isSelected =
                    selectedSpecializations.includes(specialization);

                  field.onChange(
                    isSelected
                      ? selectedSpecializations.filter(
                          (item) => item !== specialization
                        )
                      : [...selectedSpecializations, specialization]
                  );
                };

                const addCustomSpecialization = () => {
                  const value = customSpecialization.trim();

                  const alreadyExists = selectedSpecializations.some(
                    (item) => item.toLowerCase() === value.toLowerCase()
                  );

                  if (value && !alreadyExists) {
                    field.onChange([...selectedSpecializations, value]);
                  }

                  setCustomSpecialization("");
                };

                return (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Common Specializations</Label>

                      <div className="flex flex-wrap gap-2">
                        {commonSpecializations.map((specialization) => {
                          const selected =
                            selectedSpecializations.includes(specialization);

                          return (
                            <Button
                              key={specialization}
                              type="button"
                              size="sm"
                              variant={selected ? "default" : "outline"}
                              onClick={() =>
                                toggleSpecialization(specialization)
                              }
                              aria-pressed={selected}
                            >
                              {specialization}
                            </Button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Add Custom Specialization</Label>

                      <div className="flex gap-2">
                        <Input
                          placeholder="Enter a specialization"
                          value={customSpecialization}
                          onChange={(event) =>
                            setCustomSpecialization(event.target.value)
                          }
                          onKeyDown={(event) => {
                            if (event.key === "Enter") {
                              event.preventDefault();
                              addCustomSpecialization();
                            }
                          }}
                        />

                        <Button
                          type="button"
                          onClick={addCustomSpecialization}
                          disabled={!customSpecialization.trim()}
                        >
                          <Plus className="mr-1 h-4 w-4" />
                          Add
                        </Button>
                      </div>
                    </div>

                    {selectedSpecializations.length > 0 && (
                      <div className="space-y-2">
                        <Label>Selected Specializations</Label>

                        <div className="flex flex-wrap gap-2">
                          {selectedSpecializations.map((specialization) => (
                            <div
                              key={specialization}
                              className="flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-sm"
                            >
                              <span>{specialization}</span>

                              <button
                                type="button"
                                onClick={() =>
                                  toggleSpecialization(specialization)
                                }
                                aria-label={`Remove ${specialization}`}
                                className="text-muted-foreground hover:text-destructive"
                              >
                                <X className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }}
            />

            {errors.specializations && (
              <p className="text-sm text-destructive">
                {errors.specializations.message}
              </p>
            )}
          </div>

          {/* Bio */}
          <div className="space-y-2 border-t pt-5">
            <Label htmlFor="bio">Bio (Optional)</Label>
            <textarea
              id="bio"
              {...register("bio")}
              rows={4}
              placeholder="Tell us about the trainer..."
              className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            />
            {errors.bio && (
              <p className="text-sm text-destructive">
                {errors.bio.message}
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 border-t pt-5">
            <Link
              to="/gym-owner/trainers/$gymId/$trainerId"
              params={{ gymId, trainerId }}
            >
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </Link>

            <Button
              type="submit"
              disabled={updateTrainerMutation.isPending}
            >
              {updateTrainerMutation.isPending
                ? "Saving..."
                : "Save Changes"}
            </Button>
          </div>
        </form>
      </SectionCard>
    </PageContainer>
  );
};

export default EditTrainerPage;
