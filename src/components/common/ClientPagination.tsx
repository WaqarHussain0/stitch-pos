"use client";

import Pagination from "@/components/common/Pagination";
import { useRouter } from "next/navigation";

interface IClientPaginationProps {
  page: number;
  totalRecords: number;
  totalPages: number;
  pathname: string;
  filters?: Record<string, string | number | undefined>;
}

const ClientPagination = ({
  page,
  totalRecords,
  totalPages,
  pathname,
  filters = {},
}: IClientPaginationProps) => {
  const router = useRouter();

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams();

    // ✅ Add page
    params.set("page", newPage.toString());

    // ✅ Add all filters dynamically
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== "") {
        params.set(key, String(value));
      }
    });

    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <Pagination
      page={page}
      totalRecords={totalRecords}
      totalPage={totalPages}
      onPageChange={handlePageChange}
    />
  );
};

export default ClientPagination;
