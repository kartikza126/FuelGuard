import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FuelLocatorClient } from './fuel-locator-client';

export default function FuelLocatorPage() {
  return (
    <>
      <PageHeader title="E10 Fuel Station Locator" />
      <main className="flex-1 p-4 sm:p-6">
        <Card className="bg-card/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Find E10 Fuel Stations in India</CardTitle>
            <CardDescription>
              This map shows nearby E10 fuel stations. Use these as a safer alternative if your vehicle is not E20 compatible. The map will center on your location if you grant permission.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FuelLocatorClient />
          </CardContent>
        </Card>
      </main>
    </>
  );
}
