
import { PageHeader } from '@/components/page-header';
import { FuelLocatorClient } from './fuel-locator-client';

export default function FuelLocatorPage() {
  return (
    <>
      <PageHeader title="E10 Fuel Station Locator" />
      <main className="flex-1 p-4 sm:p-6">
        <FuelLocatorClient />
      </main>
    </>
  );
}
