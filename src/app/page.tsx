import { getQueryClient, trpc } from "@/trpc/server";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { Client } from "./client";
import { Suspense } from "react";

const Page = async () => {
  const queryClient = getQueryClient();

  await queryClient.prefetchQuery(
    trpc.aI.queryOptions({ text: "Arindam sexy PREFETCH" }),
  );

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Suspense fallback={"Loading..."}>
        <Client />
      </Suspense>
      <div className="font-bold text-rose-500">
        <div></div>
      </div>
    </HydrationBoundary>
  );
};

export default Page;
