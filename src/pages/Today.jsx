import {useState} from 'react';
import {useResource,useAction,useQuery} from '../hooks.js';
import Msg from '../Msg.jsx';
import {Bar} from '../ui.jsx';
import {todayISO,dayName,fmtTime,inBlock,toMin,nowMinutes,mealDayType,byOrder,inr} from '../lib.js';

const sum=(a,k)=>a.reduce((s,x)=>s+(Number(x[k])||0),0);

export default function Today({go}){
  const today=todayISO(),day=dayName(today);
  const routine=useResource('/routine');const todos=useResource('/todos');
  const habits=useResource('/habits');const checks=useResource('/habit-checks');
  const mealPlan=useResource('/meal-plan');const mealLog=useResource('/meal-log');
  const wPlan=useResource('/workout-plan');const wLog=useResource('/workout-log');
  const money=useQuery('/money/summary');
  const [msg,setMsg]=useState(null);const act=useAction(setMsg);

  const blocks=routine.items.filter(b=>b.dayOfWeek===day).sort(byOrder);
  const current=blocks.find(b=>inBlock(b));
  const next=blocks.find(b=>toMin(b.startTime)>nowMinutes()&&b!==current);

  const open=todos.items.filter(t=>!t.done&&(!t.dueDate||t.dueDate<=today)).sort((a,b)=>(a.dueDate||'9999').localeCompare(b.dueDate||'9999')).slice(0,6);
  const dueLater=todos.items.filter(t=>!t.done).length-open.length;

  const sortedHabits=[...habits.items].sort(byOrder);
  const checkFor=(h)=>checks.items.find(c=>c.habitId===h.id&&c.logDate===today);
  const habitsDone=sortedHabits.filter(checkFor).length;

  const planned=mealPlan.items.filter(p=>p.dayType===mealDayType(today));
  const eaten=mealLog.items.filter(l=>l.logDate===today);

  const session=wPlan.items.find(s=>s.dayOfWeek===day);
  const sessionDone=session&&wLog.items.some(l=>l.logDate===today&&l.sessionName===session.sessionName);

  const m=money.data;
  const budgetLimit=(m?.budgets||[]).reduce((a,r)=>a+Number(r.limit),0),budgetSpent=(m?.budgets||[]).reduce((a,r)=>a+Number(r.spent),0);
  const anyError=routine.error||todos.error;

  return <>
    <section className="panel"><div className="sectionhead"><div><h2>{day}, {today}</h2><p className="muted">Everything for today in one place.</p></div></div>
      {anyError&&<p className="error">{anyError}</p>}<Msg msg={msg} clear={()=>setMsg(null)}/></section>

    <div className="cols2">
      <section className="panel"><div className="sectionhead"><h2>Routine</h2><button onClick={()=>go('Routine')}>Open</button></div>
        {current?<p><small className="muted">Now</small><br/><b>{current.activity}</b><br/><span className="muted">{fmtTime(current.startTime)} – {fmtTime(current.endTime)}</span></p>:<p className="muted">No block scheduled right now.</p>}
        {next&&<p><small className="muted">Next</small><br/><b>{next.activity}</b><br/><span className="muted">{fmtTime(next.startTime)}</span></p>}</section>

      <section className="panel"><div className="sectionhead"><h2>To-do</h2><button onClick={()=>go('To-do')}>Open</button></div>
        {open.map(t=><label key={t.id} className="check"><input type="checkbox" checked={false} onChange={()=>act(()=>todos.update(t.id,{...t,done:true}))}/><span>{t.title}{t.dueDate&&t.dueDate<today&&<em className="negative"> overdue</em>}</span></label>)}
        {open.length===0&&<p className="muted">Nothing due. 🎉</p>}{dueLater>0&&<p className="muted">+{dueLater} later</p>}</section>

      <section className="panel"><div className="sectionhead"><h2>Habits</h2><button onClick={()=>go('Trackers')}>Open</button></div>
        <p><b>{habitsDone}/{sortedHabits.length}</b> done today</p><Bar value={habitsDone} max={sortedHabits.length}/>
        {sortedHabits.map(h=>{const c=checkFor(h);return <label key={h.id} className="check"><input type="checkbox" checked={!!c} onChange={()=>act(()=>c?checks.remove(c.id):checks.create({habitId:h.id,logDate:today}))}/><span>{h.name}</span></label>})}</section>

      <section className="panel"><div className="sectionhead"><h2>Diet & workout</h2><button onClick={()=>go('Diet')}>Diet</button></div>
        <p><small className="muted">Calories</small><br/><b>{sum(eaten,'kcal')} / {sum(planned,'kcal')} kcal</b> · protein {sum(eaten,'protein')} / {sum(planned,'protein')} g</p>
        <Bar value={sum(eaten,'kcal')} max={sum(planned,'kcal')} over/>
        <p><small className="muted">Workout</small><br/>{session?<><b>{session.sessionName}</b> at {fmtTime(session.startTime)} · {sessionDone?<span className="positive">done ✓</span>:<button onClick={()=>go('Exercise')}>Open plan</button>}</>:<span className="muted">No session planned.</span>}</p></section>

      <section className="panel"><div className="sectionhead"><h2>Money</h2><button onClick={()=>go('Money')}>Open</button></div>
        {m?<><p><small className="muted">Net worth</small><br/><b>{inr(m.netWorth)}</b></p>
          <p><small className="muted">This month</small><br/>In {inr(m.income)} · Out {inr(m.expense)}</p>
          {budgetLimit>0?<><p className="muted">Budget used: {inr(budgetSpent)} of {inr(budgetLimit)}</p><Bar value={budgetSpent} max={budgetLimit} over/></>:<p className="muted">No budget set for this month. <button onClick={()=>go('Budget')}>Set one</button></p>}</>
        :<p className="muted">{money.error||'Loading…'}</p>}</section>
    </div>
  </>;
}
