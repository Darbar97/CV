import React from 'react';
import { Skeleton } from './Skeleton';

export const SocialCardSkeleton: React.FC = () => {
  return (
    <div className="flex items-center gap-4 p-5 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-white/5 shadow-xs dark:shadow-none">
      {/* Icon placeholder */}
      <Skeleton variant="rounded" className="w-[30px] h-[30px] rounded-lg shrink-0" />

      {/* Name & username placeholders */}
      <div className="text-left flex-1 min-w-0 space-y-1.5">
        <Skeleton variant="text" className="w-24 h-4 my-0" />
        <Skeleton variant="text" className="w-32 h-3 my-0" />
      </div>

      {/* Arrow icon placeholder */}
      <Skeleton variant="circular" className="w-[18px] h-[18px] shrink-0" />
    </div>
  );
};

export const SocialLinksSkeleton: React.FC<{ count?: number }> = ({ count = 4 }) => {
  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
      role="status"
      aria-label="Loading social links"
    >
      <span className="sr-only">Loading social links...</span>
      {Array.from({ length: count }).map((_, index) => (
        <SocialCardSkeleton key={index} />
      ))}
    </div>
  );
};
