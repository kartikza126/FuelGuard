"use client";

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { ShieldCheck, ShieldAlert, AlertTriangle } from 'lucide-react';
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

const VinFormSchema = z.object({
  vin: z.string().length(17, { message: 'VIN must be exactly 17 characters.' }).regex(/^[A-HJ-NPR-Z0-9]+$/i, { message: 'VIN contains invalid characters.' }),
});

type VinFormValues = z.infer<typeof VinFormSchema>;

type CompatibilityResult = {
  status: 'compatible' | 'incompatible' | 'unknown';
  message: string;
} | null;

export default function VinCheckerPage() {
  const [result, setResult] = useState<CompatibilityResult>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<VinFormValues>({
    resolver: zodResolver(VinFormSchema),
    defaultValues: {
      vin: '',
    },
  });

  function onSubmit(data: VinFormValues) {
    setIsLoading(true);
    setResult(null);

    // Simulate an API call
    setTimeout(() => {
      // Mock logic: compatibility based on a character in the VIN
      if (data.vin.includes('A') || data.vin.includes('B') || data.vin.includes('C')) {
        setResult({
          status: 'compatible',
          message: `Vehicle with VIN ${data.vin} is likely compatible with E20 fuel. Please consult your manufacturer's guidelines for confirmation.`,
        });
      } else if (data.vin.includes('X') || data.vin.includes('Y') || data.vin.includes('Z')) {
        setResult({
          status: 'incompatible',
          message: `Vehicle with VIN ${data.vin} is likely NOT compatible with E20 fuel. Using E20 may void your warranty.`,
        });
      } else {
        setResult({
          status: 'unknown',
          message: `Compatibility for vehicle with VIN ${data.vin} is unknown. We recommend checking your owner's manual or contacting the manufacturer directly.`,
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
      <PageHeader title="VIN Checker" />
      <main className="flex-1 p-4 sm:p-6">
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>E20 Fuel Compatibility</CardTitle>
            <CardDescription>
              Enter your 17-character Vehicle Identification Number (VIN) to check if your vehicle is likely compatible with E20 fuel.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="vin"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Vehicle Identification Number (VIN)</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your VIN" {...field} />
                      </FormControl>
                      <FormDescription>
                        You can find the VIN on your vehicle's dashboard or driver-side doorjamb.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading}>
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
      </main>
    </>
  );
}
