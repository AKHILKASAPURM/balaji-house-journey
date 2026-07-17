'use client';

import { ChangeEvent, useState } from 'react';
import { Answers, Question } from '../../lib/types';

type Props = {
  question: Question;
  answers: Answers;
  setAnswers: (answers: Answers) => void;
  rejectedStyles: string[];
  toggleRejectedStyle: (option: string) => void;
};

const choices = (value: unknown): string[] => Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [];
const selected = (answers: Answers, id: string) => answers[id];

export function StyleBoard({ answers }: { answers: Answers }) {
  const entries = [
    ['Mood', answers.mood], ['Language', answers.designLanguage], ['Palette', answers.colours],
    ...choices(answers.materials).map((material) => ['Material', material]),
  ].filter((entry): entry is [string, string] => typeof entry[1] === 'string' && Boolean(entry[1]));
  return <aside className="style-board" aria-label="Collected style board">
    <p className="eyebrow">Your collected board</p>
    {entries.length ? <div className="board-tags">{entries.map(([kind, value]) => <span key={`${kind}-${value}`}><small>{kind}</small>{value}</span>)}</div> : <p className="muted">Saved style cards will gather here.</p>}
  </aside>;
}

function LocationQuestion({ answers, setAnswers }: Pick<Props, 'answers' | 'setAnswers'>) {
  const parts = String(answers.location ?? '||').split('|');
  const update = (index: number, value: string) => {
    const next = [parts[0] ?? '', parts[1] ?? '', parts[2] ?? ''];
    next[index] = value;
    setAnswers({ ...answers, location: next.join('|') });
  };
  return <div className="site-marker">
    <span className="site-pin" aria-hidden="true">⌖</span>
    <div className="location"><input aria-label="City" value={parts[0] ?? ''} placeholder="City *" onChange={(event) => update(0, event.target.value)} /><input aria-label="Area or locality" value={parts[1] ?? ''} placeholder="Area / locality *" onChange={(event) => update(1, event.target.value)} /><input aria-label="PIN code" value={parts[2] ?? ''} placeholder="PIN code (optional)" inputMode="numeric" onChange={(event) => update(2, event.target.value)} /></div>
  </div>;
}

function UploadQuestion({ answers, setAnswers }: Pick<Props, 'answers' | 'setAnswers'>) {
  const [message, setMessage] = useState('');
  const onFiles = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []).slice(0, 5);
    if (files.some((file) => file.size > 10 * 1024 * 1024)) {
      setMessage('Each image must be under 10 MB.');
      return;
    }
    setMessage('');
    setAnswers({ ...answers, inspiration: files });
  };
  const value = selected(answers, 'inspiration');
  return <div className="upload-quest">
    <label className="upload"><input type="file" accept="image/png,image/jpeg,image/webp" multiple onChange={onFiles} /><span aria-hidden="true">▧</span><b>Place inspiration in the gallery</b><small>Up to 5 JPG, PNG, or WEBP images</small></label>
    {Array.isArray(value) && value.length > 0 && <p className="muted">{value.length} inspiration image{value.length > 1 ? 's' : ''} selected. They are stored privately after submission.</p>}
    <label className="consent mini"><input type="checkbox" checked={Boolean(answers.imageConsent)} onChange={(event) => setAnswers({ ...answers, imageConsent: event.target.checked })} /> I agree that Balaji Constructions may use these images to tailor visual inspiration for my project.</label>
    {message && <p className="error" role="alert">{message}</p>}
  </div>;
}

function PriorityQuestion({ answers, setAnswers, question }: Pick<Props, 'answers' | 'setAnswers' | 'question'>) {
  const features = [...new Set([...choices(answers.essentialSpaces), ...choices(answers.features)])];
  const priorities = (selected(answers, question.id) as Record<string, string>) ?? {};
  const zones = ['Essential now', 'Important if possible', 'Future upgrade', 'Not required'];
  if (!features.length) return <p className="priority-empty">Choose spaces or features earlier in the quest to arrange them in your treasury.</p>;
  return <div className="priority-zones">
    {features.map((feature) => <article className="priority-token" key={feature}>
      <b>{feature}</b>
      <div role="group" aria-label={`Priority for ${feature}`}>
        {zones.map((zone) => <button type="button" className={priorities[feature] === zone ? 'active' : ''} aria-pressed={priorities[feature] === zone} key={zone} onClick={() => setAnswers({ ...answers, [question.id]: { ...priorities, [feature]: zone } })}>{zone}</button>)}
      </div>
    </article>)}
  </div>;
}

export function QuestQuestion({ question, answers, setAnswers, rejectedStyles, toggleRejectedStyle }: Props) {
  const value = selected(answers, question.id);
  const updateSingle = (option: string) => setAnswers({ ...answers, [question.id]: option });
  const updateMany = (option: string) => {
    const previous = choices(value);
    const next = previous.includes(option) ? previous.filter((item) => item !== option) : [...previous, option];
    if (!question.max || next.length <= question.max) setAnswers({ ...answers, [question.id]: next });
  };

  if (question.type === 'location') return <LocationQuestion answers={answers} setAnswers={setAnswers} />;
  if (question.type === 'upload') return <UploadQuestion answers={answers} setAnswers={setAnswers} />;
  if (question.type === 'priority') return <PriorityQuestion answers={answers} setAnswers={setAnswers} question={question} />;
  if (question.type === 'text') return <div className="scribe"><span aria-hidden="true">✎</span><textarea value={String(value ?? '')} onChange={(event) => setAnswers({ ...answers, [question.id]: event.target.value })} placeholder={question.helper} maxLength={500} /><small>Optional — your Royal Architect will use this as a private note.</small></div>;

  if (question.id === 'mood' || question.id === 'designLanguage') {
    return <div className="style-gallery">
      {question.options?.map((option) => <article className={`style-card ${value === option ? 'saved' : ''} ${rejectedStyles.includes(option) ? 'rejected' : ''}`} key={option}>
        <div className="style-card-art" aria-hidden="true"><span>✦</span><i /></div><h3>{option}</h3>
        <div><button type="button" className="save-card" onClick={() => updateSingle(option)}>{value === option ? 'Saved to board' : 'Save to board'}</button><button type="button" className="reject-card" aria-pressed={rejectedStyles.includes(option)} onClick={() => toggleRejectedStyle(option)}>{rejectedStyles.includes(option) ? 'Restore' : 'Not for us'}</button></div>
      </article>)}
    </div>;
  }

  if (question.type === 'single' && question.id === 'facing') {
    return <div className="compass" role="radiogroup" aria-label={question.label}>
      <span className="compass-core" aria-hidden="true">N</span>
      {question.options?.map((option, index) => <button type="button" key={option} role="radio" aria-checked={value === option} className={`compass-option compass-${index} ${value === option ? 'active' : ''}`} onClick={() => updateSingle(option)}>{option.replace('-facing', '')}</button>)}
    </div>;
  }

  const tokenStyle = question.id === 'household' || question.id === 'dailyLife' || question.id === 'accessibility';
  const planStyle = question.id === 'essentialSpaces';
  return <div className={`${tokenStyle ? 'token-tray' : ''} ${planStyle ? 'plan-board' : ''} choice-grid`}>
    {question.options?.map((option) => {
      const active = question.type === 'multi' ? choices(value).includes(option) : value === option;
      return <button type="button" key={option} className={`quest-choice ${active ? 'active' : ''}`} aria-pressed={active} onClick={() => question.type === 'multi' ? updateMany(option) : updateSingle(option)}>
        {tokenStyle && <span className="token-icon" aria-hidden="true">{question.id === 'household' ? '●' : question.id === 'dailyLife' ? '✧' : '⌘'}</span>}
        {planStyle && <span className="room-shape" aria-hidden="true" />}
        <span>{option}</span>{question.type === 'multi' && <i aria-hidden="true">{active ? '✓' : '+'}</i>}
      </button>;
    })}
    {question.max && <p className="selection-hint">Choose up to {question.max}. {choices(value).length} selected.</p>}
  </div>;
}
