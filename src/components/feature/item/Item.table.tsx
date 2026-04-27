/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Edit, MoreHorizontal, Trash } from "lucide-react";
import { useCallback, useMemo, useState, useTransition } from "react";

import { toast } from "sonner";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";
import TextElement from "@/components/common/TextElement";
import { deleteItemAction } from "@/lib/server-actions/item.server-action";
import ItemDialog from "./Item.dialog";

interface IItemTableProps {
  items: any[];
  className?: string;
}

const ItemTable: React.FC<IItemTableProps> = ({ items, className }) => {
  const [isPending, startTransition] = useTransition();

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any | null>(null);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const handleCloseDialog = useCallback(
    () => setIsEditModalOpen((prev) => !prev),
    [],
  );

  const columns = useMemo(
    () => [
      {
        label: "Name",
      },
      {
        label: "Price",
      },

      {
        label: "Description",
      },

      {
        label: "Actions",
      },
    ],
    [],
  );

  const getActions = (item: any) => {
    return [
      {
        label: "Edit",
        onClick: () => {
          setSelectedItem(item);
          setIsEditModalOpen(true);
        },
        separatorAfter: false,
        show: true,
        icon: Edit,
      },

      {
        label: "Delete",
        onClick: () => {
          setIsDeleteModalOpen(true);
          setSelectedItem(item);
        },
        show: true,
        separatorAfter: false,
        icon: Trash,
      },
    ];
  };

  const handleDelete = (item: any | null) => {
    if (!item?._id) return;

    startTransition(async () => {
      const result = await deleteItemAction(item._id);

      if (result.success) {
        toast.success("Item deleted successfully");
        setIsDeleteModalOpen(false);
        setSelectedItem(null);
      } else {
        toast.error("Failed to delete item", {
          description: result.error,
        });
      }
    });
  };
  return (
    <div className={`${className}`}>
      <Table className="">
        <TableHeader className="bg-slate-100">
          <TableRow>
            {columns.map((column) => (
              <TableHead key={column.label}>{column.label}</TableHead>
            ))}
          </TableRow>
        </TableHeader>

        <TableBody>
          {items.length > 0 ? (
            items.map((item) => (
              <TableRow key={item.name} className="">
                <TableCell className="flex items-center gap-1 capitalize">
                  {item?.name}
                </TableCell>

                <TableCell className="">{item?.price}</TableCell>

                <TableCell className="">{item?.description}</TableCell>

                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="size-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      {getActions(item)
                        ?.filter((action) => action.show)
                        .map((action) => (
                          <div key={action.label}>
                            <DropdownMenuItem onClick={action.onClick}>
                              {action.icon && (
                                <action.icon className="mr-2 size-4" />
                              )}
                              {action.label}
                            </DropdownMenuItem>
                            {action.separatorAfter && <DropdownMenuSeparator />}
                          </div>
                        ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center">
                <TextElement as="p" className="text-center">
                  No results.
                </TextElement>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      {isEditModalOpen && (
        <ItemDialog
          onClose={handleCloseDialog}
          open={isEditModalOpen}
          item={selectedItem}
        />
      )}

      {/* Delete Modal */}
      <AlertDialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="capitalize">
              Delete {selectedItem?.name}
            </AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogDescription>
            Are you sure you want to delete this item?
          </AlertDialogDescription>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="!bg-destructive hover:bg-destructive/90"
              onClick={() => handleDelete(selectedItem)}
              disabled={isPending}
            >
              {isPending ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default ItemTable;
