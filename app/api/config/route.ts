import { NextResponse } from 'next/server';
import { serverSupabase } from '../../../lib/supabase-server';
const fallback=['Under ₹25 lakh','₹25–50 lakh','₹50 lakh–₹1 crore','Above ₹1 crore','I need help understanding the budget'];
export async function GET(){const db=serverSupabase();if(!db)return NextResponse.json({budgetBands:fallback});const {data}=await db.from('app_settings').select('budget_bands').eq('id',true).maybeSingle();return NextResponse.json({budgetBands:data?.budget_bands??fallback})}
