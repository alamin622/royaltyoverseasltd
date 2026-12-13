import { CardSkeleton, Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div>
      <div className="bg-hero pb-20 pt-40">
        <div className="mx-auto max-w-[1280px] space-y-5 px-4 sm:px-6 lg:px-8">
          <Skeleton className="h-4 w-40 !bg-white/10" />
          <Skeleton className="h-12 w-3/4 max-w-xl !bg-white/10" />
          <Skeleton className="h-5 w-2/3 max-w-lg !bg-white/10" />
        </div>
      </div>
      <div className="mx-auto grid max-w-[1280px] gap-6 px-4 py-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton className="hidden lg:block" />
      </div>
    </div>
  );
}
