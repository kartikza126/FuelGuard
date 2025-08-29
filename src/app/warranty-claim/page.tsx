"use client";

import { useState, useTransition } from "react";
import { assessWarrantyClaimMerit, AssessWarrantyClaimMeritOutput } from "@/ai/flows/assess-warranty-claim-merit";

import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, Wand2, FileText, Wrench, Droplets } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import type { ServiceLog, FuelLog } from "@/lib/types";
import { format } from "date-fns";

// Mock data, in a real app this would come from a database or global state
const mockServiceLogs: ServiceLog[] = [
    { id: 's1', date: new Date(2023, 10, 15), service: 'General Service & Oil Change', cost: 2500, notes: 'Synthetic oil used. Checked all fluid levels.'},
    { id: 's2', date: new Date(2024, 1, 20), service: 'Tire Puncture Repair', cost: 200, notes: 'Front left tire repaired.'},
    { id: 's3', date: new Date(2024, 5, 1), service: 'Fuel system inspection', cost: 1500, notes: 'Found signs of corrosion in fuel lines. Suspected E20 fuel damage.'},
];

const mockFuelLogs: FuelLog[] = [
    { id: 'f1', date: new Date(2024, 4, 10), fuelType: 'E20', cost: 1000, liters: 10.5, notes: 'Filled at Indian Oil, Gomti Nagar.'},
    { id: 'f2', date: new Date(2024, 4, 25), fuelType: 'E20', cost: 1100, liters: 11.2, notes: 'Emergency fill at unknown station.'},
];


export default function WarrantyClaimPage() {
  const [isPending, startTransition] = useTransition();
  const [selectedServiceLogs, setSelectedServiceLogs] = useState<string[]>([]);
  const [selectedFuelLogs, setSelectedFuelLogs] = useState<string[]>([]);
  const [result, setResult] = useState<AssessWarrantyClaimMeritOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleToggle = (id: string, type: 'service' | 'fuel') => {
    if (type === 'service') {
      setSelectedServiceLogs(prev => 
        prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
      );
    } else {
      setSelectedFuelLogs(prev => 
        prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
      );
    }
  };

  const handleSubmit = () => {
    setError(null);
    setResult(null);

    const serviceLogsToSubmit = mockServiceLogs.filter(log => selectedServiceLogs.includes(log.id));
    const fuelLogsToSubmit = mockFuelLogs.filter(log => selectedFuelLogs.includes(log.id));
    
    if (serviceLogsToSubmit.length === 0 && fuelLogsToSubmit.length === 0) {
        setError("Please select at least one service or fuel log to assess.");
        return;
    }

    startTransition(async () => {
      try {
        const res = await assessWarrantyClaimMerit({
          serviceLogs: JSON.stringify(serviceLogsToSubmit, null, 2),
          fuelLogs: JSON.stringify(fuelLogsToSubmit, null, 2),
        });
        setResult(res);
      } catch (e: any) {
        setError(e.message || "An unexpected error occurred.");
      }
    });
  };

  return (
    <>
      <PageHeader title="Warranty Claim Assessment" />
      <main className="flex-1 p-4 sm:p-6 grid gap-6 md:grid-cols-2">
        <Card className="bg-card/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Select Logs for Assessment</CardTitle>
            <CardDescription>
              Choose the relevant service and fuel logs from your history to be analyzed by our AI for your warranty claim.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold flex items-center mb-4"><Wrench className="mr-2 h-5 w-5 text-primary" /> Service Logs</h3>
              <div className="space-y-4 max-h-60 overflow-y-auto pr-2">
                {mockServiceLogs.map(log => (
                  <div key={log.id} className="flex items-center space-x-3 p-3 rounded-md border bg-muted/20">
                    <Checkbox id={`service-${log.id}`} onCheckedChange={() => handleToggle(log.id, 'service')} />
                    <Label htmlFor={`service-${log.id}`} className="flex-1 cursor-pointer">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{log.service}</span>
                        <span className="text-xs text-muted-foreground">{format(log.date, 'MMM d, yyyy')}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{log.notes}</p>
                    </Label>
                  </div>
                ))}
              </div>
            </div>
            
            <Separator />

            <div>
              <h3 className="text-lg font-semibold flex items-center mb-4"><Droplets className="mr-2 h-5 w-5 text-primary" /> Fuel Logs</h3>
               <div className="space-y-4 max-h-60 overflow-y-auto pr-2">
                {mockFuelLogs.map(log => (
                  <div key={log.id} className="flex items-center space-x-3 p-3 rounded-md border bg-muted/20">
                    <Checkbox id={`fuel-${log.id}`} onCheckedChange={() => handleToggle(log.id, 'fuel')} />
                    <Label htmlFor={`fuel-${log.id}`} className="flex-1 cursor-pointer">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">Filled {log.fuelType}</span>
                        <span className="text-xs text-muted-foreground">{format(log.date, 'MMM d, yyyy')}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{log.notes}</p>
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <Button onClick={handleSubmit} disabled={isPending} className="glowing-btn w-full">
              {isPending ? (
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Assessing...</>
              ) : (
                <><Wand2 className="mr-2 h-4 w-4" /> Assess Claim Merit</>
              )}
            </Button>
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
              {isPending && (
                <div className="flex flex-col items-center justify-center p-8 text-center">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  <p className="mt-4 text-muted-foreground">Analyzing your logs... Please wait.</p>
                </div>
              )}
              {error && (
                <Alert variant="destructive">
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              {result && (
                <div className="prose prose-sm max-w-none dark:prose-invert">
                  <p>{result.claimMerit}</p>
                </div>
              )}
              {!isPending && !result && !error && (
                <div className="text-center text-muted-foreground p-8">
                  Your assessment will appear here after you select logs and submit for analysis.
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  );
}
