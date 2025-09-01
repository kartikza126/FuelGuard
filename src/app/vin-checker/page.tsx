
"use client";

import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Rocket, Sparkles } from 'lucide-react';

export default function VinCheckerPage() {
  return (
    <>
      <PageHeader title="Compatibility Checker" />
      <main className="flex-1 p-4 sm:p-6 flex items-center justify-center">
        <Card className="max-w-2xl mx-auto bg-card/80 backdrop-blur-sm text-center">
          <CardHeader>
            <div className="flex justify-center mb-4">
              <div className="relative">
                <Rocket className="h-16 w-16 text-primary" />
                <Sparkles className="h-6 w-6 text-yellow-400 absolute -top-2 -right-2 animate-pulse" />
              </div>
            </div>
            <CardTitle>Feature Launching Soon!</CardTitle>
            <CardDescription>
              Our advanced Compatibility Checker is getting its final tune-up. Soon, you'll be able to check your vehicle's E20 compatibility instantly.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              We're working on integrating a reliable data source to give you the most accurate results. Stay tuned for the update!
            </p>
          </CardContent>
        </Card>
      </main>
    </>
  );
}
