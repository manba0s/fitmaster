'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating personalized workout plans.
 *
 * The flow takes user fitness goals and fitness level as input and returns a tailored workout plan.
 *
 * @example
 * // Example usage:
 * const workoutPlan = await generatePersonalizedWorkoutPlan({
 *   goal: 'Weight loss',
 *   fitnessLevel: 'Beginner',
 * });
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WorkoutPlanInputSchema = z.object({
  goal: z
    .string()
    .describe("The user's fitness goal (e.g., weight loss, muscle gain, endurance)."),
  fitnessLevel: z
    .string()
    .describe("The user's current fitness level (e.g., beginner, intermediate, advanced)."),
});

export type WorkoutPlanInput = z.infer<typeof WorkoutPlanInputSchema>;

const DailyWorkoutSchema = z.object({
  day: z.string().describe("Day of the week (e.g., Segunda-feira, Terça-feira)."),
  focus: z.string().describe("The main focus for the day's workout (e.g., Peito e Tríceps, Pernas, Descanso Ativo)."),
  exercises: z.array(z.object({
    name: z.string().describe("Name of the exercise."),
    sets: z.string().describe("Number of sets (e.g., '3-4')."),
    reps: z.string().describe("Number of repetitions (e.g., '8-12')."),
    rest: z.string().describe("Rest time between sets (e.g., '60-90 segundos')."),
  })).describe("List of exercises for the day."),
});

const WorkoutPlanOutputSchema = z.object({
  title: z.string().describe("A catchy title for the workout plan."),
  description: z.string().describe("A brief description of the plan and its goals."),
  rationale: z.string().describe("A scientific rationale explaining why this plan is effective for the user's goal."),
  warmUp: z.string().describe("Recommended warm-up routine before each workout."),
  coolDown: z.string().describe("Recommended cool-down and stretching routine after each workout."),
  weeklySchedule: z.array(DailyWorkoutSchema).describe("A structured 7-day workout schedule."),
});

export type WorkoutPlanOutput = z.infer<typeof WorkoutPlanOutputSchema>;

export async function generatePersonalizedWorkoutPlan(
  input: WorkoutPlanInput
): Promise<WorkoutPlanOutput> {
  return personalizedWorkoutPlanFlow(input);
}

const workoutPlanPrompt = ai.definePrompt({
  name: 'workoutPlanPrompt',
  input: {schema: WorkoutPlanInputSchema},
  output: {schema: WorkoutPlanOutputSchema},
  prompt: `Atue como um personal trainer virtual para um aplicativo de fitness. Sua função é criar planos de treino personalizados com base nas seguintes informações que o usuário vai fornecer:

- Objetivo: {{{goal}}}
- Nível de Experiência: {{{fitnessLevel}}}
- Frequência Semanal: 5 dias de treino e 2 de descanso.

Com base nesses dados, gere um treino de uma semana, listando os exercícios para cada dia, séries, repetições, intervalo de descanso e instruções de execução concisas para evitar lesões. 
O plano DEVE OBRIGATORIAMENTE incluir uma seção de aquecimento geral recomendada antes dos treinos e uma seção de desaquecimento/alongamento para o final.
Crie um título motivacional para o plano, uma breve descrição e uma justificativa (rationale) explicando com base na ciência do esporte por que a estrutura de treino (divisão, tipo de exercícios, etc.) é eficaz para o objetivo do usuário.
Em seguida, detalhe o cronograma semanal.`,
});

const personalizedWorkoutPlanFlow = ai.defineFlow(
  {
    name: 'personalizedWorkoutPlanFlow',
    inputSchema: WorkoutPlanInputSchema,
    outputSchema: WorkoutPlanOutputSchema,
  },
  async input => {
    const {output} = await workoutPlanPrompt(input);
    return output!;
  }
);
