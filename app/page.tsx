'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip as ChartTooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Flame,
  Layers,
  Target,
  Trophy,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { subjects, weeklyStudyMinutes, recentActivity, scoresByWeek } from '@/lib/data';
import { activityMeta } from '@/lib/activity';

const stats = [
  { label: 'Subjects', value: '4', icon: Target, hint: 'IDD · RDD · RPL · SQL' },
  { label: 'Quiz sets', value: '6', icon: CheckCircle2, hint: 'dari materi Drive UAS' },
  { label: 'Exam bank', value: '40+', icon: Trophy, hint: 'soal simulasi siap pakai' },
  { label: 'Flashcards', value: '32', icon: Flame, hint: 'konsep kunci tiap mapel' },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Selamat datang
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Materi UAS dari Drive sudah dimuat. Mulai dari Subjects, Quizzes, atau Exam.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardContent className="flex items-start justify-between p-5">
              <div>
                <p className="text-sm text-muted-foreground">{s.label}</p>
                <p className="mt-1 text-2xl font-semibold">{s.value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{s.hint}</p>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <s.icon className="h-5 w-5" />
              </span>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Study time this week</CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyStudyMinutes}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis dataKey="day" tickLine={false} axisLine={false} fontSize={12} />
                <YAxis tickLine={false} axisLine={false} fontSize={12} unit="m" width={40} />
                <ChartTooltip
                  formatter={(value) => [`${value} min`, 'Study time']}
                  contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }}
                />
                <Bar dataKey="minutes" fill="hsl(var(--chart-1))" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Average quiz score</CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={scoresByWeek}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis dataKey="week" tickLine={false} axisLine={false} fontSize={12} />
                <YAxis domain={[0, 100]} tickLine={false} axisLine={false} fontSize={12} width={40} />
                <ChartTooltip
                  formatter={(value) => [`${value}%`, 'Score']}
                  contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }}
                />
                <Line type="monotone" dataKey="score" stroke="hsl(var(--chart-2))" strokeWidth={2.5} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle className="text-base">Subjects</CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link href="/subjects">
                View all <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-5">
            {subjects.map((s) => (
              <div key={s.id}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <Link href={`/subjects/${s.id}`} className="font-medium hover:underline">
                    {s.name}
                  </Link>
                  <span className="text-muted-foreground">{s.progress}%</span>
                </div>
                <Progress value={s.progress} />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle className="text-base">Recent activity</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivity.map((a) => {
              const meta = activityMeta[a.type];
              return (
                <div key={a.id} className="flex gap-3">
                  <span
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${meta.className}`}
                  >
                    <meta.icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium leading-tight">{a.label}</p>
                    <p className="truncate text-xs text-muted-foreground">{a.detail}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{a.when}</p>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="transition-colors hover:bg-accent/50">
          <Link href="/quizzes" className="block p-5">
            <BookOpen className="h-5 w-5 text-primary" />
            <p className="mt-3 font-medium">Take a quiz</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Test yourself with multiple-choice and essay questions.
            </p>
          </Link>
        </Card>
        <Card className="transition-colors hover:bg-accent/50">
          <Link href="/flashcards" className="block p-5">
            <Layers className="h-5 w-5 text-primary" />
            <p className="mt-3 font-medium">Review flashcards</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Memorise key concepts with quick flip cards.
            </p>
          </Link>
        </Card>
        <Card className="transition-colors hover:bg-accent/50">
          <Link href="/exams" className="block p-5">
            <Trophy className="h-5 w-5 text-primary" />
            <p className="mt-3 font-medium">Simulate an exam</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Timed, randomized mock exams with final scoring.
            </p>
          </Link>
        </Card>
      </div>
    </div>
  );
}
