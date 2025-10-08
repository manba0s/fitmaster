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

const WorkoutPlanOutputSchema = z.object({
  workoutPlan: z
    .string()
    .describe('A personalized workout plan tailored to the user.'),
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
  prompt: `You are a personal trainer expert with years of experience.
Generate a workout plan tailored to the user's specific fitness goal and current fitness level.

Goal: {{{goal}}}
Fitness Level: {{{fitnessLevel}}}

Workout Plan:`, // No need to pass Zod descriptions in the prompt, as it's been configured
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
