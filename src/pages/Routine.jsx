import {useMemo,useState} from 'react';
import {useResource,useAction} from '../hooks.js';
import Msg from '../Msg.jsx';
import {Bar} from '../ui.jsx';
import {DAYS,todayISO,dayName,fmtTime,hours,inBlock,toMin,byOrder} from '../lib.js';

const minutesOf=(s,e)=>{const x=toMin(s),y=toMin(e);return y>x?y-x:y+1440-x};
const blank=(day)=>({dayOfWeek:day,startTime:'06:00',endTime:'06:30',activity:'',category:'Other',details:''});

export default function Routine(){
  const {items,error,create,update,remove}=useResource('/routine');
  const [msg,setMsg]=useState(null);const act=useAction(setMsg);
  const today=dayName(todayISO());
  const [day,setDay]=useState(today);
  const [form,setForm]=useState(null);

  const blocks=useMemo(()=>items.filter(b=>b.dayOfWeek===day).sort(byOrder),[items,day]);
  const categories=useMemo(()=>[...new Set(items.map(b=>b.category).filter(Boolean))].sort(),[items]);
  const budget=useMemo(()=>{
    const m={};items.forEach(b=>{const c=b.category||'Other';m[c]=(m[c]||0)+(b.minutes||0)});
    return Object.entries(m).sort((a,b)=>b[1]-a[1]);
  },[items]);
  const totalMin=budget.reduce((s,[,v])=>s+v,0);

  const set=(k,v)=>setForm(f=>({...f,[k]:v}));
  const save=()=>act(async()=>{
    const body={...form,minutes:minutesOf(form.startTime,form.endTime),sortOrder:form.sortOrder??((blocks.length?Math.max(...blocks.map(b=>b.sortOrder||0)):0)+1)};
    if(form.id)await update(form.id,body);else await create(body);
    setForm(null);
  },'Block saved.');
  const del=(b)=>confirm(`Delete "${b.activity}"?`)&&act(()=>remove(b.id),'Block deleted.');

  return <>
    <section className="panel">
      <div className="sectionhead"><div><h2>Weekly routine</h2><p className="muted">Your plan from the workbook. Edit any block; hours per category below update automatically.</p></div>
        <button className="primary" onClick={()=>setForm(blank(day))}>＋ Add block</button></div>
      {error&&<p className="error">{error}</p>}<Msg msg={msg} clear={()=>setMsg(null)}/>
      <nav>{DAYS.map(d=><button key={d} className={day===d?'active':''} onClick={()=>setDay(d)}>{d.slice(0,3)}{d===today?' •':''}</button>)}</nav>

      {form&&<div className="formgrid editor">
        <label>Day<select value={form.dayOfWeek} onChange={e=>set('dayOfWeek',e.target.value)}>{DAYS.map(d=><option key={d}>{d}</option>)}</select></label>
        <label>Start<input type="time" value={form.startTime} onChange={e=>set('startTime',e.target.value)}/></label>
        <label>End<input type="time" value={form.endTime} onChange={e=>set('endTime',e.target.value)}/></label>
        <label className="wide">Activity<input value={form.activity||''} onChange={e=>set('activity',e.target.value)}/></label>
        <label>Category<input list="routine-cats" value={form.category||''} onChange={e=>set('category',e.target.value)}/><datalist id="routine-cats">{categories.map(c=><option key={c} value={c}/>)}</datalist></label>
        <label className="wide">Details<input value={form.details||''} onChange={e=>set('details',e.target.value)}/></label>
        <div className="actions"><button className="primary" disabled={!form.activity?.trim()} onClick={save}>Save</button><button onClick={()=>setForm(null)}>Cancel</button></div>
      </div>}

      <div className="tablewrap"><table>
        <thead><tr><th>Time</th><th>Activity</th><th>Category</th><th>Min</th><th>Details</th><th></th></tr></thead>
        <tbody>{blocks.map(b=><tr key={b.id} className={day===today&&inBlock(b)?'nowrow':''}>
          <td>{fmtTime(b.startTime)} – {fmtTime(b.endTime)}</td><td><b>{b.activity}</b></td><td><span className="pill">{b.category}</span></td>
          <td>{b.minutes}</td><td className="wrap muted">{b.details}</td>
          <td><button onClick={()=>setForm({...b})}>Edit</button> <button className="dangerlink" onClick={()=>del(b)}>Delete</button></td>
        </tr>)}</tbody>
      </table>{blocks.length===0&&<p className="muted">No blocks for {day}.</p>}</div>
    </section>

    <section className="panel">
      <h2>Hours per week by category</h2>
      <p className="muted">Whole week = {hours(totalMin)} h (a full week is 168 h).</p>
      <div className="budgetlist">{budget.map(([c,m])=><div key={c} className="brow"><span>{c}</span><Bar value={m} max={budget[0][1]}/><b>{hours(m)} h</b></div>)}</div>
    </section>
  </>;
}
