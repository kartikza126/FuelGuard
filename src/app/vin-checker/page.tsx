
"use client";

import { PageHeader } from '@/components/page-header';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AiAssistant } from './ai-assistant';
import { PlateChecker } from './plate-checker';
import { Bot, Car } from 'lucide-react';

export default function CompatibilityPage() {
  return (
    <>
      <PageHeader title="Compatibility Checker" />
      <main className="flex-1 p-4 sm:p-6 flex-col items-center justify-center">
         <Card className="max-w-4xl mx-auto bg-card/80 backdrop-blur-sm">
           <CardHeader>
            <CardTitle>E20 Compatibility Check</CardTitle>
            <CardDescription>
              Check if your vehicle is compatible with E20 fuel using its license plate or by talking to our AI assistant.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="plate" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="plate">
                  <Car className="mr-2 h-4 w-4" />
                  Check by Plate
                </TabsTrigger>
                <TabsTrigger value="ai">
                  <Bot className="mr-2 h-4 w-4" />
                  AI Assistant
                </TabsTrigger>
              </TabsList>
              <TabsContent value="plate" className="mt-4">
                <PlateChecker />
              </TabsContent>
              <TabsContent value="ai" className="mt-4">
                <AiAssistant />
              </TabsContent>
            </Tabs>
          </CardContent>
         </Card>
      </main>
    </>
  );
}
