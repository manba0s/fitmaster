'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Loader2, Wind, Droplets, BrainCircuit } from 'lucide-react';
import { generatePersonalizedWorkoutPlan, WorkoutPlanOutput } from '@/ai/flows/personalized-workout-plans';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { FITNESS_LEVELS, FITNESS_GOALS } from '@/lib/constants';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';

const formSchema = z.object({
  fitnessLevel: z.enum(FITNESS_LEVELS, { required_error: 'Por favor, selecione seu nível de fitness.' }),
  goal: z.enum(FITNESS_GOALS, { required_error: 'Por favor, selecione sua meta.' }),
});

const WorkoutPlanDisplay = ({ plan }: { plan: WorkoutPlanOutput }) => (
  <div className="space-y-6">
    <div className="p-4 bg-muted rounded-lg border">
      <h3 className="text-2xl font-bold text-primary">{plan.title}</h3>
      <p className="text-sm text-muted-foreground mt-1">{plan.description}</p>
    </div>

    <Card>
      <CardHeader>
        <CardTitle className="flex items-center text-lg"><BrainCircuit className="mr-2 h-5 w-5 text-accent" /> Justificativa da IA</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{plan.rationale}</p>
      </CardContent>
    </Card>

    <div className="space-y-2">
      <h4 className="flex items-center font-semibold text-lg"><Wind className="mr-2 h-5 w-5 text-accent" /> Aquecimento</h4>
      <p className="text-sm text-muted-foreground pl-7">{plan.warmUp}</p>
    </div>

    <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
      {plan.weeklySchedule.map((day, index) => (
        <AccordionItem value={`item-${index}`} key={index}>
          <AccordionTrigger className="font-semibold text-lg hover:no-underline">
            <div className="flex items-center gap-4">
              <span>{day.day}</span>
              <span className="text-sm font-normal text-muted-foreground">{day.focus}</span>
            </div>
          </AccordionTrigger>
          <AccordionContent>
            {day.exercises.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Exercício</TableHead>
                    <TableHead>Séries</TableHead>
                    <TableHead>Reps</TableHead>
                    <TableHead>Descanso</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {day.exercises.map((exercise, exIndex) => (
                    <TableRow key={exIndex}>
                      <TableCell className="font-medium">{exercise.name}</TableCell>
                      <TableCell>{exercise.sets}</TableCell>
                      <TableCell>{exercise.reps}</TableCell>
                      <TableCell>{exercise.rest}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <p className="px-4 py-2 text-muted-foreground">Dia de descanso. Aproveite para se recuperar!</p>
            )}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>

    <div className="space-y-2">
      <h4 className="flex items-center font-semibold text-lg"><Droplets className="mr-2 h-5 w-5 text-blue-500" /> Desaquecimento & Alongamento</h4>
      <p className="text-sm text-muted-foreground pl-7">{plan.coolDown}</p>
    </div>

     <div className="mt-4 p-4 border-l-4 border-accent bg-accent/10 text-accent-foreground rounded-r-lg">
        <h4 className="font-semibold">Nota Importante</h4>
        <p className="text-sm">Lembre-se sempre de fazer um aquecimento adequado antes de iniciar qualquer treino e um desaquecimento com alongamentos ao finalizar. A segurança vem em primeiro lugar!</p>
      </div>
  </div>
);


export default function WorkoutPlanner() {
  const [workoutPlan, setWorkoutPlan] = useState<WorkoutPlanOutput | null>(null);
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
      setWorkoutPlan(result);
    } catch (error) {
      console.error('Erro ao gerar plano de treino:', error);
      toast({
        title: 'Erro',
        description: 'Falha ao gerar o plano de treino. Por favor, tente novamente.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Planejador de Treino com IA</CardTitle>
            <CardDescription>Receba um plano de treino personalizado do nosso treinador IA.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField control={form.control} name="fitnessLevel" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Seu Nível de Fitness</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="Selecione seu nível" /></SelectTrigger></FormControl>
                      <SelectContent>
                        {FITNESS_LEVELS.map(level => <SelectItem key={level} value={level}>{level}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="goal" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sua Meta Principal</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="Selecione sua meta" /></SelectTrigger></FormControl>
                      <SelectContent>
                        {FITNESS_GOALS.map(goal => <SelectItem key={goal} value={goal}>{goal}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />
                <Button type="submit" disabled={isLoading} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Gerar Plano
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-2">
        <Card className="min-h-[400px]">
          <CardHeader>
            <CardTitle>Seu Plano Personalizado</CardTitle>
            <CardDescription>Siga este plano para alcançar seus objetivos.</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading && (
              <div className="flex flex-col items-center justify-center pt-20">
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
                <p className="mt-4 text-muted-foreground">Nossa IA está criando seu plano...</p>
              </div>
            )}
            {workoutPlan && (
              <WorkoutPlanDisplay plan={workoutPlan} />
            )}
            {!isLoading && !workoutPlan && (
                <div className="flex flex-col items-center justify-center text-center pt-20">
                    <p className="text-lg text-muted-foreground">Seu plano de treino aparecerá aqui.</p>
                    <p className="text-sm text-muted-foreground">Preencha o formulário e deixe nossa IA fazer a mágica.</p>
                </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
