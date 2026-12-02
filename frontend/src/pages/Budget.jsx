import {useMemo,useState} from 'react';
import {useResource,useAction,useQuery} from '../hooks.js';
import Msg from '../Msg.jsx';
import {Bar} from '../ui.jsx';
import {inr,todayISO,monthOf,addMonths} from '../lib.js';

export default function Budget(){
  const [month,setMonth]=useState(monthOf(todayISO()));
  const summary=useQuery(`/money/summary?month=${month}`);
  const budgets=useResource('/money/budgets');
  const [msg,setMsg]=useState(null);const act=useAction(setMsg);
  const [form,setForm]=useState({category:'',limitAmount:''});
  const s=summary.data;
  const rows=s?.budgets||[];
  const refresh=()=>Promise.all([summary.reload(),budgets.reload()]);

  const totals=useMemo(()=>{
    const limit=rows.reduce((a,r)=>a+Number(r.limit),0),spent=rows.reduce((a,r)=>a+Number(r.spent),0);
    return {limit,spent,left:limit-spent};
  },[rows]);
  const allCategories=useMemo(()=>[...new Set([...budgets.items.map(b=>b.category),...(s?.unbudgeted||[]).map(u=>u.category)])].sort(),[budgets.items,s]);
  const prev=addMonths(month,-1);
  const prevBudgets=budgets.items.filter(b=>b.budgetMonth===prev);

  const add=()=>act(async()=>{
    const existing=budgets.items.find(b=>b.budgetMonth===month&&b.category.toLowerCase()===form.category.trim().toLowerCase());
    const body={budgetMonth:month,category:form.category.trim(),limitAmount:Number(form.limitAmount)};
    if(existing)await budgets.update(existing.id,body);else await budgets.create(body);
    setForm({category:'',limitAmount:''});await summary.reload();
  },'Budget saved.');
  const edit=(r)=>{const v=prompt(`New monthly limit for ${r.category} (₹)`,String(r.limit));if(v===null)return;const n=Number(v);if(!Number.isFinite(n)||n<0){setMsg({err:'Enter a valid amount.'});return}
    act(async()=>{await budgets.update(r.id,{budgetMonth:month,category:r.category,limitAmount:n});await summary.reload()},'Limit updated.')};
  const del=(r)=>act(async()=>{await budgets.remove(r.id);await summary.reload()});
  const copyPrev=()=>act(async()=>{
    for(const b of prevBudgets)if(!rows.some(r=>r.category.toLowerCase()===b.category.toLowerCase()))await budgets.create({budgetMonth:month,category:b.category,limitAmount:b.limitAmount});
    await refresh();
  },`Copied budgets from ${prev}.`);

  return <>
    <section className="panel">
      <div className="sectionhead"><div><h2>Budget</h2><p className="muted">Monthly limits per category versus what you actually spent. Transfers between accounts are not counted as spending.</p></div>
        <label className="inlinelabel">Month<input type="month" value={month} onChange={e=>e.target.value&&setMonth(e.target.value)}/></label></div>
      {(summary.error||budgets.error)&&<p className="error">{summary.error||budgets.error}</p>}<Msg msg={msg} clear={()=>setMsg(null)}/>
      <section className="stats">
        <article><small>Total budget</small><strong>{inr(totals.limit)}</strong></article>
        <article><small>Spent (budgeted categories)</small><strong>{inr(totals.spent)}</strong><Bar value={totals.spent} max={totals.limit} over/></article>
        <article><small>Left to spend</small><strong className={totals.left>=0?'positive':'negative'}>{inr(totals.left)}</strong></article>
        <article><small>Unbudgeted spending</small><strong>{inr((s?.unbudgeted||[]).reduce((a,u)=>a+Number(u.spent),0))}</strong></article>
      </section>
    </section>

    <section className="panel">
      <div className="sectionhead"><h2>Categories</h2>{rows.length===0&&prevBudgets.length>0&&<button onClick={copyPrev}>Copy {prev} budgets</button>}</div>
      <div className="budgetlist">{rows.map(r=>{const pct=Number(r.limit)>0?Math.round(Number(r.spent)/Number(r.limit)*100):0;return <div key={r.id} className="brow wide3">
        <span><b>{r.category}</b><small>{inr(r.spent)} of {inr(r.limit)}</small></span>
        <Bar value={Number(r.spent)} max={Number(r.limit)} over/>
        <b className={r.remaining<0?'negative':''}>{r.remaining<0?`${inr(-r.remaining)} over`:`${inr(r.remaining)} left`} · {pct}%</b>
        <span><button onClick={()=>edit(r)}>Edit</button> <button className="dangerlink" onClick={()=>del(r)}>×</button></span></div>})}</div>
      {rows.length===0&&<p className="muted">No budgets for {month} yet.</p>}
      <div className="formgrid compact">
        <label>Category<input list="budget-cats" value={form.category} onChange={e=>setForm({...form,category:e.target.value})} placeholder="Groceries"/><datalist id="budget-cats">{allCategories.map(c=><option key={c} value={c}/>)}</datalist></label>
        <label>Monthly limit (₹)<input type="number" min="0" step="any" value={form.limitAmount} onChange={e=>setForm({...form,limitAmount:e.target.value})}/></label>
        <div className="actions"><button className="primary" disabled={!form.category.trim()||form.limitAmount===''} onClick={add}>Set budget</button></div>
      </div>
    </section>

    {(s?.unbudgeted||[]).length>0&&<section className="panel">
      <h2>Spending without a budget</h2>
      <div className="budgetlist">{s.unbudgeted.map(u=><div key={u.category} className="brow"><span>{u.category}</span><span/><b>{inr(u.spent)}</b>
        <button onClick={()=>setForm({category:u.category,limitAmount:String(Math.ceil(Number(u.spent)))})}>Set a budget</button></div>)}</div>
    </section>}
  </>;
}
