import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/skeleton';

const FuelMap = dynamic(() => import('./fuel-map'), {
  ssr: false,
  loading: () => <Skeleton className="h-[500px] w-full" />,
});

export default function FuelLocatorPage() {
  return (
    <>
      <PageHeader title="E10 Fuel Station Locator" />
      <main className="flex-1 p-4 sm:p-6">
        <Card>
          <CardHeader>
            <CardTitle>Find E10 Fuel Stations</CardTitle>
            <CardDescription>
              This map shows nearby E10 fuel stations. Use these as a safer alternative if your vehicle is not E20 compatible.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[500px] w-full rounded-lg border overflow-hidden">
              <FuelMap />
            </div>
          </CardContent>
        </Card>
      </main>
    </>
  );
}
