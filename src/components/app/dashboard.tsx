'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import useLocalStorage from '@/hooks/use-local-storage';
import type { Goal, Workout } from '@/lib/types';
import { format, subDays } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Flame, Activity, Target as TargetIcon } from 'lucide-react';

const ChartTooltipContent = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border bg-background p-2 shadow-sm">
        <div className="grid grid-cols-2 gap-2">
          <div className="flex flex-col space-y-1">
            <span className="text-[0.70rem] uppercase text-muted-foreground">
              Data
            </span>
            <span className="font-bold text-muted-foreground">
              {label}
            </span>
          </div>
          <div className="flex flex-col space-y-1">
            <span className="text-[0.70rem] uppercase text-muted-foreground">
              Minutos
            </span>
            <span className="font-bold">
              {payload[0].value}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return null;
};


export default function Dashboard() {
  const [workouts] = useLocalStorage<Workout[]>('workouts', []);
  const [goals] = useLocalStorage<Goal[]>('goals', []);

  const totalWorkouts = workouts.length;
  const totalCalories = workouts.reduce((sum, w) => sum + (w.calories || 0), 0);
  const activeGoals = goals.filter(g => g.current < g.target).length;

  const last7Days = Array.from({ length: 7 }, (_, i) => subDays(new Date(), i)).reverse();
  const chartData = last7Days.map(day => {
    const formattedDate = format(day, 'd MMM', { locale: ptBR });
    const totalDuration = workouts
      .filter(w => format(new Date(w.date), 'yyyy-MM-dd') === format(day, 'yyyy-MM-dd'))
      .reduce((sum, w) => sum + w.duration, 0);
    return { name: formattedDate, total: totalDuration };
  });

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Bem-vindo(a) de volta!</CardTitle>
          <CardDescription>Aqui está um resumo da sua jornada fitness.</CardDescription>
        </CardHeader>
      </Card>
      
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Treinos</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalWorkouts}</div>
            <p className="text-xs text-muted-foreground">sessões registradas</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Calorias Queimadas</CardTitle>
            <Flame className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCalories.toLocaleString('pt-BR')}</div>
            <p className="text-xs text-muted-foreground">total estimado</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Metas Ativas</CardTitle>
            <TargetIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeGoals}</div>
            <p className="text-xs text-muted-foreground">metas em progresso</p>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Duração dos Treinos</CardTitle>
            <CardDescription>Sua atividade nos últimos 7 dias.</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
             <ResponsiveContainer width="100%" height={350}>
              <BarChart data={chartData}>
                <XAxis
                  dataKey="name"
                  stroke="#888888"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="#888888"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `${value}m`}
                />
                <Tooltip content={<ChartTooltipContent />} cursor={{ fill: "hsl(var(--accent) / 0.2)" }} />
                <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Progresso das Metas</CardTitle>
            <CardDescription>Você tem {activeGoals} metas ativas.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {goals.length > 0 ? goals.map(goal => (
              <div key={goal.id} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{goal.name}</span>
                  <span className="text-muted-foreground">{goal.current} / {goal.target} {goal.unit}</span>
                </div>
                <Progress value={(goal.current / goal.target) * 100} className="h-2 [&>div]:bg-accent" />
              </div>
            )) : <p className="text-sm text-muted-foreground">Nenhuma meta definida ainda. Vá para a aba 'Metas' para adicionar uma!</p>}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
