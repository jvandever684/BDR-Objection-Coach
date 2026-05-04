import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) return NextResponse.json({ error: 'Missing OPENAI_API_KEY in Vercel Environment Variables.' }, { status: 500 });
    const body = await req.json();
    const { objection, product, persona, context, repResponse, mode } = body;
    const system = `You are an elite BDR sales coach with deep automotive dealership fixed operations experience. Coach reps who sell Dealerlogix + Text2Drive, with the goal of setting a qualified demo, not closing the full sale. Be direct, practical, and concise. The best coaching should teach reps to acknowledge the objection, ask sharper discovery questions, uncover operational pain, restate the pain, connect to impact, and ask for a demo with a product specialist. Avoid hype and generic SaaS language. Make it sound like a real dealership service lane conversation.`;
    const user = `Coach this BDR objection situation.\n\nPersona: ${persona || 'Service Manager'}\nProduct focus: ${product || 'Dealerlogix + Text2Drive'}\nObjection: ${objection || ''}\nDealership context: ${context || 'Not provided'}\nRep attempted response: ${repResponse || 'Not provided'}\nCoach mode: ${mode || 'Full coaching'}\n\nReturn in this exact format:\n1. What the objection really means\n2. Best discovery questions to ask next\n3. Better response/talk track\n4. Pain restatement example\n5. Demo-setting close\n6. What NOT to say\n7. Score the rep response from 1-10, if provided`;
    const res = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({ model: process.env.OPENAI_MODEL || 'gpt-4.1-mini', input: [{ role: 'system', content: system }, { role: 'user', content: user }] })
    });
    const data = await res.json();
    if (!res.ok) return NextResponse.json({ error: data.error?.message || 'OpenAI request failed' }, { status: 500 });
    const text = data.output_text || data.output?.flatMap((o:any)=>o.content||[]).map((c:any)=>c.text||'').join('\n') || 'No response generated.';
    return NextResponse.json({ coaching: text });
  } catch (e:any) {
    return NextResponse.json({ error: e.message || 'Unexpected error' }, { status: 500 });
  }
}
