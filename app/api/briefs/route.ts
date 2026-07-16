import { NextRequest, NextResponse } from 'next/server';
import { briefSchema } from '../../../lib/brief-schema';
import { serverSupabase } from '../../../lib/supabase-server';
import { createHash, randomBytes } from 'crypto';

const attempts=new Map<string,{count:number;at:number}>();
function allowed(ip:string){const now=Date.now(),hit=attempts.get(ip);if(!hit||now-hit.at>60_000){attempts.set(ip,{count:1,at:now});return true}if(hit.count>=8)return false;hit.count++;return true}
export async function POST(request:NextRequest){
 const ip=request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'anonymous'; if(!allowed(ip))return NextResponse.json({error:'Too many requests. Please try again shortly.'},{status:429});
 const result=briefSchema.safeParse(await request.json().catch(()=>null));if(!result.success)return NextResponse.json({error:'Please check the submitted details.'},{status:400});
 const db=serverSupabase();if(!db)return NextResponse.json({error:'Submission service is not configured.'},{status:503});
 const b=result.data,manageToken=randomBytes(32).toString('base64url');const {error}=await db.from('project_briefs').insert({id:b.id,name:b.name,mobile:b.mobile,email:b.email||null,consent:true,consent_at:new Date().toISOString(),answers:b.answers,score:b.score,classification:b.classification,flags:b.flags,crm_stage:'New',manage_token_hash:createHash('sha256').update(manageToken).digest('hex')});if(error)return NextResponse.json({error:'We could not save your journey. Please try again.'},{status:500});
 return NextResponse.json({ok:true,manageToken},{status:201});
}
