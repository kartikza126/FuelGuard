"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  FileText,
  Gauge,
  MapPin,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import {
  Sidebar,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarHeader,
} from '@/components/ui/sidebar';

const navItems = [
  { href: '/', icon: Gauge, label: 'Dashboard' },
  { href: '/vin-checker', icon: ShieldCheck, label: 'Compatibility' },
  { href: '/fuel-locator', icon: MapPin, label: 'Fuel Locator' },
  { href: '/service-logger', icon: Wrench, label: 'Service Logger' },
  { href: '/warranty-claim', icon: FileText, label: 'Warranty Claim' },
  { href: '/knowledge-center', icon: BookOpen, label: 'Knowledge Center' },
];

function Logo() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-7 w-7 text-primary"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
      <path d="M12 10.5c-1.5 0-3-1-3-3.5a2.5 2.5 0 1 1 5 0c0 2.5-1.5 3.5-3 3.5z"></path>
      <path d="M12 14v-3.5"></path>
    </svg>
  );
}

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar
      collapsible="icon"
      className="hidden border-r bg-card md:flex"
      variant="sidebar"
    >
      <SidebarHeader>
        <SidebarMenuButton
          asChild
          className="h-12 justify-start group-data-[collapsible=icon]:justify-center"
        >
          <Link href="/">
            <Logo />
            <span className="group-data-[collapsible=icon]:hidden text-lg font-semibold">
              FuelGuard
            </span>
          </Link>
        </SidebarMenuButton>
      </SidebarHeader>

      <SidebarMenu className="flex-1">
        {navItems.map((item) => (
          <SidebarMenuItem key={item.label}>
            <SidebarMenuButton
              asChild
              isActive={pathname === item.href}
              tooltip={item.label}
              className="h-10 justify-start"
            >
              <Link href={item.href}>
                <item.icon className="size-4 shrink-0" />
                <span className="group-data-[collapsible=icon]:hidden">
                  {item.label}
                </span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </Sidebar>
  );
}
