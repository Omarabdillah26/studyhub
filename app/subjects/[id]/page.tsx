'use client';

import * as React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ArrowLeft,
  BookOpen,
  FileText,
  PenLine,
  PlayCircle,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { getChaptersForSubject, getSubject, quizSets } from '@/lib/data';
import type { MaterialKind } from '@/lib/types';

const kindMeta: Record<MaterialKind, { icon: React.ComponentType<{ className?: string }>; label: string }> = {
  notes: { icon: FileText, label: 'Notes' },
  slides: { icon: BookOpen, label: 'Slides' },
  video: { icon: PlayCircle, label: 'Video' },
  exercise: { icon: PenLine, label: 'Exercise' },
};

export default function SubjectDetailPage() {
  const params = useParams<{ id: string }>();
  const subject = getSubject(params.id);
  const chapterList = subject ? getChaptersForSubject(subject.id) : [];
  const relatedQuiz = subject ? quizSets.find((q) => q.subjectId === subject.id) : undefined;

  if (!subject) {
    return (
      <div className="space-y-4">
        <p className="text-muted-foreground">Subject not found.</p>
        <Button asChild variant="outline">
          <Link href="/subjects">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to subjects
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <Button asChild variant="ghost" size="sm" className="-ml-2 mb-3 text-muted-foreground">
          <Link href="/subjects">
            <ArrowLeft className="mr-1.5 h-4 w-4" /> All subjects
          </Link>
        </Button>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{subject.name}</h1>
            <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{subject.description}</p>
          </div>
          {relatedQuiz && (
            <Button asChild>
              <Link href={`/quizzes/${relatedQuiz.id}`}>Take the chapter quiz</Link>
            </Button>
          )}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Overall progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-1.5 flex justify-between text-sm">
            <span className="text-muted-foreground">
              {chapterList.filter((c) => c.progress === 100).length} of {chapterList.length} chapters completed
            </span>
            <span className="font-medium">{subject.progress}%</span>
          </div>
          <Progress value={subject.progress} />
        </CardContent>
      </Card>

      <div>
        <h2 className="mb-3 text-lg font-semibold">Chapters &amp; materials</h2>
        <Accordion type="single" collapsible className="space-y-3">
          {chapterList.map((chapter) => (
            <AccordionItem
              key={chapter.id}
              value={chapter.id}
              className="rounded-xl border bg-card px-4 last:border-b"
            >
              <AccordionTrigger className="hover:no-underline">
                <div className="flex flex-1 items-center justify-between gap-4 pr-2 text-left">
                  <div>
                    <span className="text-xs text-muted-foreground">
                      Chapter {chapter.number}
                    </span>
                    <p className="font-medium leading-tight">{chapter.title}</p>
                  </div>
                  <Badge
                    variant={chapter.progress === 100 ? 'default' : 'secondary'}
                    className="shrink-0"
                  >
                    {chapter.progress === 100 ? 'Completed' : `${chapter.progress}%`}
                  </Badge>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <p className="pb-3 text-sm text-muted-foreground">{chapter.summary}</p>
                <ul className="space-y-3">
                  {chapter.materials.map((m) => {
                    const meta = kindMeta[m.kind];
                    return (
                      <li
                        key={m.id}
                        className="rounded-lg border bg-background"
                      >
                        <div className="flex items-center gap-3 px-3 py-2.5 text-sm">
                          <meta.icon className="h-4 w-4 shrink-0 text-muted-foreground" />
                          <span className="min-w-0 flex-1 font-medium">{m.title}</span>
                          <Badge variant="outline" className="shrink-0">{meta.label}</Badge>
                          <span className="hidden shrink-0 text-xs text-muted-foreground sm:inline">
                            {m.duration}
                          </span>
                        </div>
                        {m.content ? (
                          <pre className="max-h-80 overflow-auto whitespace-pre-wrap border-t px-3 py-3 font-sans text-xs leading-relaxed text-muted-foreground sm:text-sm">
                            {m.content}
                          </pre>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}
