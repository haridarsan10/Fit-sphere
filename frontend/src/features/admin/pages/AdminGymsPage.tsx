
import { Building2, Eye, RefreshCw, AlertCircle } from "lucide-react";

import PageContainer from "@/components/common/PageContainer";
import PageHeader from "@/components/common/PageHeader";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
} from "@/components/ui/card";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { useAllGyms } from "../hooks/useAllGyms";
import { useNavigate } from "@tanstack/react-router";

function getStatusVariant(status: string) {
  switch (status.toUpperCase()) {
    case "APPROVED":
    case "ACTIVE":
      return "default";

    case "PENDING":
      return "secondary";

    case "REJECTED":
      return "destructive";

    default:
      return "outline";
  }
}

export default function AdminGymsPage() {
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useAllGyms();

  const gyms= data?.gyms ?? []

  const navigate=useNavigate()

  return (
    <PageContainer>
      <PageHeader
        title="Registered Gyms"
        description="View and manage all gyms registered on FitSphere."
      />

      {/* Overview */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10">
              <Building2 className="size-6 text-primary" />
            </div>

            <div>
              <p className="text-sm text-muted-foreground">
                Total Registered Gyms
              </p>
              <h3 className="text-2xl font-bold">
                {isLoading ? "..." : gyms.length}
              </h3>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Gym Table */}
      <Card>
        <div className="flex items-center justify-between border-b p-4">
          <div>
            <h3 className="font-semibold">All Gyms</h3>
            <p className="text-sm text-muted-foreground">
              A list of all gyms registered on FitSphere.
            </p>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            disabled={isFetching}
          >
            <RefreshCw
              className={`mr-2 size-4 ${isFetching ? "animate-spin" : ""}`}
            />
            Refresh
          </Button>
        </div>

        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Gym</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Gym Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Registered On</TableHead>
                <TableHead className="text-right">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-32 text-center">
                    <RefreshCw className="mx-auto mb-2 size-5 animate-spin text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      Loading registered gyms...
                    </span>
                  </TableCell>
                </TableRow>
              ) : isError ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-32 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <AlertCircle className="size-7 text-destructive" />
                      <p className="text-sm text-destructive">
                        {error instanceof Error
                          ? error.message
                          : "Failed to load gyms."}
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => refetch()}
                      >
                        Try Again
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ) : gyms.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-32 text-center">
                    <div className="flex flex-col items-center gap-2 text-muted-foreground">
                      <Building2 className="size-8" />
                      <p>No gyms registered yet.</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                gyms.map((gym) => (
                  <TableRow key={gym.id}>
                    <TableCell>
                      <div className="font-medium">{gym.name}</div>
                      <div className="text-xs text-muted-foreground">
                        ID: {gym.id}
                      </div>
                    </TableCell>

                    <TableCell>
                      {gym.address?.city && gym.address?.state
                        ? `${gym.address.city}, ${gym.address.state}`
                        : gym.address?.city ??
                          gym.address?.state ??
                          "—"}
                    </TableCell>

                    <TableCell>{gym.gym_type}</TableCell>

                    <TableCell>
                      <Badge variant={getStatusVariant(gym.status)}>
                        {gym.status}
                      </Badge>
                    </TableCell>

                    <TableCell>
                      {new Date(gym.created_at).toLocaleDateString()}
                    </TableCell>

                    <TableCell className="text-right">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                      navigate({
                        to: "/admin/gyms/$gymId",
                        params: { gymId: gym.id },
                      });
                    }}
                      >
                        <Eye className="mr-2 size-4" />
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </PageContainer>
  );
}
