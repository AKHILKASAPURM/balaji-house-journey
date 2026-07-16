import { Answers, LeadClass } from './types';
export function leadScore(a: Answers, completed = true) {
 const property: Record<string,number>={'I own land and it is ready for construction':25,'I own land; approvals or preparation are pending':18,'I am looking to buy land':8,'I already own the home/apartment':25,'I have not decided yet':3};
 const timeline: Record<string,number>={'Immediately':25,'Within 1–3 months':20,'Within 3–6 months':12,'More than 6 months from now':5,'I am only researching right now':2};
 const prop=property[String(a.propertyStatus)] ?? 0, time=timeline[String(a.timeline)] ?? 0;
 const budget=a.budget==='I need help understanding the budget'?7:a.budget?20:0;
 const decision=a.decisionMakers==='Me'?15:a.decisionMakers?8:0;
 const score=prop+time+budget+decision+(completed?15:7);
 const classification: LeadClass=score>=70?'Hot':score>=40?'Warm':'Nurture';
 const flags:string[]=[];
 if(a.timeline==='Immediately') flags.push('High urgency');
 if(a.decisionMakers && a.decisionMakers!=='Me') flags.push('Decision pending');
 if(['I own land; approvals or preparation are pending','I am looking to buy land','I have not decided yet'].includes(String(a.propertyStatus))) flags.push('Property blocker');
 if(a.budget==='I need help understanding the budget') flags.push('Budget unclear');
 if(['Video consultation','Site visit'].includes(String(a.nextStep)) || ((a.inspiration as File[] | undefined)?.length ?? 0)>0) flags.push('High intent');
 if(a.vastu==='I would like guidance') flags.push('Vastu guidance');
 return {score,classification,flags};
}
