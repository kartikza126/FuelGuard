
"use client";

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { checkPlateCompatibility, CheckPlateCompatibilityOutput } from '@/ai/flows/check-plate-compatibility';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, Search, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';

const formSchema = z.object({
  plateNumber: z.string().min(4, 'Please enter a valid license plate.').regex(/^[A-Z]{2}[0-9]{1,2}[A-Z]{1,2}[0-9]{1,4}$/, 'Invalid Indian license plate format.'),
});
type FormValues = z.infer<typeof formSchema>;

export function PlateChecker() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<CheckPlateCompatibilityOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      plateNumber: '',
    },
    mode: 'onChange',
  });

  async function onSubmit(data: FormValues) {
    setError(null);
    setResult(null);
    startTransition(async () => {
      try {
        const result = await checkPlateCompatibility({ plateNumber: data.plateNumber.toUpperCase() });
        setResult(result);
      } catch (e) {
        setError('An error occurred while checking compatibility. Please try again.');
      }
    });
  }

  const getResultIcon = () => {
    if (!result) return null;
    switch (result.status) {
      case 'compatible':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'incompatible':
        return <XCircle className="h-5 w-5 text-destructive" />;
      case 'unknown':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
       <p className="text-sm text-muted-foreground text-center">
        Enter your vehicle's license plate number (e.g., DL3CBZ8617) to get an AI-powered compatibility assessment.
      </p>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-start gap-2 max-w-lg mx-auto">
          <FormField
            control={form.control}
            name="plateNumber"
            render={({ field }) => (
              <FormItem className="flex-1">
                <FormControl>
                  <Input
                    placeholder="Enter license plate..."
                    {...field}
                    onChange={(e) => field.onChange(e.target.value.toUpperCase())}
                    disabled={isPending}
                    className="bg-muted/40 focus-visible:ring-primary h-12 text-lg"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isPending || !form.formState.isValid} size="lg" className="glowing-btn h-12">
            {isPending ? 
              <Loader2 className="h-5 w-5 animate-spin" /> : 
              <Search className="h-5 w-5" />
            }
            <span className="sr-only">Check Plate</span>
          </Button>
        </form>
      </Form>

      <div className="max-w-lg mx-auto">
        {isPending && (
          <div className="flex flex-col items-center justify-center p-8 text-center rounded-lg border bg-card/50">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="mt-4 text-muted-foreground">AI is analyzing the plate... Please wait.</p>
          </div>
        )}
        {error && (
          <Alert variant="destructive">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        {result && (
           <Alert className={cn({
             'border-green-500/50 bg-green-500/10': result.status === 'compatible',
             'border-destructive/50 bg-destructive/10': result.status === 'incompatible',
             'border-yellow-500/50 bg-yellow-500/10': result.status === 'unknown',
           })}>
              <div className="flex items-start gap-3">
                {getResultIcon()}
                <div>
                  <AlertTitle className="font-semibold capitalize mb-1">Status: {result.status}</AlertTitle>
                  <AlertDescription>{result.message}</AlertDescription>
                </div>
              </div>
           </Alert>
        )}
      </div>
    </div>
  );
}

