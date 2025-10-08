'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Loader2, Copy } from 'lucide-react';
import { shareFitnessAchievement } from '@/ai/flows/share-fitness-achievements';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { EXERCISE_INTENSITIES, EXERCISE_TYPES, FITNESS_GOALS } from '@/lib/constants';

const formSchema = z.object({
  achievement: z.string().min(3, 'Achievement is too short.'),
  exerciseType: z.enum(EXERCISE_TYPES, { required_error: 'Please select an exercise type.' }),
  duration: z.coerce.number().min(1, 'Duration must be at least 1 minute.'),
  intensity: z.enum(EXERCISE_INTENSITIES, { required_error: 'Please select an intensity level.' }),
  goal: z.enum(FITNESS_GOALS, { required_error: 'Please select your main goal.' }),
});

export default function ShareAchievements() {
  const [suggestedMessage, setSuggestedMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: 'FitnessEnthusiast',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setSuggestedMessage(null);
    try {
      const result = await shareFitnessAchievement({ ...values, username: "FitnessEnthusiast" });
      setSuggestedMessage(result.suggestedMessage);
    } catch (error) {
      console.error('Error generating message:', error);
      toast({
        title: 'Error',
        description: 'Failed to generate message. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  }

  const copyToClipboard = () => {
    if (suggestedMessage) {
      navigator.clipboard.writeText(suggestedMessage);
      toast({ title: 'Copied to clipboard!' });
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Share Your Achievement</CardTitle>
            <CardDescription>Let the AI help you craft the perfect post.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField control={form.control} name="achievement" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Achievement</FormLabel>
                    <FormControl><Input placeholder="e.g., New personal best!" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="exerciseType" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Exercise Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="Select an exercise" /></SelectTrigger></FormControl>
                      <SelectContent>
                        {EXERCISE_TYPES.map(type => <SelectItem key={type} value={type}>{type}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />
                <div className="grid grid-cols-2 gap-4">
                  <FormField control={form.control} name="duration" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Duration (min)</FormLabel>
                      <FormControl><Input type="number" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="intensity" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Intensity</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select intensity" /></SelectTrigger></FormControl>
                        <SelectContent>
                          {EXERCISE_INTENSITIES.map(i => <SelectItem key={i} value={i}>{i}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                <FormField control={form.control} name="goal" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Related Goal</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select your goal" /></SelectTrigger></FormControl>
                        <SelectContent>
                            {FITNESS_GOALS.map(goal => <SelectItem key={goal} value={goal}>{goal}</SelectItem>)}
                        </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                )} />
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Generate Post
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-2">
        <Card className="min-h-[400px]">
          <CardHeader>
            <CardTitle>AI-Suggested Post</CardTitle>
            <CardDescription>Copy and share on your favorite social media.</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading && (
              <div className="flex flex-col items-center justify-center pt-10">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="mt-4 text-muted-foreground">Generating your post...</p>
              </div>
            )}
            {suggestedMessage && (
              <div className="relative">
                <Textarea value={suggestedMessage} readOnly rows={8} className="bg-muted" />
                <Button size="icon" variant="ghost" className="absolute top-2 right-2" onClick={copyToClipboard}>
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            )}
            {!isLoading && !suggestedMessage && (
                <div className="text-center py-10">
                    <p className="text-muted-foreground">Your suggested post will appear here.</p>
                    <p className="text-sm text-muted-foreground">Fill out the form and let our AI work its magic.</p>
                </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
