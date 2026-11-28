
import { useState } from "react";
import { AlertTriangle, XCircle } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

interface RejectGymDialogProps {
  onConfirm: (reason: string) => void;
  isLoading?: boolean;
}

const MAX_LENGTH = 500;

export default function RejectGymDialog({
  onConfirm,
  isLoading = false,
}: RejectGymDialogProps) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");

  const handleOpenChange = (value: boolean) => {
    if (isLoading) return;

    setOpen(value);

    if (!value) {
      setReason("");
    }
  };

  const handleReject = () => {
    const trimmedReason = reason.trim();  

    if (!trimmedReason || isLoading) return;

    onConfirm(trimmedReason);
    setOpen(false);
    setReason("");
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant="destructive">
          <XCircle  />
          Reject Gym
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <div className="mb-2 flex size-11 items-center justify-center rounded-full bg-destructive/10">
            <AlertTriangle/>
          </div>

          <DialogTitle className="text-lg">
            Reject Gym Application
          </DialogTitle>

          <DialogDescription className="text-sm leading-6">
            Are you sure you want to reject this gym application?
            Please provide a clear reason so the gym owner understands
            why the application was rejected.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 py-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="rejection-reason">
              Reason for rejection
              <span className="ml-1 text-destructive">*</span>
            </Label>

            <span className="text-xs text-muted-foreground">
              Required
            </span>
          </div>

          <Textarea
            id="rejection-reason"
            placeholder="Explain why this gym application is being rejected..."
            value={reason}
            onChange={(e) =>
              setReason(e.target.value.slice(0, MAX_LENGTH))
            }
            rows={5}
            maxLength={MAX_LENGTH}
            disabled={isLoading}
            className="resize-none"
          />

          <div className="flex items-center justify-between">
            <p className="text-xs text-muted-foreground">
              This reason will be visible to the gym owner.
            </p>

            <span className="text-xs tabular-nums text-muted-foreground">
              {reason.length}/{MAX_LENGTH}
            </span>
          </div>
        </div>

        <DialogFooter className="gap-2 sm:gap-2">
          <Button
            variant="outline"
            onClick={() => handleOpenChange(false)}
            disabled={isLoading}
          >
            Cancel
          </Button>

          <Button
            onClick={handleReject}
            disabled={!reason.trim() || isLoading}
          >
            {isLoading ? (
              "Rejecting..."
            ) : (
              <>
                Confirm Rejection
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
