'use client';

import { useState } from 'react';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, PlusCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { initialEvents, Event as EventType } from '@/lib/events-data';
import { useAuth } from '@/hooks/use-auth';
import { AuthStatus } from '@/components/auth-status';
import Link from 'next/link';
import { Home } from 'lucide-react';
import { cn } from '@/lib/utils';
import { DayPicker, DayProps } from 'react-day-picker';


const createEventSchema = z.object({
  title: z.string().min(1, { message: 'Title is required' }),
  description: z.string().optional(),
});

type CreateEventFormValues = z.infer<typeof createEventSchema>;

export default function CalendarPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [events, setEvents] = useState<EventType[]>(initialEvents);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { user } = useAuth();

  const selectedDate = date || new Date();

  const eventsForSelectedDay = events
    .filter((event) => format(event.date, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd'))
    .sort((a, b) => a.date.getTime() - b.date.getTime());

  const form = useForm<CreateEventFormValues>({
    resolver: zodResolver(createEventSchema),
    defaultValues: {
      title: '',
      description: '',
    },
  });

  const onSubmit: SubmitHandler<CreateEventFormValues> = (data) => {
    if (!date) return;
    const newEvent: EventType = {
      id: events.length + 1,
      date: date,
      title: data.title,
      description: data.description || '',
    };
    setEvents([...events, newEvent]);
    form.reset();
    setIsDialogOpen(false);
  };
  
  const handleDateSelect = (selectedDate: Date | undefined) => {
    setDate(selectedDate);
    if (selectedDate && user) {
      setIsDialogOpen(true);
    }
  };

  function Day(props: DayProps) {
    const { date, displayMonth } = props;
    if (displayMonth !== date.getMonth()) {
      return <div />;
    }
    const hasEvents = events.some(
      (event) => format(event.date, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')
    );
    return (
      <div
        className={cn(
          "relative h-9 w-9 p-0 font-normal",
          hasEvents && "bg-accent/50 rounded-md"
        )}
      >
        <time dateTime={format(date, 'yyyy-MM-dd')}>{format(date, 'd')}</time>
        {hasEvents && (
          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-primary" />
        )}
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center p-4 sm:p-8 md:p-12 bg-muted/40">
        <div className="z-10 w-full max-w-5xl items-center justify-between text-center mb-6">
            <div className="flex justify-between items-center">
                <Button asChild variant="outline">
                    <Link href="/">
                    <Home className="mr-2 h-4 w-4" />
                    Home
                    </Link>
                </Button>
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-primary">Event Calendar</h1>
                <AuthStatus />
            </div>
            <p className="mt-4 text-lg text-muted-foreground">
                Stay organized and never miss a beat.
            </p>
        </div>

      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="shadow-lg">
          <CardContent className="p-2">
            <Calendar
              mode="single"
              selected={date}
              onSelect={handleDateSelect}
              className="rounded-md"
              components={{
                Day,
              }}
            />
          </CardContent>
        </Card>
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex justify-between items-center">
              <span>Events for {format(selectedDate, 'PPP')}</span>
              {user && (
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm">
                      <PlusCircle className="mr-2 h-4 w-4" />
                      Add Event
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                      <DialogTitle>Add Event on {format(selectedDate, 'PPP')}</DialogTitle>
                    </DialogHeader>
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                          control={form.control}
                          name="title"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Title</FormLabel>
                              <FormControl>
                                <Input placeholder="e.g. Study Group for CS101" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="description"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Description (optional)</FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder="e.g. Library, Room 2B at 7 PM"
                                  className="resize-none"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <DialogFooter>
                          <DialogClose asChild>
                            <Button type="button" variant="secondary">
                              Cancel
                            </Button>
                          </DialogClose>
                          <Button type="submit">Add Event</Button>
                        </DialogFooter>
                      </form>
                    </Form>
                  </DialogContent>
                </Dialog>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {eventsForSelectedDay.length > 0 ? (
              <ul className="space-y-4">
                {eventsForSelectedDay.map((event) => (
                  <li key={event.id} className="p-4 bg-muted rounded-md">
                    <h4 className="font-semibold">{event.title}</h4>
                    <p className="text-sm text-muted-foreground">{event.description}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground text-center py-8">No events for this day.</p>
            )}
            {!user && <p className="text-muted-foreground text-center pt-4">Please log in to add events.</p>}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
