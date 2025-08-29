"use client";

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, PlusCircle } from 'lucide-react';
import type { ServiceLog } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Textarea } from '@/components/ui/textarea';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';

const LogFormSchema = z.object({
  date: z.date({
    required_error: 'A service date is required.',
  }),
  service: z.string().min(2, {
    message: 'Service description must be at least 2 characters.',
  }),
  cost: z.coerce.number().min(0, { message: 'Cost cannot be negative.' }),
  notes: z.string().optional(),
});

type LogFormValues = z.infer<typeof LogFormSchema>;

const initialLogs: ServiceLog[] = [
    { id: '1', date: new Date(2023, 10, 15), service: 'General Service & Oil Change', cost: 2500, notes: 'Synthetic oil used. Checked all fluid levels.'},
    { id: '2', date: new Date(2024, 1, 20), service: 'Tire Puncture Repair', cost: 200, notes: 'Front left tire repaired.'},
];

export default function ServiceLoggerPage() {
  const [logs, setLogs] = useState<ServiceLog[]>(initialLogs);
  const form = useForm<LogFormValues>({
    resolver: zodResolver(LogFormSchema),
  });

  function onSubmit(data: LogFormValues) {
    const newLog: ServiceLog = {
      id: new Date().toISOString(),
      ...data,
    };
    setLogs([newLog, ...logs]);
    form.reset({ service: '', cost: undefined, notes: '' });
  }

  return (
    <>
      <PageHeader title="Service Logger" />
      <main className="flex-1 p-4 sm:p-6 grid gap-4 md:grid-cols-3">
        <div className="md:col-span-1">
          <Card className="bg-card/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Add New Service Log</CardTitle>
              <CardDescription>
                Record a new service or maintenance event for your vehicle.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="date"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel>Service Date</FormLabel>
                        <Popover>
                          <PopoverTrigger asChild>
                            <FormControl>
                              <Button
                                variant={'outline'}
                                className={cn(
                                  'w-full pl-3 text-left font-normal',
                                  !field.value && 'text-muted-foreground'
                                )}
                              >
                                {field.value ? (
                                  format(field.value, 'PPP')
                                ) : (
                                  <span>Pick a date</span>
                                )}
                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                              </Button>
                            </FormControl>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={field.value}
                              onSelect={field.onChange}
                              disabled={(date) =>
                                date > new Date() || date < new Date('1900-01-01')
                              }
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="service"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Service Performed</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., General Service" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="cost"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Cost (₹)</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="e.g., 2500" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="notes"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Notes (Optional)</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Add any additional details..."
                            className="resize-none"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="glowing-btn">
                    <PlusCircle className="mr-2 h-4 w-4" /> Add Log
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-2">
          <Card className="bg-card/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Service History</CardTitle>
              <CardDescription>
                A log of all maintenance and service events for your vehicle.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Service</TableHead>
                      <TableHead>Notes</TableHead>
                      <TableHead className="text-right">Cost</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {logs.length > 0 ? (
                      logs.map((log) => (
                        <TableRow key={log.id}>
                          <TableCell>{format(log.date, 'MMM d, yyyy')}</TableCell>
                          <TableCell className="font-medium">{log.service}</TableCell>
                          <TableCell className="text-muted-foreground">{log.notes}</TableCell>
                          <TableCell className="text-right">
                            {log.cost.toLocaleString('en-IN', {
                              style: 'currency',
                              currency: 'INR',
                            })}
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={4} className="h-24 text-center">
                          No service logs yet. Add one to get started.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  );
}
