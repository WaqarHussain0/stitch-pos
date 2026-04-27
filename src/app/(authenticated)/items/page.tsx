import ItemTableFetcher from "@/components/feature/item/ItemTableFetcher";
import { Suspense } from "react";
import ItemWrapper from "./Item.wrapper";

type SearchParams = Promise<{
  page?: string;
  search?: string;
}>;

const Page = async ({ searchParams }: { searchParams: SearchParams }) => {
  const { page = 1, search =''} = await searchParams;



  return (
    <ItemWrapper>
      <Suspense fallback={<>Loading...</>}>
        <ItemTableFetcher page={Number(page)} search={search} />
      </Suspense>
    </ItemWrapper>
  );
};

export default Page;
