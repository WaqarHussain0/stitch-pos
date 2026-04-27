/* eslint-disable @typescript-eslint/no-explicit-any */
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useEffect, useTransition } from "react";
import { Input } from "@/components/ui/input";
import { Controller, useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  createItemAction,
  updateItemAction,
} from "@/lib/server-actions/item.server-action";
import { Textarea } from "@/components/ui/textarea";

interface IItemDialogProps {
  open: boolean;
  onClose: () => void;
  item?: any | null;
}

type FormValues = {
  name: string;
  price: string;
  description?: string;
};

const ItemDialog: React.FC<IItemDialogProps> = ({ open, onClose, item }) => {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      name: "",
      price: "",
      description: "",
    },
  });

  const [isPending, startTransition] = useTransition();

  const onSubmit = (data: FormValues) => {
    startTransition(async () => {
      const result = item?._id
        ? await updateItemAction(item._id, data)
        : await createItemAction(data);

      if (result.success) {
        onClose();
        reset();
        toast.success("Item saved successfully");
      } else {
        toast.error("Request failed", {
          description: result.error || "Something went wrong",
        });
      }
    });
  };

  // Reset when editing
  useEffect(() => {
    if (!open) return;

    if (item) {
      reset({
        name: item.name,
        price: item.price,
        description: item.description,
      });
    } else {
      reset({
        name: "",
        price: "",
        description: "",
      });
    }
  }, [item, reset, open]);

  const isSubmitting = isPending;

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen) {
          onClose();
          reset();
        }
      }}
    >
      <DialogContent className="no-scrollbar max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{item ? "Edit" : "Add New"} Item</DialogTitle>
          <DialogDescription>
            {item
              ? "Update the item's information below."
              : "Create a new item."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          <div className="space-y-2">
            <Label>Item Name *</Label>

            <Input
              type="text"
              placeholder="Shalwar Kameez"
              disabled={isSubmitting}
              {...register("name", {
                required: "Name is required",
                validate: (value) =>
                  value.trim().length > 0 || "Name is required",
              })}
            />
            {errors.name && (
              <p className="text-sm text-red-500">{errors.name.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label>Price *</Label>

            <Input
              type="number"
              placeholder="2700"
              disabled={isSubmitting}
              {...register("price", {
                required: "Price is required",
                min: {
                  value: 1,
                  message: "Price must be greater than 0",
                },
              })}
            />
            {errors.price && (
              <p className="text-sm text-red-500">{errors.price.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label> Description</Label>

            <Textarea
              placeholder="Simple stiching for shalwar kameez"
              disabled={isSubmitting}
              {...register("description")}
            />
            {errors.description && (
              <p className="text-sm text-red-500">
                {errors.description.message}
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                onClose();
                reset();
              }}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {" "}
              {isSubmitting ? "Saving..." : "Save"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ItemDialog;
