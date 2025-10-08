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
  achievement: z.string().min(3, 'A conquista é muito curta.'),
  exerciseType: z.enum(EXERCISE_TYPES, { required_error: 'Por favor, selecione um tipo de exercício.' }),
  duration: z.coerce.number().min(1, 'A duração deve ser de pelo menos 1 minuto.'),
  intensity: z.enum(EXERCISE_INTENSITIES, { required_error: 'Por favor, selecione um nível de intensidade.' }),
  goal: z.enum(FITNESS_GOALS, { required_error: 'Por favor, selecione sua meta principal.' }),
});

export default function ShareAchievements() {
  const [suggestedMessage, setSuggestedMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: 'EntusiastaFitness',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setSuggestedMessage(null);
    try {
      const result = await shareFitnessAchievement({ ...values, username: "EntusiastaFitness" });
      setSuggestedMessage(result.suggestedMessage);
    } catch (error) {
      console.error('Erro ao gerar mensagem:', error);
      toast({
        title: 'Erro',
        description: 'Falha ao gerar mensagem. Por favor, tente novamente.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  }

  const copyToClipboard = () => {
    if (suggestedMessage) {
      navigator.clipboard.writeText(suggestedMessage);
      toast({ title: 'Copiado para a área de transferência!' });
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Compartilhe Sua Conquista</CardTitle>
            <CardDescription>Deixe a IA ajudar a criar o post perfeito.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField control={form.control} name="achievement" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Conquista</FormLabel>
                    <FormControl><Input placeholder="ex: Novo recorde pessoal!" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="exerciseType" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tipo de Exercício</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="Selecione um exercício" /></SelectTrigger></FormControl>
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
                      <FormLabel>Duração (min)</FormLabel>
                      <FormControl><Input type="number" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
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
                  )} />
                </div>
                <FormField control={form.control} name="goal" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Meta Relacionada</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Selecione sua meta" /></SelectTrigger></FormControl>
                        <SelectContent>
                            {FITNESS_GOALS.map(goal => <SelectItem key={goal} value={goal}>{goal}</SelectItem>)}
                        </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                )} />
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Gerar Post
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-2">
        <Card className="min-h-[400px]">
          <CardHeader>
            <CardTitle>Post Sugerido pela IA</CardTitle>
            <CardDescription>Copie e compartilhe na sua rede social favorita.</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading && (
              <div className="flex flex-col items-center justify-center pt-10">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="mt-4 text-muted-foreground">Gerando seu post...</p>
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
                    <p className="text-muted-foreground">Seu post sugerido aparecerá aqui.</p>
                    <p className="text-sm text-muted-foreground">Preencha o formulário e deixe nossa IA fazer a mágica.</p>
                </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
