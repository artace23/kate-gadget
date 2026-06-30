import React from "react";

export function ProductCardSkeleton() {
  return (
    <div className="bg-card rounded-3xl border border-border overflow-hidden">
      <div className="aspect-square bg-muted animate-pulse" />
      <div className="p-5 space-y-3">
        <div className="h-3 w-20 bg-muted rounded animate-pulse" />
        <div className="h-5 w-3/4 bg-muted rounded animate-pulse" />
        <div className="h-4 w-full bg-muted rounded animate-pulse" />
        <div className="h-7 w-24 bg-muted rounded animate-pulse" />
        <div className="grid grid-cols-2 gap-2 pt-3">
          <div className="h-10 bg-muted rounded-xl animate-pulse" />
          <div className="h-10 bg-muted rounded-xl animate-pulse" />
        </div>
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => <ProductCardSkeleton key={i} />)}
    </div>
  );
}