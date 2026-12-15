'use client';

import * as React from 'react';
import { ArrowLeft, ArrowRight, Layers, RotateCcw } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { subjects, flashcards as allCards } from '@/lib/data';
import type { SubjectId } from '@/lib/types';

export default function FlashcardsPage() {
  const [subjectFilter, setSubjectFilter] = React.useState<SubjectId | 'all'>('all');
  const [index, setIndex] = React.useState(0);
  const [flipped, setFlipped] = React.useState(false);
  const [known, setKnown] = React.useState<Record<string, boolean>>({});

  const deck = React.useMemo(
    () =>
      subjectFilter === 'all'
        ? allCards
        : allCards.filter((c) => c.subjectId === subjectFilter),
    [subjectFilter]
  );

  React.useEffect(() => {
    setIndex(0);
    setFlipped(false);
  }, [subjectFilter]);

  const card = deck[index];

  const go = (dir: 1 | -1) => {
    setFlipped(false);
    setIndex((i) => (i + dir + deck.length) % deck.length);
  };

  const markKnown = (value: boolean) => {
    if (card) setKnown((k) => ({ ...k, [card.id]: value }));
    go(1);
  };

  const knownCount = deck.filter((c) => known[c.id]).length;

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Flashcards</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Click a card to flip it. Mark cards you know to move through the deck faster.
          </p>
        </div>
        <Badge variant="secondary" className="gap-1.5">
          <Layers className="h-3.5 w-3.5" /> {knownCount}/{deck.length} marked known
        </Badge>
      </div>

      <Tabs value={subjectFilter} onValueChange={(v) => setSubjectFilter(v as SubjectId | 'all')}>
        <TabsList className="flex-wrap">
          <TabsTrigger value="all">All</TabsTrigger>
          {subjects.map((s) => (
            <TabsTrigger key={s.id} value={s.id}>
              {s.shortName}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {card ? (
        <>
          <button
            onClick={() => setFlipped((f) => !f)}
            className="group block w-full [perspective:1200px]"
            aria-label="Flip flashcard"
          >
            <div
              className="relative h-72 w-full transition-transform duration-500 [transform-style:preserve-3d] sm:h-80"
              style={{ transform: flipped ? 'rotateX(180deg)' : 'rotateX(0deg)' }}
            >
              <Card className="absolute inset-0 flex [backface-visibility:hidden]">
                <CardContent className="flex w-full flex-col items-center justify-center gap-4 p-8 text-center">
                  <Badge variant="outline">
                    {subjects.find((s) => s.id === card.subjectId)?.shortName}
                  </Badge>
                  <p className="text-xl font-medium leading-relaxed sm:text-2xl">
                    {card.front}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Click to reveal the answer
                  </p>
                </CardContent>
              </Card>
              <Card className="absolute inset-0 flex [backface-visibility:hidden] [transform:rotateX(180deg)]">
                <CardContent className="flex w-full flex-col items-center justify-center gap-4 bg-accent/40 p-8 text-center">
                  <p className="text-lg leading-relaxed sm:text-xl">{card.back}</p>
                </CardContent>
              </Card>
            </div>
          </button>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button variant="outline" size="icon" onClick={() => go(-1)} aria-label="Previous card">
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <span className="min-w-16 text-center text-sm text-muted-foreground">
              {index + 1} / {deck.length}
            </span>
            <Button variant="outline" size="icon" onClick={() => go(1)} aria-label="Next card">
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <Button variant="outline" onClick={() => markKnown(false)}>
              <RotateCcw className="mr-2 h-4 w-4" /> Review again
            </Button>
            <Button onClick={() => markKnown(true)}>
              <Layers className="mr-2 h-4 w-4" /> I know this
            </Button>
          </div>
        </>
      ) : (
        <p className="text-center text-muted-foreground">No flashcards for this subject yet.</p>
      )}
    </div>
  );
}
