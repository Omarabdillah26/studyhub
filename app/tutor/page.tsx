'use client';

import * as React from 'react';
import { Bot, Send, Sparkles, User } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { subjects } from '@/lib/data';
import { cn } from '@/lib/utils';

interface Message {
  id: number;
  role: 'user' | 'tutor';
  text: string;
}

const suggestions = [
  'Explain the difference between INNER JOIN and LEFT JOIN',
  'What is visual hierarchy and why does it matter?',
  'Give me 3 practice questions about Git',
  'Summarise the Agile vs Waterfall debate',
];

function tutorReply(input: string): string {
  const q = input.toLowerCase();

  if (q.includes('join') || q.includes('sql')) {
    return 'INNER JOIN keeps only rows that match in both tables, while LEFT JOIN keeps every row from the left table and fills in NULL when there is no match on the right. A good rule of thumb: use INNER JOIN when you only care about pairs that exist, and LEFT JOIN when the "left side" must always appear — like listing all customers even if they never ordered.\n\nPractice question: given tables customers(id, name) and orders(id, customer_id, amount), write a query showing each customer and their total order value, including customers with zero orders. (Hint: LEFT JOIN + SUM + GROUP BY.)';
  }
  if (q.includes('visual hierarchy') || q.includes('design') || q.includes('ui')) {
    return 'Visual hierarchy is the arrangement of elements so the eye knows what to look at first. You create it with size (bigger = more important), contrast (standout colors and weight), spacing (isolating key content) and alignment (order through structure). For example, a large bold heading with generous whitespace above it reads as a page title before the smaller body text below it.\n\nPractice question: name two ways to make a "Submit" button more prominent than surrounding text without changing its color.';
  }
  if (q.includes('git') || q.includes('branch') || q.includes('merge')) {
    return 'Git lets teams work on the same codebase through branches — independent lines of development. The typical workflow: create a branch per feature, commit there, push, then open a pull request so teammates can review before you merge into main. Merge conflicts appear when two branches change the same lines; Git asks you to resolve them by hand.\n\nPractice questions:\n1. What is the difference between merge and rebase?\n2. When would a merge conflict occur?\n3. Why keep main always deployable?';
  }
  if (q.includes('agile') || q.includes('waterfall') || q.includes('scrum')) {
    return 'Waterfall completes each phase (requirements, design, build, test, deploy) in strict order — great for stable, well-documented projects. Agile works in short iterations, delivering working software often and welcoming changing requirements. Scrum is the most popular Agile framework: sprints, a prioritised backlog owned by the Product Owner, and retrospectives to improve the process.\n\nPractice question: describe one project where Waterfall beats Agile and justify your choice.';
  }
  if (q.includes('test')) {
    return 'Testing comes in levels: unit tests check one function in isolation, integration tests verify pieces work together, and end-to-end tests simulate a real user journey. Aim for a "test pyramid" — many fast unit tests, fewer integration tests, a handful of E2E tests. Testable code usually means small, decoupled functions with clear inputs and outputs.\n\nPractice question: what makes code hard to unit test, and how would you fix it?';
  }
  return 'Great question! Here is how I would approach it:\n\n1. Break the topic into its core concepts and define each in one sentence.\n2. Connect them to something you already know from your chapters.\n3. Test yourself: close this chat and write a 3-line summary from memory.\n\nIf you want, ask me about a specific subject — IDD, RDD, Software Engineering or SQL — and I will explain the concept and generate a few practice questions for you. (This is a preview tutor with sample responses; full AI answers are coming later.)';
}

export default function TutorPage() {
  const [messages, setMessages] = React.useState<Message[]>([
    {
      id: 0,
      role: 'tutor',
      text: 'Hi Alex! I am your StudyHub tutor. Ask me to explain a lesson, summarise a chapter or generate practice questions. What are we studying today?',
    },
  ]);
  const [input, setInput] = React.useState('');
  const [thinking, setThinking] = React.useState(false);
  const bottomRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, thinking]);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || thinking) return;
    const userMsg: Message = { id: Date.now(), role: 'user', text: trimmed };
    setMessages((m) => [...m, userMsg]);
    setInput('');
    setThinking(true);
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        { id: Date.now() + 1, role: 'tutor', text: tutorReply(trimmed) },
      ]);
      setThinking(false);
    }, 900);
  };

  return (
    <div className="mx-auto flex h-[calc(100vh-9rem)] max-w-3xl flex-col space-y-4">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Bot className="h-5 w-5" />
        </span>
        <div>
          <h1 className="text-xl font-semibold tracking-tight">AI Tutor</h1>
          <p className="text-sm text-muted-foreground">
            Explains lessons and generates practice questions.
          </p>
        </div>
        <Badge variant="secondary" className="ml-auto">Preview</Badge>
      </div>

      <Card className="flex min-h-0 flex-1 flex-col">
        <CardContent className="flex min-h-0 flex-1 flex-col gap-4 p-4">
          <div className="min-h-0 flex-1 space-y-4 overflow-y-auto pr-1">
            {messages.map((m) => (
              <div
                key={m.id}
                className={cn('flex gap-3', m.role === 'user' && 'flex-row-reverse')}
              >
                <span
                  className={cn(
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-full',
                    m.role === 'tutor'
                      ? 'bg-primary/10 text-primary'
                      : 'bg-accent text-accent-foreground'
                  )}
                >
                  {m.role === 'tutor' ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
                </span>
                <div
                  className={cn(
                    'max-w-[80%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed',
                    m.role === 'tutor'
                      ? 'rounded-tl-sm bg-accent/70'
                      : 'rounded-tr-sm bg-primary text-primary-foreground'
                  )}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {thinking && (
              <div className="flex gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Bot className="h-4 w-4" />
                </span>
                <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm bg-accent/70 px-4 py-3">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:0ms]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:150ms]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:300ms]" />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="shrink-0 space-y-3">
            <div className="flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  disabled={thinking}
                  className="flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground disabled:opacity-50"
                >
                  <Sparkles className="h-3 w-3" />
                  {s}
                </button>
              ))}
            </div>
            <form
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
            >
              <Textarea
                rows={1}
                placeholder="Ask anything about your subjects..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    send(input);
                  }
                }}
                className="max-h-32 min-h-11 flex-1 resize-none"
              />
              <Button type="submit" size="icon" className="h-11 w-11 shrink-0" disabled={!input.trim() || thinking}>
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
