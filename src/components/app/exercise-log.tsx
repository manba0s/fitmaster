'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Calendar as CalendarIcon, Trash2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';
import useLocalStorage from '@/hooks/use-local-storage';
import { cn } from '@/lib/utils';
import { EXERCISE_INTENSITIES, EXERCISE_TYPES } from '@/lib/constants';
import type { Workout } from '@/lib/types';

const formSchema = z.object({
  date: z.date({ required_error: 'A data é obrigatória.' }),
  type: z.enum(EXERCISE_TYPES, { required_error: 'Por favor, selecione um tipo de exercício.' }),
  duration: z.coerce.number().min(1, 'A duração deve ser de pelo menos 1 minuto.'),
  intensity: z.enum(EXERCISE_INTENSITIES, { required_error: 'Por favor, selecione um nível de intensidade.' }),
});

// A simple calorie estimation function
const estimateCalories = (type: string, duration: number, intensity: string) => {
  const intensityMultiplier = intensity === 'Baixa' ? 4 : intensity === 'Média' ? 7 : 10;
  const typeMultiplier = type === 'Corrida' || type === 'Natação' ? 1.2 : type === 'Musculação' ? 0.8 : 1;
  return Math.round(duration * intensityMultiplier * typeMultiplier);
};

export default function ExerciseLog() {
  const [workouts, setWorkouts] = useLocalStorage<Workout[]>('workouts', []);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      date: new Date(),
      duration: 30,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const newWorkout: Workout = {
      id: crypto.randomUUID(),
      date: values.date.toISOString(),
      type: values.type,
      duration: values.duration,
      intensity: values.intensity,
      calories: estimateCalories(values.type, values.duration, values.intensity),
    };

    setWorkouts([newWorkout, ...workouts]);
    form.reset({ date: new Date(), duration: 30 });
    toast({
      title: 'Treino Registrado!',
      description: `Ótimo trabalho em sua sessão de ${values.duration} minutos de ${values.type.toLowerCase()}.`,
    });
  }
  
  const deleteWorkout = (id: string) => {
    setWorkouts(workouts.filter(w => w.id !== id));
    toast({
      title: 'Treino Excluído',
      variant: 'destructive',
    });
  };

  const sortedWorkouts = [...workouts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="grid gap-6 md:grid-cols-5">
      <div className="md:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Registrar Novo Treino</CardTitle>
            <CardDescription>Adicione sua atividade recente aqui.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="type"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tipo de Exercício</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger><SelectValue placeholder="Selecione um exercício" /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {EXERCISE_TYPES.map(type => <SelectItem key={type} value={type}>{type}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-2 gap-4">
                  <FormField control={form.control} name="duration" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Duração (min)</FormLabel>
                        <FormControl><Input type="number" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField control={form.control} name="intensity" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Intensidade</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl><SelectTrigger><SelectValue placeholder="Selecione a intensidade" /></SelectTrigger></FormControl>
                          <SelectContent>
                            {EXERCISE_INTENSITIES.map(i => <SelectItem key={i} value={i}>{i}</SelectItem>)}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField control={form.control} name="date" render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Data do Treino</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button variant={"outline"} className={cn("pl-3 text-left font-normal", !field.value && "text-muted-foreground")}>
                              {field.value ? format(field.value, 'PPP', { locale: ptBR }) : <span>Escolha uma data</span>}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar mode="single" selected={field.value} onSelect={field.onChange} locale={ptBR} initialFocus />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full bg-accent hover:bg-accent/90">Registrar Treino</Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>

      <div className="md:col-span-3">
        <Card>
          <CardHeader>
            <CardTitle>Treinos Recentes</CardTitle>
            <CardDescription>Suas últimas sessões registradas.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Data</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead className="text-right">Duração</TableHead>
                  <TableHead className="text-right">Calorias</TableHead>
                  <TableHead className="text-right"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedWorkouts.length > 0 ? (
                  sortedWorkouts.slice(0, 10).map((workout) => (
                    <TableRow key={workout.id}>
                      <TableCell>{format(new Date(workout.date), 'd MMM, yyyy', { locale: ptBR })}</TableCell>
                      <TableCell>{workout.type}</TableCell>
                      <TableCell className="text-right">{workout.duration} min</TableCell>
                      <TableCell className="text-right">{workout.calories}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" onClick={() => deleteWorkout(workout.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow><TableCell colSpan={5} className="text-center">Nenhum treino registrado ainda.</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
