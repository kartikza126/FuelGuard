"use client";

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { ShieldCheck, ShieldAlert, AlertTriangle, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { PageHeader } from '@/components/page-header';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AiAssistant } from './ai-assistant';

const PlateFormSchema = z.object({
  plateNumber: z.string().min(4, { message: 'License plate must be at least 4 characters.' }).max(13, {message: "License plate cannot be more than 13 characters."}).regex(/^[A-Z]{2}[ -]?[0-9]{1,2}(?:[ -]?[A-Z])?(?:[ -]?[A-Z]*)?[ -]?[0-9]{4}$/i, { message: 'Please enter a valid Indian license plate format.' }),
});

type PlateFormValues = z.infer<typeof PlateFormSchema>;

type CompatibilityResult = {
  status: 'compatible' | 'incompatible' | 'unknown';
  message: string;
} | null;

export default function VinCheckerPage() {
  const [result, setResult] = useState<CompatibilityResult>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<PlateFormValues>({
    resolver: zodResolver(PlateFormSchema),
    defaultValues: {
      plateNumber: '',
    },
  });

  function onSubmit(data: PlateFormValues) {
    setIsLoading(true);
    setResult(null);

    const plateNumber = data.plateNumber.toUpperCase().replace(/[\s-]/g, '');

    // Simulate an API call
    setTimeout(() => {
      // Mock logic: compatibility based on a character in the plate
      if (plateNumber.includes('A') || plateNumber.includes('B') || plateNumber.includes('C')) {
        setResult({
          status: 'compatible',
          message: `Vehicle with license plate ${data.plateNumber} is likely compatible with E20 fuel. Please consult your manufacturer's guidelines for confirmation.`,
        });
      } else if (plateNumber.includes('X') || plateNumber.includes('Y') || plateNumber.includes('Z')) {
        setResult({
          status: 'incompatible',
          message: `Vehicle with license plate ${data.plateNumber} is likely NOT compatible with E20 fuel. Using E20 may void your warranty.`,
        });
      } else {
        setResult({
          status: 'unknown',
          message: `Compatibility for vehicle with license plate ${data.plateNumber} is unknown. We recommend checking your owner's manual or contacting the manufacturer directly.`,
        });
      }
      setIsLoading(false);
    }, 1500);
  }

  const ResultIcon = {
    compatible: <ShieldCheck className="h-4 w-4" />,
    incompatible: <ShieldAlert className="h-4 w-4" />,
    unknown: <AlertTriangle className="h-4 w-4" />,
  }[result?.status ?? 'unknown'];
  
  const alertVariant = {
    compatible: 'default',
    incompatible: 'destructive',
    unknown: 'default',
  }[result?.status ?? 'unknown'] as "default" | "destructive" | null | undefined;
  

  return (
    <>
      <PageHeader title="Compatibility Checker" />
      <main className="flex-1 p-4 sm:p-6">
        <Tabs defaultValue="plate" className="max-w-2xl mx-auto">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="plate">
              <ShieldCheck className="mr-2 h-4 w-4" /> Plate Checker
            </TabsTrigger>
            <TabsTrigger value="ai">
              <Sparkles className="mr-2 h-4 w-4" /> AI Assistant
            </TabsTrigger>
          </TabsList>
          <TabsContent value="plate">
            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>E20 Fuel Compatibility</CardTitle>
                <CardDescription>
                  Enter your vehicle's license plate number to check if your vehicle is likely compatible with E20 fuel.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="plateNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>License Plate Number</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., MH 12 AB 1234" {...field} />
                          </FormControl>
                          <FormDescription>
                            Enter the license plate number as it appears on your vehicle.
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" disabled={isLoading} className="glowing-btn">
                      {isLoading ? 'Checking...' : 'Check Compatibility'}
                    </Button>
                  </form>
                </Form>

                {result && (
                  <Alert variant={alertVariant} className="mt-6">
                    {ResultIcon}
                    <AlertTitle>
                      {result.status.charAt(0).toUpperCase() + result.status.slice(1)}
                    </AlertTitle>
                    <AlertDescription>{result.message}</AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="ai">
            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>AI Compatibility Assistant</CardTitle>
                <CardDescription>
                  Don't want to use your plate number? Describe your vehicle, and our AI assistant will ask questions to help determine its E20 compatibility.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <AiAssistant />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </>
  );
}
