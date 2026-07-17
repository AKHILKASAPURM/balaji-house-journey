'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';
import { QuestHud, QuestMap, questWorlds, Seal } from '../components/quest/WorldMap';
import { QuestQuestion, StyleBoard } from '../components/quest/QuestQuestion';
import { ArchitectGuide, ArchitectLedger, ArchitectTip, architectAcknowledgement } from '../components/quest/ArchitectGuide';
import { stages } from '../lib/questions';
import { leadScore } from '../lib/score';
import { Answers, Brief, Question, Stage } from '../lib/types';

const LEGACY_DRAFT_KEY = 'balaji-house-journey-draft-v1';
const DRAFT_KEY = 'balaji-house-journey-quest-v2';

type QuestDraft = { version: 2; answers: Answers; screen: number; qi: number; awardKeys: string[]; rejectedStyles: string[]; quietJourney?: boolean };

const stringChoices = (value: unknown): string[] => Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [];
const summary = (answers: Answers) => `A ${String(answers.mood ?? 'thoughtful').toLowerCase()}, ${String(answers.designLanguage ?? 'personal').toLowerCase()} vision for a ${String(answers.projectType ?? 'home project').toLowerCase()}, shaped around ${Array.isArray(answers.essentialSpaces) ? answers.essentialSpaces.slice(0, 2).join(' and ').toLowerCase() : 'the people who gather there'}.`;

function isQuestionValid(question: Question | undefined, answers: Answers) {
  if (!question) return true;
  const value = answers[question.id];
  if (!question.required) return !(question.type === 'upload' && Array.isArray(value) && value.length > 0 && !answers.imageConsent);
  if (question.type === 'location') return String(value ?? '').split('|').slice(0, 2).every(Boolean);
  if (question.type === 'priority') return Object.values((value as Record<string, string>) ?? {}).some((zone) => zone === 'Essential now' || zone === 'Important if possible');
  return Array.isArray(value) ? value.length > 0 : Boolean(value);
}

function isWorldComplete(stage: Stage, answers: Answers) {
  return stage.questions.filter((question) => question.required).every((question) => isQuestionValid(question, answers));
}

function firstIncompleteQuestion(stage: Stage, answers: Answers) {
  const first = stage.questions.findIndex((question) => !isQuestionValid(question, answers));
  return first === -1 ? Math.max(0, stage.questions.length - 1) : first;
}

function serialisableAnswers(answers: Answers) {
  const next = { ...answers };
  delete next.inspiration;
  return next;
}

function pointsFor(awardKeys: string[]) {
  return awardKeys.reduce((total, key) => total + (key.startsWith('question:') ? 5 : key.startsWith('explore:') ? 5 : key.startsWith('seal:') ? 10 : key === 'final' ? 25 : 0), 0);
}

function dialogueFor(world: number, questionId?: string) {
  if (questionId === 'facing') return 'Stand at the threshold with me. Which way does the light greet your home?';
  if (questionId === 'essentialSpaces') return 'Place only the rooms that truly earn a place in your daily life.';
  if (questionId === 'mood' || questionId === 'designLanguage') return 'Keep what stirs recognition. Leave behind what does not feel like home.';
  if (questionId === 'featurePriority') return 'A wise plan gives each wish its rightful moment.';
  return [
    'Every enduring home begins with a clear foundation.',
    'A home is shaped by the lives it protects.',
    'Stone, light, colour, and craft reveal the soul of a home.',
    'We can balance ambition, time, and treasure with care.',
  ][world] ?? 'Your blueprint is ready for its final seal.';
}

export function Pack({ brief, shared = false, questXp }: { brief: Brief; shared?: boolean; questXp?: number }) {
  const answers = brief.answers;
  const score = leadScore(answers);
  const location = String(answers.location ?? '').split('|');
  const readiness = score.classification === 'Hot' ? 'Ready to plan' : score.classification === 'Warm' ? 'Preparing your foundations' : 'Exploring possibilities';
  const focus = stringChoices(answers.accessibility).some((item) => item.includes('Elder')) ? 'elder-friendly circulation' : stringChoices(answers.essentialSpaces).some((item) => item.includes('storage')) ? 'storage-led planning' : 'family-centred common areas';
  const concepts = ['Exterior Vision', 'Heart of the Home', 'Signature Space'];
  return <main className="pack royal-pack">
    <section className="pack-cover blueprint-scroll">
      <svg className="blueprint-frame" viewBox="0 0 900 520" aria-hidden="true"><path d="M74 88h752v342H74zM118 132h664v254H118zM450 88v342M74 260h752" /><circle cx="450" cy="260" r="96" /><path d="m450 164 19 76 77 20-77 20-19 76-19-76-77-20 77-20z" /></svg>
      <p className="eyebrow">Balaji Constructions presents</p><Seal symbol="♛" label="Vision Architect badge" />
      <p className="pack-reward">{shared ? 'A completed Home Vision blueprint' : `Vision Architect${questXp ? ` · ${questXp} Vision Points` : ''}`}</p>
      <h1>Your Home Vision</h1><p className="lede">{brief.name ?? 'A private vision'} · {location[0] || 'Your city'}{location[1] ? `, ${location[1]}` : ''}</p><p className="vision">{summary(answers)}</p>
    </section>
    <section className="concepts"><div className="section-heading"><p className="eyebrow">The Royal Architect's scroll</p><h2>Concepts to explore</h2><p className="muted">A safe visual starting point for your consultation.</p></div>{answers.uploadNotice && <p className="error">{String(answers.uploadNotice)}</p>}<div className="concept-grid">{concepts.map((concept, index) => <article className={`concept c${index}`} key={concept}><div className="concept-arch" aria-hidden="true"><span>⌂</span></div><h3>{concept}</h3><p>Your tailored concept images will be prepared after your consultation.</p><small>Concept illustration placeholder only. Final design, feasibility, materials, Vastu review, permissions, and cost require professional consultation and site review.</small></article>)}</div></section>
    <section className="brief-grid">
      <article><p className="eyebrow">Lifestyle & space brief</p><h2>A home for {stringChoices(answers.household).length ? stringChoices(answers.household).join(', ').toLowerCase() : 'your household'}</h2><p>{stringChoices(answers.dailyLife).length ? stringChoices(answers.dailyLife).join(' · ') : 'A life thoughtfully planned.'}</p><p><b>Focus:</b> {focus}</p></article>
      <article><p className="eyebrow">Style board</p><h2>{String(answers.designLanguage ?? 'Your style')} · {String(answers.mood ?? 'Your mood')}</h2><p>{String(answers.colours ?? 'A considered colour direction')}</p><div className="chips">{stringChoices(answers.materials).map((material) => <span key={material}>{material}</span>)}</div></article>
      <article><p className="eyebrow">Budget & priority compass</p><h2>{String(answers.scope ?? 'Your project')}</h2><p><b>{String(answers.budget ?? 'Planning range')}</b> · {String(answers.priority ?? 'Balance')}</p><p className="notice">Your selected range is a planning indicator. A detailed estimate follows scope confirmation and site review.</p></article>
      <article><p className="eyebrow">Timeline & readiness</p><h2>{readiness}</h2><p>{String(answers.timeline ?? 'A considered pace')} · {String(answers.propertyStatus ?? 'Property to be confirmed')}</p><p>Next: our team can help turn this starting vision into a practical brief.</p></article>
    </section>
    {!shared && <section className="pack-actions"><a className="button primary" href={process.env.NEXT_PUBLIC_BOOKING_URL || '#consultation'}>Book Your Design Consultation</a><a className="button ghost" href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || ''}`}>Request a Site Visit</a><ShareButton brief={brief} /></section>}
  </main>;
}

function ShareButton({ brief }: { brief: Brief }) {
  const [message, setMessage] = useState('');
  const [shareUrl, setShareUrl] = useState('');
  const create = async () => {
    if (!brief.manageToken) { setMessage('Sharing becomes available once the secure submission service is configured.'); return; }
    if (!confirm('Your shared pack may include selected household, locality, budget-range, style, and project-preference information. It never includes contact details, raw answers, internal notes, score, or CRM data. Continue?')) return;
    const response = await fetch('/api/shares', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: brief.id, manageToken: brief.manageToken }) });
    const data = await response.json();
    if (!response.ok) { setMessage(data.error || 'We could not create a link.'); return; }
    setShareUrl(data.url); await navigator.clipboard?.writeText(data.url); setMessage('Private link copied. It expires automatically and can be revoked below.');
    navigator.share?.({ title: 'Our Home Vision', url: data.url }).catch(() => undefined);
  };
  const revoke = async () => {
    const token = shareUrl.split('/').pop();
    if (!token || !brief.manageToken) return;
    const response = await fetch('/api/shares', { method: 'DELETE', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: brief.id, manageToken: brief.manageToken, token }) });
    setMessage(response.ok ? 'That Family Council link has been revoked.' : 'We could not revoke that link.');
    if (response.ok) setShareUrl('');
  };
  return <div className="share-actions"><button className="button ghost" onClick={create}>Share with Your Family Council</button>{shareUrl && <button className="text-button" onClick={revoke}>Revoke current link</button>}{message && <p className="muted" role="status">{message}</p>}</div>;
}

export default function HouseJourney() {
  const [screen, setScreen] = useState(-1);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [awardKeys, setAwardKeys] = useState<string[]>([]);
  const [rejectedStyles, setRejectedStyles] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [resumeNote, setResumeNote] = useState('');
  const [mapOpen, setMapOpen] = useState(false);
  const [tipOpen, setTipOpen] = useState(false);
  const [ledgerOpen, setLedgerOpen] = useState(false);
  const [quietJourney, setQuietJourney] = useState(false);
  const [worldSummary, setWorldSummary] = useState<number | null>(null);
  const [reward, setReward] = useState('');
  const [pendingBrief, setPendingBrief] = useState<Brief | null>(null);
  const [ready, setReady] = useState(false);
  const [submitted, setSubmitted] = useState<Brief | null>(null);
  const [budgetBands, setBudgetBands] = useState<string[]>(['Under ₹25 lakh', '₹25–50 lakh', '₹50 lakh–₹1 crore', 'Above ₹1 crore', 'I need help understanding the budget']);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      const legacy = localStorage.getItem(LEGACY_DRAFT_KEY);
      const parsed = JSON.parse(saved || legacy || 'null') as Partial<QuestDraft> | null;
      if (parsed?.answers) {
        const restored = { ...parsed.answers } as Answers;
        if ('inspiration' in restored) { delete restored.inspiration; setResumeNote('Your quest has been restored. For privacy, please re-add any inspiration images before submitting.'); }
        setAnswers(restored); setScreen(typeof parsed.screen === 'number' ? parsed.screen : 0); setQuestionIndex(typeof parsed.qi === 'number' ? parsed.qi : 0); setAwardKeys(Array.isArray(parsed.awardKeys) ? parsed.awardKeys : []); setRejectedStyles(Array.isArray(parsed.rejectedStyles) ? parsed.rejectedStyles : []); setQuietJourney(Boolean(parsed.quietJourney));
      }
    } catch { /* A damaged local draft should not prevent a new quest. */ }
    setReady(true);
  }, []);

  useEffect(() => { fetch('/api/config').then((response) => response.ok ? response.json() : null).then((data) => { if (Array.isArray(data?.budgetBands)) setBudgetBands(data.budgetBands); }).catch(() => undefined); }, []);

  useEffect(() => {
    if (!ready || screen < 0 || submitted) return;
    const draft: QuestDraft = { version: 2, answers: serialisableAnswers(answers), screen, qi: questionIndex, awardKeys, rejectedStyles, quietJourney };
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    localStorage.removeItem(LEGACY_DRAFT_KEY);
  }, [answers, awardKeys, questionIndex, quietJourney, ready, rejectedStyles, screen, submitted]);

  const worldComplete = useMemo(() => stages.map((stage) => isWorldComplete(stage, answers)), [answers]);
  const unlocked = [true, worldComplete[0], worldComplete[1], worldComplete[2], worldComplete[3]];
  const completed = [...worldComplete, Boolean(submitted)];
  const activeWorld = Math.max(0, Math.min(screen, 4));
  const baseQuestion = screen >= 0 && screen < stages.length ? stages[screen].questions[questionIndex] : undefined;
  const question = baseQuestion?.id === 'budget' ? { ...baseQuestion, options: budgetBands } : baseQuestion;
  const xp = pointsFor(awardKeys);
  const seals = awardKeys.filter((key) => key.startsWith('seal:')).length + (awardKeys.includes('final') ? 1 : 0);
  const acknowledgement = architectAcknowledgement(question, answers);

  const award = (key: string) => {
    if (awardKeys.includes(key)) return;
    setAwardKeys((previous) => [...previous, key]);
    setReward(key.startsWith('question:') ? '+5 Vision Points · Decision marked' : key.startsWith('explore:') ? '+5 Vision Points · Architect’s insight found' : key.startsWith('seal:') ? `${questWorlds[Number(key.split(':')[1])].seal} earned` : 'Vision Architect badge earned');
  };
  const toggleRejectedStyle = (option: string) => setRejectedStyles((previous) => previous.includes(option) ? previous.filter((item) => item !== option) : [...previous, option]);
  const visitWorld = (world: number) => {
    if (!unlocked[world]) { setError('That region remains locked until the previous seal is restored.'); return; }
    setError(''); setMapOpen(false);
    if (world === 4) { setScreen(4); return; }
    setScreen(world); setQuestionIndex(firstIncompleteQuestion(stages[world], answers));
  };
  const editFromLedger = (world: number, index: number) => { setLedgerOpen(false); setWorldSummary(null); setError(''); setScreen(world); setQuestionIndex(index); };
  const continueFromLedger = () => {
    if (worldSummary === null) return;
    const finishedWorld = worldSummary;
    setWorldSummary(null);
    if (finishedWorld === stages.length - 1) { setScreen(4); return; }
    const nextWorld = finishedWorld + 1;
    setScreen(nextWorld); setQuestionIndex(firstIncompleteQuestion(stages[nextWorld], answers));
  };
  const back = () => {
    setError('');
    if (questionIndex > 0) { setQuestionIndex(questionIndex - 1); return; }
    if (screen > 0) { const previousWorld = screen - 1; setScreen(previousWorld); setQuestionIndex(stages[previousWorld].questions.length - 1); return; }
    setScreen(-1);
  };
  const next = () => {
    if (!question) return;
    if (!isQuestionValid(question, answers)) { setError(question.type === 'upload' ? 'Please agree before we use your selected images.' : 'Choose an answer before the Royal Architect continues.'); return; }
    setError(''); if (question.required) award(`question:${screen}:${question.id}`);
    if (questionIndex < stages[screen].questions.length - 1) { setQuestionIndex(questionIndex + 1); return; }
    if (!isWorldComplete(stages[screen], answers)) { setError('A required part of this region still needs your direction.'); return; }
    award(`seal:${screen}`);
    setWorldSummary(screen);
  };
  const explore = () => { if (screen >= 0 && screen < 4) award(`explore:${screen}`); };
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); const form = new FormData(event.currentTarget); const name = String(form.get('name') || '').trim(); const mobile = String(form.get('mobile') || '').trim(); const email = String(form.get('email') || '').trim(); const consent = form.get('consent') === 'on';
    if (!name || !/^[0-9+() -]{8,20}$/.test(mobile) || !consent) { setError('Please enter your name, a valid mobile number, and your contact consent.'); return; }
    const scored = leadScore(answers, true); const brief: Brief = { id: crypto.randomUUID(), createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), completed: true, answers, name, mobile, email, consent, crmStage: 'New', ...scored };
    let uploadFailed = false;
    try {
      const payload = { ...brief, answers: { ...answers, inspiration: [] } };
      const response = await fetch('/api/briefs', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) });
      if (response.ok) {
        const manageToken = String((await response.json()).manageToken); brief.manageToken = manageToken;
        for (const file of (answers.inspiration as File[] || [])) { const upload = new FormData(); upload.set('briefId', brief.id); upload.set('manageToken', manageToken); upload.set('file', file); const uploadResult = await fetch('/api/uploads', { method: 'POST', body: upload }); if (!uploadResult.ok) uploadFailed = true; }
      } else if (process.env.NEXT_PUBLIC_SUPABASE_URL) { setError((await response.json()).error || 'We could not save your journey.'); return; }
    } catch { if (process.env.NEXT_PUBLIC_SUPABASE_URL) { setError('Connection interrupted. Your answers and quest progress are still saved on this device.'); return; } }
    award('final'); localStorage.setItem('balaji-house-journey-brief', JSON.stringify(brief)); localStorage.removeItem(DRAFT_KEY); localStorage.removeItem(LEGACY_DRAFT_KEY); if (uploadFailed) brief.answers.uploadNotice = 'Some inspiration images could not be saved. Your completed brief and Vision Pack are safe.'; setPendingBrief(brief);
  };

  if (submitted) return <Pack brief={submitted} questXp={pointsFor(awardKeys.includes('final') ? awardKeys : [...awardKeys, 'final'])} />;

  if (pendingBrief) return <main className="handoff-chamber"><div className="handoff-blueprint" aria-hidden="true"><span>✦</span></div><ArchitectGuide world={3} answers={answers} quiet={false} acknowledgement="You have marked your land, shaped your daily life, chosen your style, and protected your priorities. Your Home Vision is ready." onTip={() => undefined} onLedger={() => undefined} onQuiet={() => undefined} /><section><p className="eyebrow">Final blueprint</p><h1>The Royal Architect hands you your Home Vision.</h1><p>Your seals, decisions, and 200 Vision Points now become a private starting brief for your consultation.</p><button className="button primary" onClick={() => setSubmitted(pendingBrief)}>Unfurl My Home Vision <span>→</span></button></section></main>;

  if (screen === -1) return <main className="quest-gate"><div className="gate-copy"><p className="eyebrow">Balaji Constructions</p><h1>The House Journey: <em>Royal Architect’s Quest</em></h1><p className="lede">Step into an original architectural world and shape the first blueprint for your home, one meaningful decision at a time.</p><div className="welcome-card"><span>7–10 minutes</span><span>Private by design</span><span>Mobile-first quest</span></div><p className="privacy">Your information is used only to help with your project. <a href={process.env.NEXT_PUBLIC_PRIVACY_URL || '/privacy'}>Read our privacy notice</a>.</p><button className="button primary" onClick={() => { setScreen(0); setQuestionIndex(firstIncompleteQuestion(stages[0], answers)); }}>Enter the quest <span>→</span></button>{resumeNote && <p className="resume-note" role="status">{resumeNote}</p>}</div><div className="gate-architect"><ArchitectGuide world={0} answers={answers} quiet={quietJourney} onTip={() => setTipOpen(true)} onLedger={() => setLedgerOpen(true)} onQuiet={() => setQuietJourney((value) => !value)} /></div><div className="gate-map"><QuestMap activeWorld={0} unlocked={unlocked} completed={completed} onSelect={visitWorld} /></div>{tipOpen && <ArchitectTip question={undefined} onClose={() => setTipOpen(false)} />}{ledgerOpen && <ArchitectLedger answers={answers} currentWorld={0} onEdit={editFromLedger} onClose={() => setLedgerOpen(false)} />}</main>;

  return <main className="quest-shell">
    <QuestHud xp={xp} seals={seals} activeWorld={activeWorld} onMap={() => setMapOpen(true)} />
    {mapOpen && <div className="map-sheet" role="dialog" aria-modal="true" aria-label="Quest map"><div className="map-sheet-panel"><button className="map-close" type="button" onClick={() => setMapOpen(false)} aria-label="Close map">×</button><QuestMap activeWorld={activeWorld} unlocked={unlocked} completed={completed} onSelect={visitWorld} /></div></div>}
    {tipOpen && <ArchitectTip question={question} onClose={() => setTipOpen(false)} />}
    {ledgerOpen && <ArchitectLedger answers={answers} currentWorld={activeWorld} onEdit={editFromLedger} onClose={() => setLedgerOpen(false)} />}
    {worldSummary !== null && <section className="seal-reveal" role="dialog" aria-modal="true" aria-label={`${questWorlds[worldSummary].seal} earned`}><div className="seal-burst" aria-hidden="true">✦</div><Seal symbol={questWorlds[worldSummary].icon} label={`${questWorlds[worldSummary].seal} earned`} /><p className="eyebrow">Region restored</p><h1>{questWorlds[worldSummary].seal}</h1><p>The Royal Architect has entered your choices in the Ledger. Review them now or unlock the next region when you are ready.</p><div><button type="button" className="button ghost" onClick={() => setLedgerOpen(true)}>Open Architect’s Ledger</button><button type="button" className="button primary" onClick={continueFromLedger}>Unlock next region <span>→</span></button></div></section>}
    {reward && <button className="reward-toast" type="button" onClick={() => setReward('')} aria-label="Dismiss reward">{reward}</button>}
    {screen === 4 ? <section className="completion-chamber"><QuestMap compact activeWorld={4} unlocked={unlocked} completed={completed} onSelect={visitWorld} /><div className="completion-copy"><p className="eyebrow">Path of Completion</p><Seal symbol="♛" label="Final Vision Architect badge" /><h1>Claim your Home Vision Pack</h1><p className="guide">“Your blueprint has found its form. Tell us where the Royal Architect may send the next step.”</p></div><form className="contact-card royal-contact" onSubmit={submit}><label>Full name<input name="name" required autoComplete="name" /></label><label>Mobile number<input name="mobile" required inputMode="tel" autoComplete="tel" /></label><label>Email address <small>(optional)</small><input name="email" type="email" autoComplete="email" /></label><label className="consent"><input name="consent" type="checkbox" required /> I agree that Balaji Constructions may contact me about my home project. I have read the privacy notice.</label>{error && <p className="error" role="alert">{error}</p>}<button className="button primary" type="submit">Reveal My Home Vision <span>→</span></button><button className="text-button" type="button" onClick={() => visitWorld(3)}>Return to my blueprint</button></form></section> : <section className="quest-stage">
      <div className="stage-route"><span className="world-count">World {screen + 1} of 4</span><span>{questWorlds[screen].short}</span><div><i style={{ width: `${((questionIndex + 1) / stages[screen].questions.length) * 100}%` }} /></div></div>
      <article className="quest-card">
        <ArchitectGuide world={screen} question={question} answers={answers} acknowledgement={acknowledgement} quiet={quietJourney} onTip={() => setTipOpen(true)} onLedger={() => setLedgerOpen(true)} onQuiet={() => setQuietJourney((value) => !value)} />
        <p className="eyebrow">{stages[screen].title}</p><p className="question-count">Decision {questionIndex + 1} of {stages[screen].questions.length}</p><h1>{question?.label}</h1>{question?.helper && question.type !== 'text' && question.type !== 'upload' && <p className="muted">{question.helper}</p>}
        {question && <QuestQuestion question={question} answers={answers} setAnswers={setAnswers} rejectedStyles={rejectedStyles} toggleRejectedStyle={toggleRejectedStyle} world={screen} />}
        {screen === 2 && <StyleBoard answers={answers} />}
        <div className="explore-row"><button type="button" className="explore-button" onClick={explore} disabled={awardKeys.includes(`explore:${screen}`)}>{awardKeys.includes(`explore:${screen}`) ? 'Architect’s note studied' : 'Study the architect’s note +5 VP'}</button><span>Vision Points reward progress and discovery, never your choices.</span></div>
        {error && <p className="error" role="alert">{error}</p>}<div className="controls"><button className="button ghost" onClick={back}>Back</button><button className="button primary" onClick={next}>{questionIndex === stages[screen].questions.length - 1 ? 'Restore this region' : 'Set this in stone'} <span>→</span></button></div>
      </article>
    </section>}
    <div className="sr-only" aria-live="polite">{error || `${xp} Vision Points and ${seals} seals earned.`}</div>
  </main>;
}
