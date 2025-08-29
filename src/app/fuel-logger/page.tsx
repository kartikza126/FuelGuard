"use client";

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, Droplets, PlusCircle } from 'lucide-react';
import type { FuelLog } from '@/lib/types';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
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
    required_error: 'A date is required.',
  }),
  fuelType: z.string({
    required_error: 'Please select a fuel type.',
  }),
  cost: z.coerce.number().min(0, { message: 'Cost cannot be negative.' }),
  liters: z.coerce.number().min(0, { message: 'Liters cannot be negative.' }).optional(),
  notes: z.string().optional(),
});

type LogFormValues = z.infer<typeof LogFormSchema>;

const initialLogs: FuelLog[] = [
    { id: '1', date: new Date(2024, 4, 10), fuelType: 'E20', cost: 1000, liters: 10.5, notes: 'Filled at Indian Oil, Gomti Nagar.'},
    { id: '2', date: new Date(2024, 4, 25), fuelType: 'E20', cost: 1100, liters: 11.2, notes: 'Emergency fill at unknown station.'},
];

export default function FuelLoggerPage() {
  const [logs, setLogs] = useState<FuelLog[]>(initialLogs);
  const form = useForm<LogFormValues>({
    resolver: zodResolver(LogFormSchema),
  });

  function onSubmit(data: LogFormValues) {
    const newLog: FuelLog = {
      id: new Date().toISOString(),
      ...data,
    };
    setLogs([newLog, ...logs]);
    form.reset({ fuelType: '', cost: undefined, liters: undefined, notes: '' });
  }

  return (
    <>
      <PageHeader title="Fuel Logger" />
      <main className="flex-1 p-4 sm:p-6 grid gap-4 md:grid-cols-3">
        <div className="md:col-span-1">
          <Card className="bg-card/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Add New Fuel Log</CardTitle>
              <CardDescription>
                Record a new fuel purchase for your vehicle.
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
                        <FormLabel>Fill-up Date</FormLabel>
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
                    name="fuelType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Fuel Type</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a fuel type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="E10">E10 Petrol</SelectItem>
                            <SelectItem value="E20">E20 Petrol</SelectItem>
                            <SelectItem value="Premium">Premium Petrol</SelectItem>
                            <SelectItem value="Diesel">Diesel</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="cost"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Total Cost (₹)</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="e.g., 2000" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="liters"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Liters (Optional)</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="e.g., 20.5" {...field} />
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
              <CardTitle>Fuel History</CardTitle>
              <CardDescription>
                A log of all fuel purchases for your vehicle.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Fuel Type</TableHead>
                      <TableHead>Notes</TableHead>
                      <TableHead className="text-right">Cost</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {logs.length > 0 ? (
                      logs.map((log) => (
                        <TableRow key={log.id}>
                          <TableCell>{format(log.date, 'MMM d, yyyy')}</TableCell>
                          <TableCell className="font-medium">
                            <span className="bg-secondary text-secondary-foreground px-2 py-1 rounded-md text-xs">{log.fuelType}</span>
                          </TableCell>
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
                          No fuel logs yet. Add one to get started.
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
