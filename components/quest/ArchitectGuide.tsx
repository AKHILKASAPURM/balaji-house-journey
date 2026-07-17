'use client';

import { Answers, Question } from '../../lib/types';
import { stages } from '../../lib/questions';

type GuideProps = {
  world: number;
  question?: Question;
  answers: Answers;
  acknowledgement?: string;
  quiet: boolean;
  onTip: () => void;
  onLedger: () => void;
  onQuiet: () => void;
};

const worlds = [
  { mission: 'We will mark the ground beneath your future home.', reward: 'Foundation Seal', pose: 'surveyor' },
  { mission: 'We will shape rooms around the people and rituals you cherish.', reward: 'Household Seal', pose: 'planner' },
  { mission: 'We will gather the colours, materials, and character of your home.', reward: 'Style Seal', pose: 'curator' },
  { mission: 'We will protect the priorities that deserve your investment first.', reward: 'Treasury Seal', pose: 'steward' },
];

const actions: Record<string, string> = {
  projectType: 'Choose the kind of home vision you want to begin.', propertyStatus: 'Place your foundation stone.', location: 'Mark the place where this story will stand.', facing: 'Mark your preferred direction.', vastu: 'Tell me how you would like Vastu considered.', propertySize: 'Choose the scale that feels right for your plans.', timeline: 'Set the pace that feels comfortable for your journey.', decisionMakers: 'Name the voices that will shape this home.', nextStep: 'Choose the next step that feels most useful.',
  household: 'Choose who your home will hold.', dailyLife: 'Choose the moments that fill your days.', essentialSpaces: 'Place the rooms your family needs most.', accessibility: 'Add the supports that can make life easier over time.', privacy: 'Set the balance between gathering and retreat.',
  mood: 'Save the feeling that feels most like home.', designLanguage: 'Choose the design language you want to carry forward.', materials: 'Collect the materials that speak to you.', colours: 'Choose the colour direction for your board.', features: 'Add any features worth exploring.', inspiration: 'Place any inspiration you would like us to study.',
  scope: 'Choose the work this quest should protect.', budget: 'Choose the range that feels comfortable to explore.', priority: 'Choose the balance that matters most.', featurePriority: 'Place your chosen features in their priority zones.', funding: 'Choose the funding path you are considering.',
};

const tips: Record<string, string> = {
  facing: 'Direction can inform daylight, entry sequence, and room placement. Your design team will refine it through site review.', vastu: 'Vastu preferences can be included as a design consideration and discussed with qualified professionals.', propertySize: 'An approximate size helps establish the right scale of spaces; it is not a final area calculation.', essentialSpaces: 'Choosing essential spaces first helps the plan protect daily routines before optional additions.', accessibility: 'Future-ready features can support comfort as needs change; detailed suitability needs professional review.', materials: 'Material choices can guide mood, maintenance, and budget discussions without deciding the final specification.', budget: 'A comfortable range helps set design priorities. A detailed estimate follows scope confirmation and site review.', featurePriority: 'Priorities help phase a vision thoughtfully; they do not determine final cost or feasibility.',
};

const printable = (value: unknown) => Array.isArray(value) ? value.join(', ') : typeof value === 'string' ? value : '';

export function architectAcknowledgement(question: Question | undefined, answers: Answers) {
  if (!question) return '';
  const value = printable(answers[question.id]);
  if (!value) return '';
  if (question.id === 'facing' && value === 'East-facing') return 'An east-facing entrance can welcome morning light. We will consider it as your plan develops.';
  if (question.id === 'household') return `A home for ${value.toLowerCase()} gives the courtyard a clear purpose.`;
  if (question.id === 'essentialSpaces') return `${value} will shape the daily rhythm of the plan.`;
  if (question.id === 'budget') return `We will protect your priorities within the ${value} range as the brief develops.`;
  if (question.id === 'featurePriority') return 'Your priority zones give the future blueprint a practical order.';
  if (question.id === 'mood' || question.id === 'designLanguage') return `${value} is now part of the visual language we will carry into your board.`;
  return `${value} has been marked in the Architect’s Ledger. It can inform the next decisions in your home vision.`;
}

export function ArchitectGuide({ world, question, answers, acknowledgement, quiet, onTip, onLedger, onQuiet }: GuideProps) {
  const guide = worlds[Math.min(world, worlds.length - 1)];
  const tip = tips[question?.id ?? ''];
  const action = actions[question?.id ?? ''] ?? 'Make the next mark in your blueprint.';
  const message = acknowledgement || (quiet ? action : `${guide.mission} ${action}`);
  return <aside className={`architect-guide ${quiet ? 'quiet' : ''} pose-${guide.pose}`} aria-label="Royal Architect guidance">
    <div className="architect-portrait" aria-hidden="true">
      <svg viewBox="0 0 150 180"><path className="architect-halo" d="M26 72a49 49 0 0 1 98 0"/><path className="architect-cloak" d="M26 172c5-50 29-71 49-71s44 21 49 71"/><path className="architect-face" d="M52 48c0-22 11-34 23-34s23 12 23 34v22c0 21-10 34-23 34S52 91 52 70z"/><path className="architect-hair" d="M49 52c0-29 14-42 27-42 19 0 29 15 27 42-8-12-17-18-28-18-10 0-18 7-26 18z"/><path className="architect-stole" d="M46 111 62 166h26l16-55-18 13-11-15-11 15z"/><path className="architect-tool" d="m108 83 22 42-7 4-22-42zM104 78l8-5 8 13-8 5z"/></svg>
      <span className="architect-title">Royal Architect</span>
    </div>
    <div className="architect-words"><p className="guide-kicker">{world === 0 && !acknowledgement ? 'Your first audience' : `Reward: ${guide.reward}`}</p><p>{message}</p>{!quiet && <small>{acknowledgement ? 'Your decision is safely recorded; you can adjust it anytime from the Ledger.' : `One clear mark at a time. Earn 5 Vision Points for each required decision.`}</small>}</div>
    <div className="architect-controls"><button type="button" onClick={onTip} disabled={!tip}>Ask the Architect</button><button type="button" onClick={onLedger}>Architect’s Ledger</button><button type="button" onClick={onQuiet} aria-pressed={quiet}>{quiet ? 'Full guidance' : 'Quiet Journey'}</button></div>
  </aside>;
}

export function ArchitectTip({ question, onClose }: { question?: Question; onClose: () => void }) {
  const text = tips[question?.id ?? ''] ?? 'This decision helps turn a broad wish into a clearer design brief. Your team will refine it with professional consultation and site review.';
  return <section className="architect-popover" role="dialog" aria-modal="true" aria-label="Architectural guidance"><button type="button" className="popover-close" onClick={onClose} aria-label="Close advice">×</button><p className="eyebrow">Why does this matter?</p><h2>Architect’s note</h2><p>{text}</p><button className="button primary" type="button" onClick={onClose}>Continue the quest</button></section>;
}

export function ArchitectLedger({ answers, currentWorld, onEdit, onClose }: { answers: Answers; currentWorld: number; onEdit: (world: number, question: number) => void; onClose: () => void }) {
  const display = (question: Question) => {
    const value = answers[question.id];
    if (question.type === 'location') return String(value ?? '').split('|').filter(Boolean).join(', ');
    if (question.type === 'priority') return Object.entries((value as Record<string, string>) ?? {}).map(([feature, zone]) => `${feature}: ${zone}`).join(' · ');
    return printable(value);
  };
  return <section className="ledger-sheet" role="dialog" aria-modal="true" aria-label="Architect’s Ledger"><div className="ledger-heading"><div><p className="eyebrow">Editable decisions</p><h2>Architect’s Ledger</h2><p>Every mark below is private to this quest. Choose one to adjust it.</p></div><button type="button" className="popover-close" onClick={onClose} aria-label="Close ledger">×</button></div><div className="ledger-worlds">{stages.map((stage, world) => <section className={world > currentWorld ? 'ledger-world locked' : 'ledger-world'} key={stage.title}><h3><span>{world + 1}</span>{stage.title.replace('The ', '')}</h3>{stage.questions.map((question, index) => { const value = display(question); return value ? <button type="button" key={question.id} onClick={() => onEdit(world, index)}><small>{question.label}</small><b>{value}</b><i>Adjust</i></button> : null; })}{!stage.questions.some((question) => Boolean(display(question))) && <p className="muted">No marks recorded yet.</p>}</section>)}</div></section>;
}
