import Image from "next/image";
import {
  Calculator,
  Dumbbell,
  LayoutDashboard,
  Bot,
  Share2,
  Target,
} from "lucide-react";

import { PlaceHolderImages } from "@/lib/placeholder-images";
import BmiCalculator from "@/components/app/bmi-calculator";
import ExerciseLog from "@/components/app/exercise-log";
import GoalTracker from "@/components/app/goal-tracker";
import ShareAchievements from "@/components/app/share-achievements";
import WorkoutPlanner from "@/components/app/workout-planner";
import Dashboard from "@/components/app/dashboard";
import Logo from "@/components/app/logo";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-image");

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <header className="sticky top-0 z-40 w-full border-b bg-card">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Logo />
            <h1 className="font-headline text-2xl font-bold tracking-tight text-primary">
              FitJourney
            </h1>
          </div>
          <nav className="hidden items-center space-x-4 md:flex">
            <a
              href="#features"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Recursos
            </a>
            <a
              href="#calculator"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Calculadora de IMC
            </a>
            <a
              href="#planner"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Planejador de Treino
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative h-[60vh] w-full">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
          <div className="relative z-10 flex h-full flex-col items-center justify-center bg-black/50 p-4 text-center">
            <h2 className="text-4xl font-bold tracking-tighter text-white sm:text-5xl md:text-6xl">
              Transforme seu Corpo, Transforme sua Vida
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-gray-200">
              Sua jornada para uma vida mais saudável e forte começa aqui.
              Acompanhe treinos, defina metas e alcance seu potencial máximo.
            </p>
            <Button size="lg" className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90">
              Comece Agora
            </Button>
          </div>
        </section>

        <section id="features" className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
          <Tabs defaultValue="dashboard">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="dashboard">
                <LayoutDashboard className="mr-2" />
                Dashboard
              </TabsTrigger>
              <TabsTrigger value="exercise-log">
                <Dumbbell className="mr-2" />
                Registro de Exercícios
              </TabsTrigger>
              <TabsTrigger value="goal-tracker">
                <Target className="mr-2" />
                Metas
              </TabsTrigger>
              <TabsTrigger value="share-achievements">
                <Share2 className="mr-2" />
                Compartilhar
              </TabsTrigger>
            </TabsList>
            <TabsContent value="dashboard" className="pt-6">
              <Dashboard />
            </TabsContent>
            <TabsContent value="exercise-log" className="pt-6">
              <ExerciseLog />
            </TabsContent>
            <TabsContent value="goal-tracker" className="pt-6">
              <GoalTracker />
            </TabsContent>
            <TabsContent value="share-achievements" className="pt-6">
              <ShareAchievements />
            </TabsContent>
          </Tabs>
        </section>

        <section id="calculator" className="bg-muted py-16">
          <BmiCalculator />
        </section>

        <section id="planner" className="py-16">
            <WorkoutPlanner />
        </section>

      </main>

      <footer className="border-t bg-card py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} FitJourney. Todos os direitos reservados.
        </div>
      </footer>
    </div>
  );
}
