import {useState} from 'react';
import {useResource,useAction} from '../hooks.js';
import Msg from '../Msg.jsx';
import {Bar} from '../ui.jsx';
import {todayISO,addDays,dayName,mealDayType,byOrder} from '../lib.js';

const LABEL={TRAINING:'Training day',REST:'Rest day',MONDAY:'Monday (train day)'};
const sum=(a,k)=>a.reduce((s,x)=>s+(Number(x[k])||0),0);
const blank=()=>({meal:'',food:'',kcal:'',protein:'',notes:''});

export default function Diet(){
  const plan=useResource('/meal-plan');const logs=useResource('/meal-log');
  const [date,setDate]=useState(todayISO());
  const [form,setForm]=useState(blank());
  const [msg,setMsg]=useState(null);const act=useAction(setMsg);

  const type=mealDayType(date);
  const planned=plan.items.filter(p=>p.dayType===type).sort(byOrder);
  const logged=logs.items.filter(l=>l.logDate===date);
  const plannedKcal=sum(planned,'kcal'),plannedProtein=sum(planned,'protein');
  const eatenKcal=sum(logged,'kcal'),eatenProtein=sum(logged,'protein');
  const isLogged=(p)=>logged.some(l=>l.meal===p.meal);
  const logMeal=(p)=>logs.create({logDate:date,meal:p.meal,food:p.food,kcal:p.kcal,protein:p.protein});
  const logRemaining=()=>act(async()=>{for(const p of planned.filter(x=>!isLogged(x)))await logMeal(p)},'Logged the rest of the plan.');
  const addCustom=()=>act(async()=>{
    await logs.create({logDate:date,meal:form.meal.trim(),food:form.food,kcal:Number(form.kcal)||0,protein:Number(form.protein)||0,notes:form.notes});
    setForm(blank());
  },'Meal logged.');

  return <>
    <section className="panel">
      <div className="sectionhead"><div><h2>Diet</h2><p className="muted">{dayName(date)} · {LABEL[type]} plan. Calories are estimates (±20%).</p></div>
        <div className="datenav"><button onClick={()=>setDate(addDays(date,-1))}>‹</button><input type="date" value={date} onChange={e=>e.target.value&&setDate(e.target.value)}/><button onClick={()=>setDate(addDays(date,1))}>›</button></div></div>
      {plan.error&&<p className="error">{plan.error}</p>}<Msg msg={msg} clear={()=>setMsg(null)}/>
      <section className="stats two">
        <article><small>Calories eaten / planned</small><strong>{eatenKcal} / {plannedKcal} kcal</strong><Bar value={eatenKcal} max={plannedKcal} over/></article>
        <article><small>Protein eaten / planned</small><strong>{eatenProtein} / {plannedProtein} g</strong><Bar value={eatenProtein} max={plannedProtein}/></article>
      </section>
    </section>

    <section className="panel">
      <div className="sectionhead"><h2>Planned meals</h2><button onClick={logRemaining} disabled={planned.every(isLogged)}>Log everything remaining</button></div>
      <div className="tablewrap"><table>
        <thead><tr><th>Time</th><th>Meal</th><th>Food</th><th>kcal</th><th>Protein</th><th></th></tr></thead>
        <tbody>{planned.map(p=><tr key={p.id} className={isLogged(p)?'doneRow':''}>
          <td>{p.mealTime}</td><td><b>{p.meal}</b></td><td className="wrap">{p.food}<small>{p.notes}</small></td><td>{p.kcal}</td><td>{p.protein} g</td>
          <td>{isLogged(p)?<span className="pill">Logged ✓</span>:<button onClick={()=>act(()=>logMeal(p))}>Log</button>}</td>
        </tr>)}</tbody>
      </table>{planned.length===0&&<p className="muted">No meal plan loaded.</p>}</div>
    </section>

    <section className="panel">
      <h2>Eaten on {date}</h2>
      <div className="tablewrap"><table>
        <thead><tr><th>Meal</th><th>Food</th><th>kcal</th><th>Protein</th><th></th></tr></thead>
        <tbody>{logged.map(l=><tr key={l.id}><td><b>{l.meal}</b></td><td className="wrap">{l.food}</td><td>{l.kcal}</td><td>{l.protein} g</td>
          <td><button className="dangerlink" onClick={()=>act(()=>logs.remove(l.id))}>Delete</button></td></tr>)}</tbody>
      </table>{logged.length===0&&<p className="muted">Nothing logged for this day yet.</p>}</div>
      <h2 style={{marginTop:18}}>Log something else</h2>
      <div className="formgrid">
        <label>Meal / snack<input value={form.meal} onChange={e=>setForm({...form,meal:e.target.value})} placeholder="Extra snack"/></label>
        <label className="wide">Food<input value={form.food} onChange={e=>setForm({...form,food:e.target.value})}/></label>
        <label>kcal<input type="number" min="0" value={form.kcal} onChange={e=>setForm({...form,kcal:e.target.value})}/></label>
        <label>Protein (g)<input type="number" min="0" value={form.protein} onChange={e=>setForm({...form,protein:e.target.value})}/></label>
        <div className="actions"><button className="primary" disabled={!form.meal.trim()} onClick={addCustom}>Add</button></div>
      </div>
    </section>
  </>;
}
