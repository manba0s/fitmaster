'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Loader2 } from 'lucide-react';
import { generatePersonalizedWorkoutPlan } from '@/ai/flows/personalized-workout-plans';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { FITNESS_LEVELS, FITNESS_GOALS } from '@/lib/constants';

const formSchema = z.object({
  fitnessLevel: z.enum(FITNESS_LEVELS, { required_error: 'Please select your fitness level.' }),
  goal: z.enum(FITNESS_GOALS, { required_error: 'Please select your goal.' }),
});

export default function WorkoutPlanner() {
  const [workoutPlan, setWorkoutPlan] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setWorkoutPlan(null);
    try {
      const result = await generatePersonalizedWorkoutPlan(values);
      setWorkoutPlan(result.workoutPlan);
    } catch (error) {
      console.error('Error generating workout plan:', error);
      toast({
        title: 'Error',
        description: 'Failed to generate workout plan. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>AI Workout Planner</CardTitle>
            <CardDescription>Get a personalized workout plan from our AI trainer.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField control={form.control} name="fitnessLevel" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Fitness Level</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="Select your level" /></SelectTrigger></FormControl>
                      <SelectContent>
                        {FITNESS_LEVELS.map(level => <SelectItem key={level} value={level}>{level}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="goal" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Main Goal</FormLabel>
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
                  Generate Plan
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-2">
        <Card className="min-h-[400px]">
          <CardHeader>
            <CardTitle>Your Custom Plan</CardTitle>
            <CardDescription>Follow this plan to achieve your goals.</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading && (
              <div className="flex flex-col items-center justify-center pt-10">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="mt-4 text-muted-foreground">Our AI is crafting your plan...</p>
              </div>
            )}
            {workoutPlan && (
              <div className="prose prose-sm dark:prose-invert max-w-none p-4 bg-muted rounded-lg font-code whitespace-pre-wrap">
                {workoutPlan}
              </div>
            )}
            {!isLoading && !workoutPlan && (
                <div className="text-center py-10">
                    <p className="text-muted-foreground">Your workout plan will appear here.</p>
                    <p className="text-sm text-muted-foreground">Fill out the form and click "Generate Plan".</p>
                </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
