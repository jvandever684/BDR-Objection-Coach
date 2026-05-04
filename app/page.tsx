'use client';
import { useState } from 'react';

const objections = [
  'We already use CDK/Xtime for that.',
  'Just send me some information.',
  'We are too busy right now.',
  'I am not interested in adding another system.',
  'Our advisors already text customers.',
  'We tried video MPI before and it did not stick.',
  'Everything is working fine.',
  'Call me back next quarter.'
];

export default function Page(){
  const [persona,setPersona]=useState('Service Manager');
  const [product,setProduct]=useState('Dealerlogix + Text2Drive');
  const [objection,setObjection]=useState('We already use CDK/Xtime for that.');
  const [context,setContext]=useState('Busy service drive, advisors are overloaded, current tools exist but process may still be manual.');
  const [repResponse,setRepResponse]=useState('');
  const [mode,setMode]=useState('Full coaching');
  const [loading,setLoading]=useState(false);
  const [result,setResult]=useState('');
  const [error,setError]=useState('');

  async function coach(){
    setLoading(true); setError(''); setResult('');
    try{
      const res=await fetch('/api/coach',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({persona,product,objection,context,repResponse,mode})});
      const data=await res.json();
      if(!res.ok) throw new Error(data.error||'Something went wrong');
      setResult(data.coaching);
    }catch(e:any){setError(e.message)}finally{setLoading(false)}
  }

  return <main className="wrap">
    <div className="hero">
      <div><h1 className="title">BDR Objection Coach</h1><p className="sub">Built for automotive BDRs who are trying to generate interest and set demos with Service Managers. Enter an objection and get expert coaching, discovery questions, pain restatement, and a better demo-setting close.</p></div>
      <span className="pill">Goal: Set the demo, not close the sale</span>
    </div>
    <div className="grid">
      <section className="card pad">
        <h2>Objection Setup</h2>
        <div className="field"><label className="label">Persona</label><select className="select" value={persona} onChange={e=>setPersona(e.target.value)}><option>Service Manager</option><option>Fixed Ops Director</option><option>General Manager</option><option>Dealer Principal</option></select></div>
        <div className="field"><label className="label">Product Focus</label><select className="select" value={product} onChange={e=>setProduct(e.target.value)}><option>Dealerlogix + Text2Drive</option><option>Dealerlogix</option><option>Text2Drive</option><option>Service Lane Workflow</option></select></div>
        <div className="field"><label className="label">Common Objections</label><div className="row">{objections.map(o=><button key={o} className="chip" onClick={()=>setObjection(o)}>{o}</button>)}</div></div>
        <div className="field"><label className="label">Objection they are struggling with</label><textarea className="textarea" value={objection} onChange={e=>setObjection(e.target.value)} /></div>
        <div className="field"><label className="label">Dealership context</label><textarea className="textarea" value={context} onChange={e=>setContext(e.target.value)} /></div>
        <div className="field"><label className="label">What the rep said or wants to say (optional)</label><textarea className="textarea" placeholder="Paste the rep's response here if you want it scored." value={repResponse} onChange={e=>setRepResponse(e.target.value)} /></div>
        <div className="field"><label className="label">Coach Mode</label><select className="select" value={mode} onChange={e=>setMode(e.target.value)}><option>Full coaching</option><option>Just give me the talk track</option><option>Score my response</option><option>Give me sharper discovery questions</option></select></div>
        <button className="btn" onClick={coach} disabled={loading||!objection.trim()}>{loading?'Coaching...':'Coach This Objection'}</button>
        <p className="footer">Requires OPENAI_API_KEY in Vercel. No voice setup needed.</p>
      </section>
      <section className="card pad">
        <h2>AI Sales Coach Feedback</h2>
        {error && <div className="note">{error}</div>}
        {!result && !error && <div className="placeholder"><div><strong>Ready when you are.</strong><br/>Enter the objection, click Coach, and use the output in your next team coaching session.</div></div>}
        {result && <div className="out">{result}</div>}
      </section>
    </div>
  </main>
}
