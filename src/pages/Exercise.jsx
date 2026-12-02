import {useMemo,useState} from 'react';
import {useResource,useAction} from '../hooks.js';
import Msg from '../Msg.jsx';
import {DAYS,todayISO,dayName,addDays,weekStart,planWeek,planPhase,fmtTime,byOrder} from '../lib.js';

export default function Exercise(){
  const plan=useResource('/workout-plan');const ex=useResource('/workout-exercises');
  const logs=useResource('/workout-log');const body=useResource('/body');
  const [msg,setMsg]=useState(null);const act=useAction(setMsg);
  const today=todayISO();
  const [code,setCode]=useState(null);
  const [phase,setPhase]=useState(Math.min(3,Math.max(1,planPhase(today))));
  const [form,setForm]=useState({logDate:today,sessionName:'',durationMin:'',kcal:'',notes:''});

  const sessions=useMemo(()=>[...plan.items].sort((a,b)=>DAYS.indexOf(a.dayOfWeek)-DAYS.indexOf(b.dayOfWeek)),[plan.items]);
  const todays=sessions.find(s=>s.dayOfWeek===dayName(today));
  const current=sessions.find(s=>s.id===(code??todays?.id))||sessions[0];
  const exercises=ex.items.filter(e=>e.sessionCode===current?.sessionCode).sort(byOrder);

  const weight=useMemo(()=>{const w=body.items.filter(b=>b.weightKg).sort((a,b)=>b.measureDate.localeCompare(a.measureDate))[0];return w?Number(w.weightKg):72},[body.items]);
  const estKcal=(s,min)=>s&&min?Math.round(Number(s.met)*weight*(Number(min)/60)):'';

  const ws=weekStart(today),we=addDays(ws,6);
  const weekLogs=logs.items.filter(l=>l.logDate>=ws&&l.logDate<=we);
  const doneThisWeek=(s)=>weekLogs.some(l=>l.sessionName===s.sessionName);
  const hardPlanned=sessions.filter(s=>s.sessionType==='Hard').length;
  const hardDone=sessions.filter(s=>s.sessionType==='Hard'&&doneThisWeek(s)).length;

  const pickSession=(name)=>{const s=sessions.find(x=>x.sessionName===name);setForm(f=>({...f,sessionName:name,durationMin:s?String(s.durationMin):'',kcal:s?String(estKcal(s,s.durationMin)):''}))};
  const save=()=>act(async()=>{
    await logs.create({logDate:form.logDate,sessionName:form.sessionName,durationMin:Number(form.durationMin)||null,kcal:Number(form.kcal)||null,notes:form.notes});
    setForm({logDate:today,sessionName:'',durationMin:'',kcal:'',notes:''});
  },'Workout logged.');

  const recent=[...logs.items].sort((a,b)=>b.logDate.localeCompare(a.logDate)).slice(0,10);

  return <>
    <section className="panel">
      <div className="sectionhead"><div><h2>Exercise</h2><p className="muted">12-week bodyweight plan · plan week {planWeek(today)} · hard sessions this week: <b>{hardDone}/{hardPlanned}</b></p></div></div>
      {plan.error&&<p className="error">{plan.error}</p>}<Msg msg={msg} clear={()=>setMsg(null)}/>
      <div className="weekstrip">{sessions.map(s=><button key={s.id} className={(current?.id===s.id?'active ':'')+(s.dayOfWeek===dayName(today)?'istoday':'')} onClick={()=>setCode(s.id)}>
        <small>{s.dayOfWeek.slice(0,3)}{doneThisWeek(s)?' ✓':''}</small><span>{s.sessionName.split(':').slice(-1)[0].trim()}</span></button>)}</div>
    </section>

    {current&&<section className="panel">
      <div className="sectionhead"><div><h2>{current.sessionName}</h2><p className="muted">{current.dayOfWeek} · {fmtTime(current.startTime)} · {current.durationMin} min · MET {current.met}</p></div>
        <div className="seg">{[1,2,3].map(p=><button key={p} className={phase===p?'active':''} onClick={()=>setPhase(p)}>P{p}{planPhase(today)===p?' (now)':''}</button>)}</div></div>
      <div className="tablewrap"><table>
        <thead><tr><th>Exercise</th><th>Sets × reps (P{phase})</th><th>Form cue</th></tr></thead>
        <tbody>{exercises.map(e=><tr key={e.id}><td className="wrap"><b>{e.exercise}</b></td><td>{e['phase'+phase]}</td><td className="wrap muted">{e.cue}</td></tr>)}</tbody>
      </table>{exercises.length===0&&<p className="muted">No exercise detail for this session.</p>}</div>
    </section>}

    <section className="panel">
      <h2>Log a workout</h2>
      <div className="formgrid">
        <label>Date<input type="date" value={form.logDate} onChange={e=>setForm({...form,logDate:e.target.value})}/></label>
        <label>Session<select value={form.sessionName} onChange={e=>pickSession(e.target.value)}><option value="">Choose…</option>{sessions.map(s=><option key={s.id}>{s.sessionName}</option>)}</select></label>
        <label>Minutes<input type="number" min="0" value={form.durationMin} onChange={e=>{const v=e.target.value;const s=sessions.find(x=>x.sessionName===form.sessionName);setForm({...form,durationMin:v,kcal:s?String(estKcal(s,v)):form.kcal})}}/></label>
        <label>Calories (estimate: MET × {weight} kg × hours)<input type="number" min="0" value={form.kcal} onChange={e=>setForm({...form,kcal:e.target.value})}/></label>
        <label className="wide">Notes<input value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} placeholder="How it felt, reps hit, pain, etc."/></label>
        <div className="actions"><button className="primary" disabled={!form.sessionName||!form.logDate} onClick={save}>Save workout</button></div>
      </div>
      <div className="tablewrap"><table>
        <thead><tr><th>Date</th><th>Session</th><th>Min</th><th>kcal</th><th>Notes</th><th></th></tr></thead>
        <tbody>{recent.map(l=><tr key={l.id}><td>{l.logDate}</td><td><b>{l.sessionName}</b></td><td>{l.durationMin??'—'}</td><td>{l.kcal??'—'}</td><td className="wrap muted">{l.notes}</td>
          <td><button className="dangerlink" onClick={()=>act(()=>logs.remove(l.id))}>Delete</button></td></tr>)}</tbody>
      </table>{recent.length===0&&<p className="muted">No workouts logged yet.</p>}</div>
    </section>
  </>;
}
