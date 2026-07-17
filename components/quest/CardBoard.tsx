'use client';

import { CSSProperties, ReactNode } from 'react';
import { Answers } from '../../lib/types';

type CardProps = {
  option: string;
  active: boolean;
  onPlace: () => void;
  onSetAside?: () => void;
  category?: string;
  index?: number;
  actionLabel?: string;
};

const flavour: Record<string, string> = {
  'Build a new independent home': 'Raise a new threshold for the lives within.',
  'Design interiors for a new home/apartment': 'Shape the character of rooms already waiting.',
  'Renovate my existing home': 'Give familiar walls a renewed rhythm.',
  'I own land and it is ready for construction': 'A clear ground is ready for its first stone.',
  'East-facing': 'A direction to consider with the morning light.',
  'Working from home': 'A quiet corner for focus and flow.',
  'Children’s study and play': 'Room for curiosity, movement, and growth.',
  'Home office': 'A dedicated place for ideas to take shape.',
  'Pooja room': 'A calm threshold for reflection.',
  'Natural wood': 'Warm grain and a human touch.',
  'Stone textures': 'A grounded, enduring surface story.',
  'Courtyard': 'An open heart for air, light, and gathering.',
  'Large windows/natural light': 'Let the day become part of the room.',
  'Essential now': 'Protect this first in the working blueprint.',
  'Important if possible': 'Keep this close as the vision develops.',
  'Future upgrade': 'Leave a thoughtful place for tomorrow.',
};

export function QuestCard({ option, active, onPlace, onSetAside, category = 'Quest card', index = 0, actionLabel = 'Place on board' }: CardProps) {
  return <article className={`quest-card-piece ${active ? 'is-placed' : ''}`} style={{ '--card-index': index } as CSSProperties}>
    <div className="card-piece-art" aria-hidden="true"><svg viewBox="0 0 100 72"><path d="M12 58 50 10l38 48H12Z"/><path d="M29 58V42h42v16M41 42V30h18v12"/><circle cx="50" cy="21" r="4"/></svg><span>{category.slice(0, 2).toUpperCase()}</span></div>
    <div className="card-piece-copy"><small>{category}</small><h3>{option}</h3><p>{flavour[option] || 'A choice that can inform the home vision.'}</p></div>
    <div className="card-piece-actions"><button type="button" className={active ? 'placed-card' : 'place-card'} onClick={onPlace} aria-pressed={active}>{active ? 'Placed ✓' : actionLabel}</button>{onSetAside && <button type="button" className="aside-card" onClick={onSetAside} aria-pressed={!active}>{active ? 'Remove' : 'Set aside'}</button>}</div>
  </article>;
}

export function WorldBoard({ world, answers, children }: { world: number; answers: Answers; children?: ReactNode }) {
  const selected = Object.entries(answers).flatMap(([key, value]) => Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string').map((item) => ({ key, item })) : typeof value === 'string' && value ? [{ key, item: value }] : []).slice(-8);
  const labels = ['Foundation board', 'Courtyard plan', 'Style collection', 'Treasury table'][world] || 'Blueprint board';
  return <section className={`world-board board-${world}`} aria-label={labels}>
    <div className="world-board-heading"><div><p className="eyebrow">{labels}</p><h2>Your placed pieces</h2></div><span className="piece-count" aria-label={`${selected.length} pieces placed`}>{selected.length} pieces</span></div>
    <div className="placed-pieces">{selected.length ? selected.map(({ key, item }, index) => <span className="placed-piece" key={`${key}-${item}-${index}`}><i aria-hidden="true">✦</i>{item}</span>) : <p className="muted">Your selected cards will gather here.</p>}</div>
    {children}
  </section>;
}
