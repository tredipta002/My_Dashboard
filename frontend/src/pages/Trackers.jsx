import {useMemo,useState} from 'react';
import {useResource,useAction} from '../hooks.js';
import {request} from '../api.js';
import Msg from '../Msg.jsx';
import {Bar,Spark} from '../ui.jsx';
import {DAYS,todayISO,addDays,weekStart,byOrder} from '../lib.js';

export default function Trackers(){
  const [tab,setTab]=useState('Habits');
  return <>
    <nav>{['Habits','Body'].map(t=><button key={t} className={tab===t?'active':''} onClick={()=>setTab(t)}>{t}</button>)}</nav>
    {tab==='Habits'?<Habits/>:<Body/>}
  </>;
}

function Habits(){
  const habits=useResource('/habits');const checks=useResource('/habit-checks');
  const [msg,setMsg]=useState(null);const act=useAction(setMsg);
  const [start,setStart]=useState(weekStart(todayISO()));
  const [name,setName]=useState('');
  const today=todayISO();
  const dates=DAYS.map((_,i)=>addDays(start,i));
  const sorted=[...habits.items].sort(byOrder);
  const checkMap=useMemo(()=>{const m=new Map();checks.items.forEach(c=>m.set(c.habitId+'|'+c.logDate,c.id));return m},[checks.items]);

  const toggle=(h,d)=>{const id=checkMap.get(h.id+'|'+d);return act(()=>id?checks.remove(id):checks.create({habitId:h.id,logDate:d}))};
  const addHabit=()=>act(async()=>{await habits.create({name:name.trim(),sortOrder:(sorted.at(-1)?.sortOrder||0)+1});setName('')});
  const delHabit=(h)=>confirm(`Delete "${h.name}" and its history?`)&&act(async()=>{
    for(const c of checks.items.filter(c=>c.habitId===h.id))await request(`/habit-checks/${c.id}`,{method:'DELETE'});
    await habits.remove(h.id);await checks.reload();
  });
  const dayScore=(d)=>sorted.filter(h=>checkMap.has(h.id+'|'+d)).length;
  const weekDone=sorted.reduce((s,h)=>s+dates.filter(d=>checkMap.has(h.id+'|'+d)).length,0);
  const weekPct=sorted.length?Math.round(weekDone/(sorted.length*7)*100):0;

  return <section className="panel">
    <div className="sectionhead"><div><h2>Habit tracker</h2><p className="muted">Tick what you finished. Target: 80% of the week. A missed block means restart at the next block, not catch up.</p></div>
      <div className="datenav"><button onClick={()=>setStart(addDays(start,-7))}>‹</button><span>{start} → {addDays(start,6)}</span><button onClick={()=>setStart(addDays(start,7))}>›</button></div></div>
    {habits.error&&<p className="error">{habits.error}</p>}<Msg msg={msg} clear={()=>setMsg(null)}/>
    <p>Week score <b className={weekPct>=80?'positive':''}>{weekPct}%</b></p><Bar value={weekPct} max={100}/>
    <div className="tablewrap"><table className="habits">
      <thead><tr><th>Habit</th>{dates.map((d,i)=><th key={d} className={d===today?'istoday':''}>{DAYS[i].slice(0,3)}</th>)}<th>Days</th><th></th></tr></thead>
      <tbody>{sorted.map(h=>{const n=dates.filter(d=>checkMap.has(h.id+'|'+d)).length;return <tr key={h.id}>
        <td>{h.name}</td>
        {dates.map(d=><td key={d} className={d===today?'istoday':''}><input type="checkbox" checked={checkMap.has(h.id+'|'+d)} onChange={()=>toggle(h,d)}/></td>)}
        <td>{n}/7</td><td><button className="dangerlink" onClick={()=>delHabit(h)}>×</button></td></tr>})}
        <tr className="totalrow"><td>Daily score</td>{dates.map(d=><td key={d}>{dayScore(d)}/{sorted.length}</td>)}<td></td><td></td></tr>
      </tbody>
    </table></div>
    <div className="inline"><input value={name} onChange={e=>setName(e.target.value)} placeholder="New habit" onKeyDown={e=>e.key==='Enter'&&name.trim()&&addHabit()}/><button className="primary" disabled={!name.trim()} onClick={addHabit}>Add habit</button></div>
  </section>;
}

const blankBody=()=>({measureDate:todayISO(),weightKg:'',waistCm:'',maxPushups:'',plankSec:'',maxPullups:'',notes:''});
const num=(v)=>v===''||v==null?null:Number(v);

function Body(){
  const {items,error,create,remove}=useResource('/body');
  const [msg,setMsg]=useState(null);const act=useAction(setMsg);
  const [form,setForm]=useState(blankBody());
  const asc=useMemo(()=>[...items].sort((a,b)=>a.measureDate.localeCompare(b.measureDate)),[items]);
  const first=(k)=>asc.find(x=>x[k]!=null)?.[k];
  const diff=(row,k)=>row[k]==null||first(k)==null?'—':(Number(row[k])-Number(first(k))).toFixed(1);
  const set=(k,v)=>setForm(f=>({...f,[k]:v}));
  const save=()=>act(async()=>{
    await create({measureDate:form.measureDate,weightKg:num(form.weightKg),waistCm:num(form.waistCm),maxPushups:num(form.maxPushups),plankSec:num(form.plankSec),maxPullups:num(form.maxPullups),notes:form.notes});
    setForm(blankBody());
  },'Measurement saved.');

  return <section className="panel">
    <h2>Body tracker</h2><p className="muted">Every Sunday morning, same conditions. Targets by week 12: ~69–70 kg, waist −4 to −6 cm, 60+ push-ups, 2 min plank.</p>
    {error&&<p className="error">{error}</p>}<Msg msg={msg} clear={()=>setMsg(null)}/>
    <div className="cols2"><div><small className="muted">Weight (kg)</small><Spark values={asc.map(r=>Number(r.weightKg)).filter(Boolean)}/></div>
      <div><small className="muted">Waist (cm)</small><Spark values={asc.map(r=>Number(r.waistCm)).filter(Boolean)}/></div></div>
    <div className="formgrid">
      <label>Date<input type="date" value={form.measureDate} onChange={e=>set('measureDate',e.target.value)}/></label>
      <label>Weight (kg)<input type="number" step="any" value={form.weightKg} onChange={e=>set('weightKg',e.target.value)}/></label>
      <label>Waist at navel (cm)<input type="number" step="any" value={form.waistCm} onChange={e=>set('waistCm',e.target.value)}/></label>
      <label>Max push-ups<input type="number" value={form.maxPushups} onChange={e=>set('maxPushups',e.target.value)}/></label>
      <label>Plank (s)<input type="number" value={form.plankSec} onChange={e=>set('plankSec',e.target.value)}/></label>
      <label>Max pull-ups / rows<input type="number" value={form.maxPullups} onChange={e=>set('maxPullups',e.target.value)}/></label>
      <label className="wide">Notes<input value={form.notes} onChange={e=>set('notes',e.target.value)}/></label>
      <div className="actions"><button className="primary" onClick={save}>Save measurement</button></div>
    </div>
    <div className="tablewrap"><table>
      <thead><tr><th>Date</th><th>Weight</th><th>Δ kg</th><th>Waist</th><th>Δ cm</th><th>Push-ups</th><th>Plank s</th><th>Pull-ups</th><th>Notes</th><th></th></tr></thead>
      <tbody>{[...asc].reverse().map(r=><tr key={r.id}><td>{r.measureDate}</td><td>{r.weightKg??'—'}</td><td>{diff(r,'weightKg')}</td><td>{r.waistCm??'—'}</td><td>{diff(r,'waistCm')}</td>
        <td>{r.maxPushups??'—'}</td><td>{r.plankSec??'—'}</td><td>{r.maxPullups??'—'}</td><td className="wrap muted">{r.notes}</td>
        <td><button className="dangerlink" onClick={()=>act(()=>remove(r.id))}>Delete</button></td></tr>)}</tbody>
    </table></div>
  </section>;
}
