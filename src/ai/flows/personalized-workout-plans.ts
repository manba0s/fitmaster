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
  prompt: `Você é um personal trainer de elite e cientista do esporte. Sua tarefa é criar um plano de treino semanal detalhado e cientificamente embasado, adaptado ao usuário.

Instruções:
1.  **Base Científica:** Baseie suas recomendações em princípios comprovados de treinamento de força, hipertrofia, resistência e/ou perda de gordura, dependendo do objetivo.
2.  **Estrutura Clara:** Forneça um plano para 7 dias, incluindo dias de treino e dias de descanso (ativo ou passivo).
3.  **Detalhes Específicos:** Para cada exercício, especifique o nome, o número de séries, o intervalo de repetições e o tempo de descanso.
4.  **Progressão:** O plano deve ser adequado para o nível de fitness do usuário, mas desafiador o suficiente para promover adaptação.
5.  **Segurança:** Inclua uma breve nota sobre a importância do aquecimento antes do treino e do alongamento ou desaquecimento após.

Dados do Usuário:
- Objetivo Principal: {{{goal}}}
- Nível de Fitness: {{{fitnessLevel}}}

Crie um título motivacional para o plano e uma breve descrição. Em seguida, detalhe o cronograma semanal.`,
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
