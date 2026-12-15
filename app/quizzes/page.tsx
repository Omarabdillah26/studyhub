'use client';

import Link from 'next/link';
import { ArrowRight, CheckCircle2, PenLine } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getSubject, quizSets } from '@/lib/data';

export default function QuizzesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Quizzes</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Quick checks with multiple-choice and essay questions, scores and explanations.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {quizSets.map((quiz) => {
          const subject = getSubject(quiz.subjectId);
          return (
            <Link key={quiz.id} href={`/quizzes/${quiz.id}`} className="group">
              <Card className="h-full transition-all group-hover:-translate-y-0.5 group-hover:shadow-md">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Badge variant="secondary">{subject?.shortName}</Badge>
                    <span>{subject?.name}</span>
                  </div>
                  <h2 className="mt-3 font-semibold leading-tight">{quiz.title}</h2>
                  <div className="mt-3 flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-4 w-4" /> {quiz.mcqs.length} multiple choice
                    </span>
                    <span className="flex items-center gap-1.5">
                      <PenLine className="h-4 w-4" /> {quiz.essays.length} essay
                    </span>
                  </div>
                  <p className="mt-4 flex items-center text-sm font-medium text-primary">
                    Start quiz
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
