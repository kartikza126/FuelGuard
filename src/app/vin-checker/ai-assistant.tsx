
"use client";

import { useState, useRef, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { checkVehicleCompatibility } from '@/ai/flows/check-vehicle-compatibility';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Bot, User, Loader2, CornerDownLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

const formSchema = z.object({
  message: z.string().min(1, 'Please enter a message.'),
});
type FormValues = z.infer<typeof formSchema>;

type Message = {
  role: 'user' | 'model';
  content: string;
};

export function AiAssistant() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      message: '',
    },
  });
  
  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);


  async function onSubmit(data: FormValues) {
    setIsLoading(true);
    const userMessage: Message = { role: 'user', content: data.message };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    form.reset();

    try {
      const result = await checkVehicleCompatibility({
        vehicleInfo: data.message,
        history: messages,
      });
      const modelMessage: Message = { role: 'model', content: result.response };
      setMessages([...newMessages, modelMessage]);
    } catch (error) {
      const errorMessage: Message = {
        role: 'model',
        content: 'Sorry, I encountered an error. Please try again.',
      };
      setMessages([...newMessages, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex flex-col h-[60vh]">
      <ScrollArea className="flex-1 p-4 border rounded-t-lg bg-card/50" ref={scrollAreaRef}>
        <div className="space-y-6">
          {messages.length === 0 && (
            <div className="text-center text-muted-foreground p-8">
              <Bot className="mx-auto h-12 w-12 mb-4 text-primary/50" />
              <p className="font-semibold">AI Compatibility Assistant</p>
              <p className="text-sm">Tell me the make, model, and year of your vehicle.</p>
              <p className="text-xs mt-2">(e.g., "2019 Maruti Suzuki Swift 1.2L")</p>
            </div>
          )}
          {messages.map((message, index) => (
            <div
              key={index}
              className={cn('flex items-start gap-3', {
                'justify-end': message.role === 'user',
              })}
            >
              {message.role === 'model' && (
                <div className="p-2 bg-primary/10 rounded-full text-primary">
                  <Bot className="h-5 w-5" />
                </div>
              )}
              <div
                className={cn('max-w-[80%] rounded-lg px-4 py-3 text-sm shadow-sm', {
                  'bg-primary text-primary-foreground': message.role === 'user',
                  'bg-card border': message.role === 'model',
                })}
              >
                {message.content}
              </div>
              {message.role === 'user' && (
                 <div className="p-2 bg-secondary rounded-full text-secondary-foreground">
                  <User className="h-5 w-5" />
                </div>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="flex items-start gap-3">
              <div className="p-2 bg-primary/10 rounded-full text-primary">
                  <Bot className="h-5 w-5" />
                </div>
              <div className="max-w-[75%] rounded-lg px-4 py-3 bg-card border flex items-center shadow-sm">
                <Loader2 className="h-4 w-4 mr-2 animate-spin text-primary" /> Thinking...
              </div>
            </div>
          )}
        </div>
      </ScrollArea>
      <div className="p-4 border-t border-x rounded-b-lg bg-card/80 backdrop-blur-sm">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-center gap-2">
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormControl>
                    <Input
                      placeholder="Type your message..."
                      {...field}
                      disabled={isLoading}
                      className="bg-muted/40 focus-visible:ring-primary"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} size="icon" className="glowing-btn">
              {isLoading ? 
                <Loader2 className="h-4 w-4 animate-spin" /> : 
                <CornerDownLeft className="h-4 w-4" />
              }
              <span className="sr-only">Send message</span>
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
