'use client';

import * as React from 'react';
import { AlarmClock, ArrowLeft, CheckCircle2, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { examBank, subjects } from '@/lib/data';
import type { ExamQuestion, SubjectId } from '@/lib/types';

type Phase = 'setup' | 'running' | 'review';

const EXAM_SECONDS = 15 * 60;

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatTime(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function ExamPage() {
  const [phase, setPhase] = React.useState<Phase>('setup');
  const [subjectFilter, setSubjectFilter] = React.useState<SubjectId | 'all'>('all');
  const [questions, setQuestions] = React.useState<ExamQuestion[]>([]);
  const [step, setStep] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = React.useState(EXAM_SECONDS);

  const buildExam = (filter: SubjectId | 'all') => {
    const pool =
      filter === 'all'
        ? examBank
        : examBank.filter((q) => q.subjectId === filter);
    return shuffle(pool).slice(0, Math.min(8, pool.length));
  };

  const startExam = () => {
    setQuestions(buildExam(subjectFilter));
    setStep(0);
    setAnswers({});
    setSecondsLeft(EXAM_SECONDS);
    setPhase('running');
  };

  React.useEffect(() => {
    if (phase !== 'running') return;
    if (secondsLeft <= 0) {
      setPhase('review');
      return;
    }
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, secondsLeft]);

  const correctCount = questions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;
  const scorePct =
    questions.length > 0
      ? Math.round((correctCount / questions.length) * 100)
      : 0;
  const current = questions[step];
  const answeredCount = Object.keys(answers).length;

  const setupSection = () => (
    <div className="mx-auto max-w-2xl space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Trophy className="h-5 w-5 text-primary" /> Exam setup
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border p-4 text-center">
              <p className="text-2xl font-semibold">8</p>
              <p className="text-xs text-muted-foreground">randomized questions</p>
            </div>
            <div className="rounded-lg border p-4 text-center">
              <p className="text-2xl font-semibold">15:00</p>
              <p className="text-xs text-muted-foreground">time limit</p>
            </div>
            <div className="rounded-lg border p-4 text-center">
              <p className="text-2xl font-semibold">70%</p>
              <p className="text-xs text-muted-foreground">pass mark</p>
            </div>
          </div>
          <div>
            <p className="mb-2 text-sm font-medium">Subject</p>
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                variant={subjectFilter === 'all' ? 'default' : 'outline'}
                onClick={() => setSubjectFilter('all')}
              >
                Mixed (all subjects)
              </Button>
              {subjects.map((s) => (
                <Button
                  key={s.id}
                  size="sm"
                  variant={subjectFilter === s.id ? 'default' : 'outline'}
                  onClick={() => setSubjectFilter(s.id)}
                >
                  {s.shortName}
                </Button>
              ))}
            </div>
          </div>
          <Button size="lg" className="w-full" onClick={startExam}>
            <AlarmClock className="mr-2 h-5 w-5" /> Start exam
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            Questions are shuffled each attempt. The timer starts immediately and the exam
            submits automatically when time runs out.
          </p>
        </CardContent>
      </Card>
    </div>
  );

  const runningSection = () => {
    if (!current) return null;
    const lowTime = secondsLeft <= 60;
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div className="mb-1.5 flex justify-between text-xs text-muted-foreground">
              <span>
                Question {step + 1} of {questions.length} · {answeredCount} answered
              </span>
              <span>Exam simulation</span>
            </div>
            <Progress value={((step + 1) / questions.length) * 100} />
          </div>
          <span
            className={`flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-sm font-medium ${
              lowTime ? 'border-rose-500 text-rose-600' : ''
            }`}
          >
            <AlarmClock className="h-4 w-4" /> {formatTime(secondsLeft)}
          </span>
        </div>

        <Card>
          <CardContent className="space-y-4 p-6">
            <p className="text-lg font-medium leading-snug">{current.question}</p>
            <div className="space-y-2">
              {current.options.map((opt, i) => {
                const picked = answers[current.id] === i;
                return (
                  <button
                    key={opt}
                    onClick={() => setAnswers((a) => ({ ...a, [current.id]: i }))}
                    className={`w-full rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
                      picked ? 'border-primary bg-primary/10' : 'hover:bg-accent/60'
                    }`}
                  >
                    <span className="mr-2 font-medium">{String.fromCharCode(65 + i)}.</span>
                    {opt}
                  </button>
                );
              })}
            </div>
            <div className="flex justify-between gap-3 pt-2">
              <Button
                variant="outline"
                disabled={step === 0}
                onClick={() => setStep(step - 1)}
              >
                <ArrowLeft className="mr-2 h-4 w-4" /> Previous
              </Button>
              {step + 1 < questions.length ? (
                <Button onClick={() => setStep(step + 1)}>Next question</Button>
              ) : (
                <Button onClick={() => setPhase('review')}>
                  <CheckCircle2 className="mr-2 h-4 w-4" /> Submit exam
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  const reviewSection = () => (
    <div className="mx-auto max-w-3xl space-y-6">
      <Card>
        <CardContent className="flex flex-col items-center gap-2 p-8 text-center">
          <span
            className={`flex h-20 w-20 items-center justify-center rounded-full text-2xl font-bold ${
              scorePct >= 70
                ? 'bg-emerald-500/15 text-emerald-600'
                : 'bg-rose-500/15 text-rose-600'
            }`}
          >
            {scorePct}%
          </span>
          <p className="text-lg font-semibold">
            {scorePct >= 70 ? 'Congratulations, you passed!' : 'Not quite — keep practicing.'}
          </p>
          <p className="text-sm text-muted-foreground">
            {correctCount} of {questions.length} correct · time used{' '}
            {formatTime(EXAM_SECONDS - secondsLeft)}
          </p>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {questions.map((q, i) => {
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
                    <div className="mt-1.5 flex flex-wrap gap-2 text-xs">
                      <Badge variant="outline">
                        {subjects.find((s) => s.id === q.subjectId)?.shortName}
                      </Badge>
                      <Badge variant={correct ? 'default' : 'secondary'}>
                        Correct answer: {String.fromCharCode(65 + q.correctIndex)}.{' '}
                        {q.options[q.correctIndex]}
                      </Badge>
                    </div>
                  </div>
                </div>
                <p className="rounded-lg bg-accent/60 p-3 text-sm leading-relaxed">
                  <span className="font-medium">Explanation: </span>
                  {q.explanation}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-3">
        <Button onClick={startExam}>
          <RotateCcw className="mr-2 h-4 w-4" /> New randomized exam
        </Button>
        <Button variant="outline" onClick={() => setPhase('setup')}>
          Change settings
        </Button>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Exam Simulation</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Practice under real conditions: timed, randomized and fully scored.
        </p>
      </div>
      {phase === 'setup' && setupSection()}
      {phase === 'running' && runningSection()}
      {phase === 'review' && reviewSection()}
    </div>
  );
}
