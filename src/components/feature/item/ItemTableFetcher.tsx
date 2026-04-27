import { ItemService } from "@/backend/modules/item/services/item.service";
import ItemTable from "./Item.table";
import { Card, CardContent } from "@/components/ui/card";
import ClientPagination from "@/components/common/ClientPagination";
import PAGE_ROUTES from "@/constants/page-routes.constant";

const itemService = new ItemService();

interface IProps {
  page: number;
  search?: string;
}

const ItemTableFetcher = async ({ page, search }: IProps) => {
  const data = await itemService.findAll({
    page,
    limit: 1,
    search: search || "",
  });

  return (
    <Card className="p-0">
      <CardContent className="p-0">
        <ItemTable
          className="no-scrollbar h-[40vh] overflow-y-auto"
          items={data.data || []}
        />

        <ClientPagination
          page={page}
          totalPages={data.meta.totalPages}
          totalRecords={data.meta.totalRecords}
          pathname={PAGE_ROUTES.items}
          filters={{ search }}
        />
      </CardContent>
    </Card>
  );
};

export default ItemTableFetcher;
