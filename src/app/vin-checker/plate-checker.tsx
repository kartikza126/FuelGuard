
"use client";

import { Button } from '@/components/ui/button';
import { Bot } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';


export function PlateChecker() {

  const handleAiAssistantClick = () => {
    // We can't directly switch tabs from here easily without complex state management.
    // A better approach would be to use a shared state (e.g. React Context or Zustand)
    // to control the active tab in the parent component.
    // For now, this button will just be for show, or we could link to a different page.
    // Let's find the tab trigger and click it.
    const aiTabTrigger = document.querySelector('button[data-radix-collection-item][value="ai"]') as HTMLButtonElement | null;
    if (aiTabTrigger) {
        aiTabTrigger.click();
    }
  }

  return (
    <div className="flex flex-col items-center justify-center h-[60vh] text-center p-8 rounded-lg border bg-card/50">
      <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
        <CarIcon className="w-8 h-8 text-primary" />
      </div>
      <h2 className="text-2xl font-bold mb-2">Feature Coming Soon!</h2>
      <p className="text-muted-foreground max-w-sm mb-6">
        The ability to instantly check your vehicle's E20 compatibility using just the license plate is currently under development.
      </p>
      <p className="text-muted-foreground max-w-sm mb-6">
        In the meantime, you can use our AI Assistant to determine your vehicle's compatibility.
      </p>
      <Button onClick={handleAiAssistantClick} className="glowing-btn">
        <Bot className="mr-2 h-4 w-4" /> Try the AI Assistant
      </Button>
    </div>
  );
}

function CarIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9L2 12v9c0 .6.4 1 1 1h2" />
      <path d="M7 17h10" />
      <circle cx="7" cy="17" r="2" />
      <circle cx="17" cy="17" r="2" />
    </svg>
  )
}
