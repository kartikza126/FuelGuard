import Link from 'next/link';
import {
  BookOpen,
  FileText,
  MapPin,
  ShieldCheck,
  Wrench,
  ArrowRight,
  Droplets,
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/page-header';

const features = [
  {
    icon: ShieldCheck,
    title: 'Compatibility',
    description: 'Check if your vehicle is E20 compatible using its license plate or our AI assistant.',
    href: '/vin-checker',
  },
  {
    icon: MapPin,
    title: 'Fuel Locator',
    description: 'Find the nearest E10 fuel stations as a safe alternative to E20 fuel.',
    href: '/fuel-locator',
  },
  {
    icon: Wrench,
    title: 'Service Logger',
    description: 'Keep a detailed record of your vehicle services for warranty purposes.',
    href: '/service-logger',
  },
  {
    icon: Droplets,
    title: 'Fuel Logger',
    description: 'Log your fuel fill-ups to track consumption and fuel type usage.',
    href: '/fuel-logger',
  },
  {
    icon: FileText,
    title: 'Warranty Claim',
    description: 'Assess if a warranty claim has merit and get AI-powered insights.',
    href: '/warranty-claim',
  },
  {
    icon: BookOpen,
    title: 'Knowledge Center',
    description: 'Access articles and documents about E20 fuel and vehicle care.',
    href: '/knowledge-center',
  },
];

export default function Home() {
  return (
    <>
      <PageHeader title="Dashboard" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="rounded-lg border bg-card/80 backdrop-blur-sm text-card-foreground shadow-sm p-6">
          <h2 className="text-2xl font-bold tracking-tight">Welcome to FuelGuard</h2>
          <p className="text-muted-foreground mt-2">
            Your all-in-one tool to navigate the challenges of E20 fuel in India. Check your vehicle's compatibility, find safe fuel, log services, and protect your warranty.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="flex flex-col bg-card/80 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center gap-4">
                <feature.icon className="h-8 w-8 text-primary" />
                <div>
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="flex-grow" />
              <div className="p-6 pt-0">
                <Button asChild className="w-full glowing-btn">
                  <Link href={feature.href}>
                    Go to {feature.title} <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </>
  );
}
