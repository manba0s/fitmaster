'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';

const formSchema = z.object({
  height: z.coerce.number().positive('A altura deve ser positiva.'),
  weight: z.coerce.number().positive('O peso deve ser positivo.'),
});

interface BmiResult {
  value: number;
  category: string;
  color: string;
}

export default function BmiCalculator() {
  const [bmiResult, setBmiResult] = useState<BmiResult | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      height: undefined,
      weight: undefined,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const heightInMeters = values.height / 100;
    const bmi = values.weight / (heightInMeters * heightInMeters);
    
    let category = '';
    let color = '';

    if (bmi < 18.5) {
      category = 'Abaixo do peso';
      color = 'text-blue-500';
    } else if (bmi >= 18.5 && bmi < 24.9) {
      category = 'Peso normal';
      color = 'text-green-500';
    } else if (bmi >= 25 && bmi < 29.9) {
      category = 'Sobrepeso';
      color = 'text-yellow-500';
    } else {
      category = 'Obesidade';
      color = 'text-red-500';
    }

    setBmiResult({ value: bmi, category, color });
  }

  return (
    <div className="flex justify-center">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Calculadora de IMC</CardTitle>
          <CardDescription>Calcule seu Índice de Massa Corporal.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="height" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Altura (cm)</FormLabel>
                    <FormControl><Input type="number" placeholder="175" {...field} value={field.value ?? ''} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="weight" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Peso (kg)</FormLabel>
                    <FormControl><Input type="number" placeholder="70" {...field} value={field.value ?? ''} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>
              <Button type="submit" className="w-full bg-accent hover:bg-accent/90">Calcular IMC</Button>
            </form>
          </Form>

          {bmiResult && (
            <Card className="mt-6 bg-background/50">
              <CardContent className="pt-6 text-center">
                <p className="text-sm text-muted-foreground">Seu IMC é</p>
                <p className={`text-5xl font-bold ${bmiResult.color}`}>
                  {bmiResult.value.toFixed(1)}
                </p>
                <p className={`font-semibold ${bmiResult.color}`}>
                  {bmiResult.category}
                </p>
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
