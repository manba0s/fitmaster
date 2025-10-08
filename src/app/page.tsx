
'use client';

import { useState, useEffect } from 'react';
import Image from "next/image";
import Link from "next/link";
import {
  Calculator,
  Dumbbell,
  LayoutDashboard,
  Bot,
  Share2,
  Target,
  Menu,
  User as UserIcon,
  LogOut,
} from "lucide-react";

import { PlaceHolderImages } from "@/lib/placeholder-images";
import BmiCalculator from "@/components/app/bmi-calculator";
import ExerciseLog from "@/components/app/exercise-log";
import GoalTracker from "@/components/app/goal-tracker";
import ShareAchievements from "@/components/app/share-achievements";
import WorkoutPlanner from "@/components/app/workout-planner";
import Dashboard from "@/components/app/dashboard";
import Logo from "@/components/app/logo";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import useLocalStorage from '@/hooks/use-local-storage';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';


type User = {
  displayName: string;
  email: string;
} | null;

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-image");
  const [user, setUser] = useLocalStorage<User>('fitmaster-user', null);

  const handleLogout = () => {
    setUser(null);
  };

  const getInitials = (name: string) => {
    if (!name) return '';
    const names = name.split(' ');
    const initials = names.map(n => n[0]).join('');
    return initials.slice(0, 2).toUpperCase();
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Logo />
            <h1 className="text-2xl font-bold tracking-tight text-primary">
              FitMaster
            </h1>
          </div>
          <div className="hidden items-center space-x-4 md:flex">
            <nav className="flex items-center space-x-2">
                <a
                href="#features"
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted"
                >
                Recursos
                </a>
                <a
                href="#calculator"
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted"
                >
                Calculadora de IMC
                </a>
                <a
                href="#planner"
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted"
                >
                Planejador de Treino
                </a>
            </nav>
            {user ? (
               <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-9 w-9">
                       <AvatarFallback>{getInitials(user.displayName)}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{user.displayName}</p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Sair</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
                <Link href="/signup">
                    <Button variant="outline">Cadastre-se</Button>
                </Link>
            )}
          </div>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Abrir menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <nav className="grid gap-4 text-lg font-medium mt-8">
                <a href="#features" className="hover:text-primary">
                  Recursos
                </a>
                <a href="#calculator" className="hover:text-primary">
                  Calculadora de IMC
                </a>
                <a href="#planner" className="hover:text-primary">
                  Planejador de Treino
                </a>
                {user ? (
                   <button onClick={handleLogout} className="text-left font-semibold text-destructive">
                    Sair
                  </button>
                ) : (
                  <Link href="/signup">
                    <span className="font-semibold text-primary">
                      Cadastre-se
                    </span>
                  </Link>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative h-[70vh] w-full">
          {heroImage && (
            <Image
              src="https://i.ibb.co/6RfbRpPS/victor-freitas-Wv-DYd-XDzkhs-unsplash.jpg"
              alt={heroImage.description}
              fill
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
          <div className="relative z-10 flex h-full flex-col items-center justify-center text-center p-4">
            <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
              Bem-vindo(a) ao FitMaster
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              Sua jornada pessoal para uma vida mais forte e saudável começa agora. Vamos treinar?
            </p>
            <Button size="lg" className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90">
              Comece sua Jornada
            </Button>
          </div>
        </section>

        <section id="features" className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <Tabs defaultValue="dashboard" className="w-full">
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 md:grid-cols-6">
              <TabsTrigger value="dashboard">
                <LayoutDashboard className="mr-2" />
                Dashboard
              </TabsTrigger>
              <TabsTrigger value="exercise-log">
                <Dumbbell className="mr-2" />
                Registro
              </TabsTrigger>
              <TabsTrigger value="goal-tracker">
                <Target className="mr-2" />
                Metas
              </TabsTrigger>
               <TabsTrigger value="bmi-calculator">
                <Calculator className="mr-2" />
                IMC
              </TabsTrigger>
              <TabsTrigger value="workout-planner">
                <Bot className="mr-2" />
                Planejador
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
            <TabsContent value="bmi-calculator" className="pt-6">
              <BmiCalculator />
            </TabsContent>
            <TabsContent value="workout-planner" className="pt-6">
                <WorkoutPlanner />
            </TabsContent>
          </Tabs>
        </section>
      </main>

      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} FitMaster. Todos os direitos reservados.
        </div>
      </footer>
    </div>
  );
}
