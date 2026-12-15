'use client';

import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { subjects, getChaptersForSubject } from '@/lib/data';

const colorClasses: Record<string, string> = {
  blue: 'bg-blue-500/15 text-blue-600',
  emerald: 'bg-emerald-500/15 text-emerald-600',
  amber: 'bg-amber-500/15 text-amber-600',
  rose: 'bg-rose-500/15 text-rose-600',
};

export default function SubjectsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Subjects</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Browse your subjects, chapters and learning materials.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {subjects.map((s) => {
          const chapterList = getChaptersForSubject(s.id);
          return (
            <Link key={s.id} href={`/subjects/${s.id}`} className="group">
              <Card className="h-full transition-all group-hover:-translate-y-0.5 group-hover:shadow-md">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${colorClasses[s.color]}`}
                    >
                      <BookOpen className="h-5 w-5" />
                    </span>
                    <Badge variant="secondary">{chapterList.length} chapters</Badge>
                  </div>
                  <h2 className="mt-4 font-semibold leading-tight">{s.name}</h2>
                  <p className="mt-1.5 text-sm text-muted-foreground">{s.description}</p>
                  <div className="mt-4">
                    <div className="mb-1.5 flex justify-between text-xs text-muted-foreground">
                      <span>Progress</span>
                      <span>{s.progress}%</span>
                    </div>
                    <Progress value={s.progress} />
                  </div>
                  <p className="mt-4 flex items-center text-sm font-medium text-primary">
                    Open subject
                    <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </p>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
