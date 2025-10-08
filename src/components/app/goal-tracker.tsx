'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { PlusCircle, Trash2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import useLocalStorage from '@/hooks/use-local-storage';
import { GOAL_UNITS } from '@/lib/constants';
import type { Goal } from '@/lib/types';

const formSchema = z.object({
  name: z.string().min(3, 'O nome da meta deve ter pelo menos 3 caracteres.'),
  target: z.coerce.number().min(1, 'O alvo deve ser maior que 0.'),
  current: z.coerce.number().min(0, 'O valor atual não pode ser negativo.').optional().default(0),
  unit: z.enum(GOAL_UNITS, { required_error: 'Por favor, selecione uma unidade.' }),
});

export default function GoalTracker() {
  const [goals, setGoals] = useLocalStorage<Goal[]>('goals', []);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: '', current: 0, target: undefined },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const newGoal: Goal = {
      id: crypto.randomUUID(),
      ...values,
    };
    setGoals([...goals, newGoal]);
    form.reset({ name: '', current: 0, target: undefined, unit: undefined });
    toast({ title: 'Meta Adicionada!', description: `Você está a caminho de ${values.name}.` });
  }

  const deleteGoal = (id: string) => {
    setGoals(goals.filter(g => g.id !== id));
    toast({ title: 'Meta Removida', variant: 'destructive' });
  };
  
  const updateGoalCurrentValue = (id: string, newCurrent: number) => {
    setGoals(goals.map(g => g.id === id ? {...g, current: Math.max(0, newCurrent)} : g));
  };


  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Definir Nova Meta</CardTitle>
            <CardDescription>Defina o que você quer alcançar.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField control={form.control} name="name" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome da Meta</FormLabel>
                    <FormControl><Input placeholder="ex: Correr 50km este mês" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <div className="grid grid-cols-2 gap-4">
                  <FormField control={form.control} name="current" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Atual</FormLabel>
                      <FormControl><Input type="number" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="target" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Alvo</FormLabel>
                      <FormControl><Input type="number" {...field} value={field.value ?? ''} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                <FormField control={form.control} name="unit" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Unidade</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="Selecione uma unidade" /></SelectTrigger></FormControl>
                      <SelectContent>
                        {GOAL_UNITS.map(unit => <SelectItem key={unit} value={unit}>{unit}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />
                <Button type="submit" className="w-full bg-accent hover:bg-accent/90"><PlusCircle className="mr-2 h-4 w-4" /> Adicionar Meta</Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Suas Metas</CardTitle>
            <CardDescription>Acompanhe seu progresso e mantenha-se motivado.</CardDescription>
          </CardHeader>
          <CardContent>
            {goals.length > 0 ? (
              <div className="space-y-6">
                {goals.map(goal => (
                  <Card key={goal.id} className="bg-background/50">
                    <CardHeader className="pb-2">
                       <div className="flex items-start justify-between">
                         <div>
                            <CardTitle className="text-lg">{goal.name}</CardTitle>
                            <CardDescription>Alvo: {goal.target} {goal.unit}</CardDescription>
                         </div>
                         <Button variant="ghost" size="icon" onClick={() => deleteGoal(goal.id)}>
                            <Trash2 className="h-4 w-4 text-destructive"/>
                        </Button>
                       </div>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center space-x-2">
                            <Input 
                                type="number" 
                                value={goal.current}
                                onChange={(e) => updateGoalCurrentValue(goal.id, Number(e.target.value))}
                                className="w-24 h-8"
                            />
                            <Progress value={(goal.current / goal.target) * 100} className="w-full h-2 [&>div]:bg-accent" />
                        </div>
                        <p className="text-right text-sm text-muted-foreground mt-1">
                            {Math.round((goal.current / goal.target) * 100)}% completo
                        </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-10">
                <p className="text-muted-foreground">Você ainda não definiu nenhuma meta.</p>
                <p className="text-sm text-muted-foreground">Use o formulário para adicionar a sua primeira!</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
