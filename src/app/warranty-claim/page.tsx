"use client";

import { useFormState } from "react-dom";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { assessWarrantyClaimMerit, AssessWarrantyClaimMeritOutput } from "@/ai/flows/assess-warranty-claim-merit";

import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, Wand2, FileText } from "lucide-react";

const schema = z.object({
  serviceLogs: z.string().min(1, "Service logs are required."),
  fuelLogs: z.string().min(1, "Fuel logs are required."),
});

type FormData = z.infer<typeof schema>;

type FormState = {
  result: AssessWarrantyClaimMeritOutput | null;
  error: string | null;
};

async function assessClaimAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  try {
    const validatedData = schema.safeParse(formData);
    if (!validatedData.success) {
      return { result: null, error: "Invalid data provided." };
    }

    const result = await assessWarrantyClaimMerit({
      serviceLogs: validatedData.data.serviceLogs,
      fuelLogs: validatedData.data.fuelLogs,
    });

    return { result, error: null };
  } catch (e: any) {
    return { result: null, error: e.message || "An unexpected error occurred." };
  }
}

const initialState: FormState = {
  result: null,
  error: null,
};

export default function WarrantyClaimPage() {
  const [state, formAction] = useFormState(assessClaimAction, initialState);

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      serviceLogs: `[{"date": "2024-05-15", "service": "Engine diagnostic", "notes": "Customer reports rough idling and poor performance."}, {"date": "2024-06-01", "service": "Fuel system inspection", "notes": "Found signs of corrosion in fuel lines. Suspected E20 fuel damage."}]`,
      fuelLogs: `[{"date": "2024-05-10", "fuelType": "E20", "gallons": 10.5}, {"date": "2024-05-25", "fuelType": "E20", "gallons": 11.2}]`,
    },
  });

  const { isSubmitting } = form.formState;

  return (
    <>
      <PageHeader title="Warranty Claim Assessment" />
      <main className="flex-1 p-4 sm:p-6 grid gap-6 md:grid-cols-2">
        <Card className="bg-card/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Assess Your Claim</CardTitle>
            <CardDescription>
              Provide your service and fuel logs in JSON format. Our AI will analyze them to assess the merit of a warranty claim related to E20 fuel.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form
                action={() => form.handleSubmit((data) => formAction(data))()}
                className="space-y-6"
              >
                <FormField
                  control={form.control}
                  name="serviceLogs"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Service Logs (JSON format)</FormLabel>
                      <FormControl>
                        <Textarea {...field} rows={8} placeholder="Paste your service logs here..." />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="fuelLogs"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Fuel Logs (JSON format)</FormLabel>
                      <FormControl>
                        <Textarea {...field} rows={8} placeholder="Paste your fuel logs here..." />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isSubmitting} className="glowing-btn">
                  {isSubmitting ? (
                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Assessing...</>
                  ) : (
                    <><Wand2 className="mr-2 h-4 w-4" /> Assess Claim Merit</>
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
        
        <div className="space-y-6">
          <Card className="bg-card/80 backdrop-blur-sm">
            <CardHeader>
                <div className="flex items-center gap-3">
                    <div className="bg-primary/10 p-2 rounded-full">
                        <FileText className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>AI Assessment Result</CardTitle>
                </div>
            </CardHeader>
            <CardContent>
              {isSubmitting && (
                <div className="flex flex-col items-center justify-center p-8 text-center">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  <p className="mt-4 text-muted-foreground">Analyzing your logs... Please wait.</p>
                </div>
              )}
              {state.error && (
                <Alert variant="destructive">
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>{state.error}</AlertDescription>
                </Alert>
              )}
              {state.result && (
                <div className="prose prose-sm max-w-none dark:prose-invert">
                  <p>{state.result.claimMerit}</p>
                </div>
              )}
              {!isSubmitting && !state.result && !state.error && (
                <div className="text-center text-muted-foreground p-8">
                  Your assessment will appear here after you submit your logs.
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  );
}
