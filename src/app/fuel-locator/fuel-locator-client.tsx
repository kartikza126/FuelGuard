"use client";

import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/skeleton';

const FuelMap = dynamic(() => import('./fuel-map'), {
  ssr: false,
  loading: () => <Skeleton className="h-[500px] w-full" />,
});

export function FuelLocatorClient() {
    return (
        <div className="h-[500px] w-full rounded-lg border overflow-hidden">
            <FuelMap />
        </div>
    )
}
