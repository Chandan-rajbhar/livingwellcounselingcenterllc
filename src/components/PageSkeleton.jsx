import React from 'react';

export function getSkeletonVariant(pathname) {
  if (pathname === '/') return 'home';
  if (pathname === '/team') return 'team';
  if (pathname === '/profile') return 'profile';
  if (
    pathname === '/articles' ||
    pathname === '/conditions' ||
    pathname === '/specialties' ||
    pathname === '/services' ||
    pathname === '/my-bookings' ||
    pathname === '/notifications'
  ) {
    return 'list';
  }
  if (
    pathname === '/contact' ||
    pathname === '/payment' ||
    pathname === '/edit-profile' ||
    pathname === '/personal-details'
  ) {
    return 'form';
  }
  return 'detail';
}

function HomeSkeleton() {
  return (
    <div className="pb-6 space-y-5" aria-busy="true" aria-label="Loading page">
      {/* Hero Skeleton */}
      <div className="px-4 pt-6 pb-8 bg-[#134e4a]/10 space-y-3">
        <div className="skeleton h-6 w-3/4 mx-auto rounded-lg" />
        <div className="skeleton h-4 w-1/2 mx-auto rounded-lg" />
        <div className="skeleton h-3.5 w-4/5 mx-auto rounded-lg" />
        <div className="grid grid-cols-2 gap-2.5 pt-2">
          <div className="skeleton h-10 w-full rounded-full" />
          <div className="skeleton h-10 w-full rounded-full" />
        </div>
      </div>

      {/* Section Heading + Cards */}
      <div className="px-4 space-y-3">
        <div className="skeleton h-3 w-28 rounded-md" />
        <div className="skeleton h-6 w-2/3 rounded-lg" />
        <div className="grid grid-cols-2 gap-3 pt-1">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-2xl border border-[#134e4a]/10 p-2.5 space-y-2.5">
              <div className="skeleton h-28 w-full rounded-xl" />
              <div className="skeleton h-4 w-3/4 rounded-md" />
              <div className="skeleton h-3 w-1/2 rounded-md" />
            </div>
          ))}
        </div>
      </div>

      {/* Horizontal Carousel Skeleton */}
      <div className="px-4 space-y-3">
        <div className="skeleton h-5 w-40 rounded-lg" />
        <div className="flex gap-3 overflow-hidden">
          {[0, 1].map((i) => (
            <div key={i} className="w-44 shrink-0 bg-white rounded-2xl border border-[#134e4a]/10 p-2.5 space-y-2">
              <div className="skeleton h-32 w-full rounded-xl" />
              <div className="skeleton h-4 w-4/5 rounded-md" />
              <div className="skeleton h-3 w-1/2 rounded-md" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TeamSkeleton() {
  return (
    <div className="pb-6" aria-busy="true" aria-label="Loading therapists">
      <div className="px-5 pt-6 pb-4 flex flex-col items-center space-y-2">
        <div className="skeleton h-7 w-52 rounded-lg" />
        <div className="skeleton h-4 w-64 rounded-md" />
      </div>

      <div className="px-4 pb-4">
        <div className="grid grid-cols-2 gap-3">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-[#134e4a]/10 p-2.5 space-y-2.5"
            >
              <div className="skeleton h-40 w-full rounded-xl" />
              <div className="skeleton h-4 w-3/4 mx-auto rounded-md" />
              <div className="skeleton h-3 w-1/2 mx-auto rounded-md" />
              <div className="skeleton h-3.5 w-20 mx-auto rounded-md mt-1" />
            </div>
          ))}
        </div>
        <div className="skeleton h-11 w-full rounded-full mt-4" />
      </div>
    </div>
  );
}

function ProfileSkeleton() {
  return (
    <div className="p-4 space-y-4 pb-10" aria-busy="true" aria-label="Loading profile">
      <div className="rounded-3xl bg-white border border-[#134e4a]/12 p-5 flex flex-col items-center space-y-3">
        <div className="skeleton w-20 h-20 rounded-full shrink-0" />
        <div className="skeleton h-5 w-40 rounded-lg" />
        <div className="skeleton h-3.5 w-48 rounded-md" />
        <div className="skeleton h-9 w-36 rounded-full" />
      </div>

      <div className="rounded-3xl bg-white border border-[#134e4a]/12 p-4 space-y-3">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-3 py-1">
            <div className="skeleton w-9 h-9 rounded-xl shrink-0" />
            <div className="flex-1 space-y-1.5">
              <div className="skeleton h-4 w-1/2 rounded-md" />
              <div className="skeleton h-3 w-3/4 rounded-md" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ListSkeleton() {
  return (
    <div className="pb-6" aria-busy="true" aria-label="Loading list">
      <div className="px-5 pt-6 pb-4 flex flex-col items-center space-y-2">
        <div className="skeleton h-7 w-48 rounded-lg" />
        <div className="skeleton h-4 w-64 rounded-md" />
      </div>

      <div className="px-4 space-y-3">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="flex items-center gap-3.5 p-3 bg-white rounded-2xl border border-[#134e4a]/10"
          >
            <div className="skeleton w-20 h-20 rounded-xl shrink-0" />
            <div className="flex-1 space-y-2">
              <div className="skeleton h-4 w-5/6 rounded-md" />
              <div className="skeleton h-3 w-2/3 rounded-md" />
              <div className="skeleton h-3 w-1/3 rounded-md" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FormSkeleton() {
  return (
    <div className="p-4 space-y-4 pb-8" aria-busy="true" aria-label="Loading form">
      <div className="pt-2 space-y-2 text-center flex flex-col items-center">
        <div className="skeleton h-7 w-48 rounded-lg" />
        <div className="skeleton h-4 w-64 rounded-md" />
      </div>

      <div className="bg-white rounded-3xl border border-[#134e4a]/10 p-4 space-y-3.5">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="space-y-1.5">
            <div className="skeleton h-3.5 w-24 rounded-md" />
            <div className="skeleton h-11 w-full rounded-xl" />
          </div>
        ))}
        <div className="skeleton h-24 w-full rounded-xl" />
        <div className="skeleton h-11 w-full rounded-full mt-2" />
      </div>
    </div>
  );
}

function DetailSkeleton() {
  return (
    <div className="pb-6 space-y-4" aria-busy="true" aria-label="Loading details">
      <div className="px-5 pt-6 pb-5 bg-[#eef3f0]/60 space-y-3">
        <div className="skeleton h-52 w-full rounded-2xl" />
        <div className="skeleton h-3 w-28 rounded-md" />
        <div className="skeleton h-7 w-3/4 rounded-lg" />
        <div className="skeleton h-4 w-full rounded-md" />
        <div className="skeleton h-4 w-5/6 rounded-md" />
      </div>

      <div className="px-4 space-y-3">
        <div className="bg-white rounded-2xl border border-[#134e4a]/10 p-4 space-y-2.5">
          <div className="skeleton h-5 w-1/2 rounded-md" />
          <div className="skeleton h-3.5 w-full rounded-md" />
          <div className="skeleton h-3.5 w-11/12 rounded-md" />
          <div className="skeleton h-3.5 w-4/5 rounded-md" />
        </div>
        <div className="bg-white rounded-2xl border border-[#134e4a]/10 p-4 space-y-2.5">
          <div className="skeleton h-5 w-2/5 rounded-md" />
          <div className="skeleton h-3.5 w-full rounded-md" />
          <div className="skeleton h-3.5 w-3/4 rounded-md" />
        </div>
      </div>
    </div>
  );
}

export default function PageSkeleton({ variant = 'detail' }) {
  switch (variant) {
    case 'home':
      return <HomeSkeleton />;
    case 'team':
      return <TeamSkeleton />;
    case 'profile':
      return <ProfileSkeleton />;
    case 'list':
      return <ListSkeleton />;
    case 'form':
      return <FormSkeleton />;
    default:
      return <DetailSkeleton />;
  }
}
