
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Sparkles } from 'lucide-react';

export default function FuelLocatorPage() {
  return (
    <>
      <PageHeader title="E10 Fuel Station Locator" />
      <main className="flex-1 p-4 sm:p-6 flex items-center justify-center">
        <Card className="max-w-2xl mx-auto bg-card/80 backdrop-blur-sm text-center">
           <CardHeader>
            <div className="flex justify-center mb-4">
              <div className="relative">
                <MapPin className="h-16 w-16 text-primary" />
                <Sparkles className="h-6 w-6 text-yellow-400 absolute -top-2 -right-2 animate-pulse" />
              </div>
            </div>
            <CardTitle>Interactive Map Coming Soon!</CardTitle>
            <CardDescription>
              Our nationwide E10 fuel station locator is currently under construction. We're building a powerful, easy-to-use map to help you find safe fuel alternatives.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              You'll soon be able to search for stations and even contribute to our community-sourced data. Thank you for your patience!
            </p>
          </CardContent>
        </Card>
      </main>
    </>
  );
}
