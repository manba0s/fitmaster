'use server';

/**
 * @fileOverview A flow for generating and sharing fitness achievements with AI suggestions.
 *
 * - shareFitnessAchievement - A function that handles the generation of a fitness achievement message with AI suggestions.
 * - ShareFitnessAchievementInput - The input type for the shareFitnessAchievement function.
 * - ShareFitnessAchievementOutput - The return type for the shareFitnessAchievement function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ShareFitnessAchievementInputSchema = z.object({
  username: z.string().describe('The username of the person sharing.'),
  achievement: z.string().describe('The fitness achievement to share.'),
  exerciseType: z.string().describe('The type of exercise performed.'),
  duration: z.number().describe('The duration of the exercise in minutes.'),
  intensity: z.string().describe('The intensity level of the exercise (e.g., low, medium, high).'),
  goal: z.string().describe('The fitness goal the user is working towards.'),
});
export type ShareFitnessAchievementInput = z.infer<typeof ShareFitnessAchievementInputSchema>;

const ShareFitnessAchievementOutputSchema = z.object({
  suggestedMessage: z.string().describe('An AI-suggested message for sharing the fitness achievement on social media.'),
});
export type ShareFitnessAchievementOutput = z.infer<typeof ShareFitnessAchievementOutputSchema>;

export async function shareFitnessAchievement(input: ShareFitnessAchievementInput): Promise<ShareFitnessAchievementOutput> {
  return shareFitnessAchievementFlow(input);
}

const shareFitnessAchievementPrompt = ai.definePrompt({
  name: 'shareFitnessAchievementPrompt',
  input: {schema: ShareFitnessAchievementInputSchema},
  output: {schema: ShareFitnessAchievementOutputSchema},
  prompt: `You are an AI assistant designed to help users share their fitness achievements on social media.

  Based on the user's input, create an engaging and motivational social media message that highlights their achievement.
  Include relevant details about the exercise, duration, intensity, and progress toward their goal.
  The message should be concise and encourage others to pursue their fitness goals.

  Here are the details of the user's achievement:
  Username: {{{username}}}
  Achievement: {{{achievement}}}
  Exercise Type: {{{exerciseType}}}
  Duration: {{{duration}}} minutes
  Intensity: {{{intensity}}}
  Goal: {{{goal}}}

  Suggested Message:`,
});

const shareFitnessAchievementFlow = ai.defineFlow(
  {
    name: 'shareFitnessAchievementFlow',
    inputSchema: ShareFitnessAchievementInputSchema,
    outputSchema: ShareFitnessAchievementOutputSchema,
  },
  async input => {
    const {output} = await shareFitnessAchievementPrompt(input);
    return output!;
  }
);
