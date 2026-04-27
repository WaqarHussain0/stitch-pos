"use client";

import { CustomBreadcrumb } from "@/components/common/CustomBreadcrumb";
import Row from "@/components/common/Row";
import TextElement from "@/components/common/TextElement";
import ItemDialog from "@/components/feature/item/Item.dialog";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import PAGE_ROUTES from "@/constants/page-routes.constant";
import { useDebouncedSearch } from "@/hooks/useDebouncedSearch.hook";
import { PlusIcon, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";

interface IItemWrapperProps {
  children: React.ReactNode;
}

const ItemWrapper: React.FC<IItemWrapperProps> = ({ children }) => {
  const router = useRouter();

  const { searchInput, handleSearchChange, clearSearch } = useDebouncedSearch();

  const [showItemDialog, setShowItemDialog] = useState<boolean>(false);
  const handleCloseDialog = useCallback(
    () => setShowItemDialog((prev) => !prev),
    [],
  );

  const handleClearFilter = () => {
    clearSearch();
    router.push(PAGE_ROUTES.items);
  };

  // Function to update URL query params
  const updateQueryParams = useCallback(
    (page: number, search?: string) => {
      const params = new URLSearchParams();
      if (page) params.set("page", page.toString());
      if (search) params.set("search", search);
      router.replace(`${PAGE_ROUTES.items}?${params.toString()}`);
    },
    [router],
  );

  const handleSearch = useCallback(
    (value: string) => {
      handleSearchChange(value);
      updateQueryParams(1, value);
    },
    [handleSearchChange, updateQueryParams],
  );

  return (
    <div className="w-full space-y-2">
      <Row className="flex-col items-start justify-between space-y-3 md:flex-row md:items-center md:space-y-0">
        <Row className="flex-col items-start">
          <TextElement as="h3" className="">
            {" "}
            All Items
          </TextElement>
          <TextElement as="p" className="text-[#5a6070]">
            Manage your items here
          </TextElement>
        </Row>

        <Button className="" onClick={handleCloseDialog}>
          <PlusIcon className="size-4" />
          Add Item
        </Button>
      </Row>

      <CustomBreadcrumb
        items={[
          { label: "Dashboard", linkTo: PAGE_ROUTES.dashboard },
          { label: "Items" },
        ]}
      />

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-end gap-2">
            <div className="space-y-2">
              <Label>Name</Label>

              <div className="relative">
                <Search className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2 transform" />
                <form
                  onSubmit={(e) => {
                    e.preventDefault(); // prevent page reload
                  }}
                >
                  <Input
                    placeholder="Search by name"
                    className="w-44 pl-8 md:w-80"
                    value={searchInput}
                    onChange={(e) => handleSearch(e.target.value)}
                  />
                </form>
              </div>
            </div>

            <TextElement
              className={` ${!searchInput ? "hidden" : ""}`}
              as="span"
              onClick={handleClearFilter}
            >
              Clear All
            </TextElement>
          </div>
        </CardHeader>
      </Card>
      {children}

      {showItemDialog && (
        <ItemDialog onClose={handleCloseDialog} open={showItemDialog} />
      )}
    </div>
  );
};

export default ItemWrapper;
