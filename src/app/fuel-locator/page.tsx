
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { MapPin } from 'lucide-react';

export default function FuelLocatorPage() {
  return (
    <>
      <PageHeader title="E10 Fuel Station Locator" />
      <main className="flex-1 p-4 sm:p-6">
        <div className="flex flex-col items-center justify-center h-[70vh] text-center p-8 rounded-lg border bg-card/80 backdrop-blur-sm">
          <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
            <MapPin className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Feature Coming Soon!</h2>
          <p className="text-muted-foreground max-w-md">
            Our interactive map to find reliable E10 fuel stations near you is currently under construction. We're working hard to bring this feature to you as soon as possible.
          </p>
        </div>
      </main>
    </>
  );
}
