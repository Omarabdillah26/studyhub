'use client';

import * as React from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, CheckCircle2, PenLine, RotateCcw, XCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { getSubject, quizSets } from '@/lib/data';

type Phase = 'mcq' | 'essay' | 'results';

export default function QuizRunnerPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const quiz = quizSets.find((q) => q.id === params.id);

  const [step, setStep] = React.useState(0);
  const [phase, setPhase] = React.useState<Phase>('mcq');
  const [answers, setAnswers] = React.useState<Record<string, number>>({});
  const [revealed, setRevealed] = React.useState<Record<string, boolean>>({});
  const [essayDrafts, setEssayDrafts] = React.useState<Record<string, string>>({});
  const [essayChecks, setEssayChecks] = React.useState<Record<string, boolean>>({});

  if (!quiz) {
    return (
      <div className="space-y-4">
        <p className="text-muted-foreground">Quiz not found.</p>
        <Button asChild variant="outline">
          <Link href="/quizzes">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to quizzes
          </Link>
        </Button>
      </div>
    );
  }

  const subject = getSubject(quiz.subjectId)!;
  const totalMcq = quiz.mcqs.length;
  const correctCount = quiz.mcqs.filter((q) => answers[q.id] === q.correctIndex).length;
  const scorePct = Math.round((correctCount / totalMcq) * 100);

  const current = phase === 'mcq' ? quiz.mcqs[step] : undefined;

  const reveal = () => {
    if (!current) return;
    setRevealed((r) => ({ ...r, [current.id]: true }));
  };

  const next = () => {
    if (step + 1 < totalMcq) {
      setStep(step + 1);
    } else {
      setPhase('essay');
    }
  };

  const restart = () => {
    setStep(0);
    setPhase('mcq');
    setAnswers({});
    setRevealed({});
    setEssayDrafts({});
    setEssayChecks({});
  };

  const essaySection = () => (
    <div className="space-y-4">
      {quiz.essays.map((essay) => {
        const checked = essayChecks[essay.id];
        return (
          <Card key={essay.id}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <PenLine className="h-4 w-4 text-primary" /> Essay question
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="font-medium leading-relaxed">{essay.prompt}</p>
              <Textarea
                rows={6}
                placeholder="Write your answer here..."
                value={essayDrafts[essay.id] ?? ''}
                onChange={(e) =>
                  setEssayDrafts((d) => ({ ...d, [essay.id]: e.target.value }))
                }
              />
              {!checked ? (
                <Button onClick={() => setEssayChecks((c) => ({ ...c, [essay.id]: true }))}>
                  Reveal model answer &amp; key points
                </Button>
              ) : (
                <div className="space-y-3">
                  <div>
                    <p className="mb-2 text-sm font-medium">Key points to self-check:</p>
                    <ul className="space-y-1.5">
                      {essay.keyPoints.map((kp) => (
                        <li key={kp} className="flex items-start gap-2 text-sm">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                          {kp}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Separator />
                  <div className="rounded-lg bg-accent/60 p-4">
                    <p className="mb-1 text-sm font-medium">Model answer</p>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {essay.modelAnswer}
                    </p>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Compare your answer with the model and award yourself a score out of 10.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        );
      })}
      <Button size="lg" onClick={() => setPhase('results')}>
        Finish &amp; see my score
      </Button>
    </div>
  );

  const resultsSection = () => (
    <div className="space-y-6">
      <Card>
        <CardContent className="flex flex-col items-center gap-2 p-8 text-center">
          <span
            className={`flex h-16 w-16 items-center justify-center rounded-full text-2xl font-bold ${
              scorePct >= 70
                ? 'bg-emerald-500/15 text-emerald-600'
                : 'bg-amber-500/15 text-amber-600'
            }`}
          >
            {scorePct}%
          </span>
          <p className="text-lg font-semibold">
            {correctCount} of {totalMcq} multiple-choice correct
          </p>
          <p className="text-sm text-muted-foreground">
            {scorePct >= 70
              ? 'Great work — you have a solid grasp of this chapter.'
              : 'Good effort. Review the explanations below and try again.'}
          </p>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {quiz.mcqs.map((q, i) => {
          const picked = answers[q.id];
          const correct = picked === q.correctIndex;
          return (
            <Card key={q.id}>
              <CardContent className="space-y-3 p-5">
                <div className="flex items-start gap-2">
                  {correct ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  ) : (
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
                  )}
                  <div>
                    <p className="font-medium leading-snug">
                      {i + 1}. {q.question}
                    </p>
                    {!correct && (
                      <p className="mt-1 text-sm text-muted-foreground">
                        Your answer: {picked != null ? q.options[picked] : 'not answered'}
                      </p>
                    )}
                  </div>
                </div>
                <p className="rounded-lg bg-accent/60 p-3 text-sm leading-relaxed">
                  <span className="font-medium">Why: </span>
                  {q.explanation}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-3">
        <Button onClick={restart}>
          <RotateCcw className="mr-2 h-4 w-4" /> Retry quiz
        </Button>
        <Button asChild variant="outline">
          <Link href="/quizzes">Back to quizzes</Link>
        </Button>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Button asChild variant="ghost" size="sm" className="-ml-2 mb-3 text-muted-foreground">
          <Link href="/quizzes">
            <ArrowLeft className="mr-1.5 h-4 w-4" /> All quizzes
          </Link>
        </Button>
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">{quiz.title}</h1>
          <Badge variant="secondary">{subject.shortName}</Badge>
        </div>
        {phase !== 'results' && (
          <div className="mt-4">
            <div className="mb-1.5 flex justify-between text-xs text-muted-foreground">
              <span>
                {phase === 'mcq'
                  ? `Question ${step + 1} of ${totalMcq}`
                  : `Essays (${quiz.essays.length})`}
              </span>
              <span>{phase === 'mcq' ? 'Multiple choice' : 'Written answers'}</span>
            </div>
            <Progress
              value={
                phase === 'mcq' ? ((step + 1) / totalMcq) * 100 : 100
              }
            />
          </div>
        )}
      </div>

      {phase === 'mcq' && current && (
        <Card>
          <CardContent className="space-y-4 p-6">
            <p className="text-lg font-medium leading-snug">{current.question}</p>
            <div className="space-y-2">
              {current.options.map((opt, i) => {
                const picked = answers[current.id] === i;
                const isRevealed = revealed[current.id];
                const isCorrect = i === current.correctIndex;
                return (
                  <button
                    key={opt}
                    onClick={() => !isRevealed && setAnswers((a) => ({ ...a, [current.id]: i }))}
                    disabled={isRevealed}
                    className={`w-full rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
                      isRevealed && isCorrect
                        ? 'border-emerald-500 bg-emerald-500/10'
                        : isRevealed && picked
                          ? 'border-rose-500 bg-rose-500/10'
                          : picked
                            ? 'border-primary bg-primary/10'
                            : 'hover:bg-accent/60'
                    }`}
                  >
                    <span className="mr-2 font-medium">
                      {String.fromCharCode(65 + i)}.
                    </span>
                    {opt}
                  </button>
                );
              })}
            </div>
            {revealed[current.id] && (
              <p className="rounded-lg bg-accent/60 p-3 text-sm leading-relaxed">
                <span className="font-medium">Explanation: </span>
                {current.explanation}
              </p>
            )}
            <div className="flex gap-3">
              {!revealed[current.id] ? (
                <Button
                  disabled={answers[current.id] == null}
                  onClick={reveal}
                >
                  Check answer
                </Button>
              ) : (
                <Button onClick={next}>
                  {step + 1 < totalMcq ? 'Next question' : 'Continue to essays'}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {phase === 'essay' && essaySection()}
      {phase === 'results' && resultsSection()}
    </div>
  );
}
