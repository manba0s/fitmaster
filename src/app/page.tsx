"use client";

import {
  Calculator,
  Dumbbell,
  LayoutDashboard,
  Bot,
  Share2,
  Target,
} from "lucide-react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import BmiCalculator from "@/components/app/bmi-calculator";
import Dashboard from "@/components/app/dashboard";
import ExerciseLog from "@/components/app/exercise-log";
import GoalTracker from "@/components/app/goal-tracker";
import Logo from "@/components/app/logo";
import ShareAchievements from "@/components/app/share-achievements";
import WorkoutPlanner from "@/components/app/workout-planner";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      <header className="sticky top-0 z-40 w-full border-b bg-card">
        <div className="container mx-auto flex h-16 items-center space-x-4 px-4 sm:justify-between sm:space-x-0">
          <div className="flex items-center gap-2">
            <Logo />
            <h1 className="font-headline text-2xl font-bold tracking-tight text-primary">
              FitJourney
            </h1>
          </div>
        </div>
      </header>
      <main className="container mx-auto p-4 md:p-8">
        <Tabs defaultValue="dashboard" className="w-full">
          <TabsList className="grid w-full grid-cols-2 h-auto md:grid-cols-3 lg:grid-cols-6 mb-6">
            <TabsTrigger value="dashboard" className="gap-2">
              <LayoutDashboard className="h-4 w-4" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="log" className="gap-2">
              <Dumbbell className="h-4 w-4" />
              Log Exercise
            </TabsTrigger>
            <TabsTrigger value="goals" className="gap-2">
              <Target className="h-4 w-4" />
              Goals
            </TabsTrigger>
            <TabsTrigger value="bmi" className="gap-2">
              <Calculator className="h-4 w-4" />
              BMI
            </TabsTrigger>
            <TabsTrigger value="plans" className="gap-2">
              <Bot className="h-4 w-4" />
              Workout Plans
            </TabsTrigger>
            <TabsTrigger value="share" className="gap-2">
              <Share2 className="h-4 w-4" />
              Share
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="dashboard">
            <Dashboard />
          </TabsContent>
          <TabsContent value="log">
            <ExerciseLog />
          </TabsContent>
          <TabsContent value="goals">
            <GoalTracker />
          </TabsContent>
          <TabsContent value="bmi">
            <BmiCalculator />
          </TabsContent>
          <TabsContent value="plans">
            <WorkoutPlanner />
          </TabsContent>
          <TabsContent value="share">
            <ShareAchievements />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
