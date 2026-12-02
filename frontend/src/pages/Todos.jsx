import {useMemo,useState} from 'react';
import {useResource,useAction} from '../hooks.js';
import Msg from '../Msg.jsx';
import {todayISO} from '../lib.js';

const RANK={HIGH:0,MEDIUM:1,LOW:2};
const blank=()=>({title:'',notes:'',dueDate:'',priority:'MEDIUM',category:''});

export default function Todos(){
  const {items,error,create,update,remove}=useResource('/todos');
  const [msg,setMsg]=useState(null);const act=useAction(setMsg);
  const [form,setForm]=useState(blank());
  const [filter,setFilter]=useState('Open');
  const today=todayISO();

  const shown=useMemo(()=>items
    .filter(t=>filter==='All'||(filter==='Done')===t.done)
    .sort((a,b)=>(a.done-b.done)||((a.dueDate||'9999').localeCompare(b.dueDate||'9999'))||((RANK[a.priority]??1)-(RANK[b.priority]??1))),[items,filter]);
  const openCount=items.filter(t=>!t.done).length;
  const overdue=items.filter(t=>!t.done&&t.dueDate&&t.dueDate<today).length;

  const add=()=>act(async()=>{await create({...form,title:form.title.trim(),dueDate:form.dueDate||null,done:false});setForm(blank())});
  const toggle=(t)=>act(()=>update(t.id,{...t,done:!t.done}));

  return <section className="panel">
    <div className="sectionhead"><div><h2>To-do list</h2><p className="muted">{openCount} open{overdue>0&&<> · <span className="negative">{overdue} overdue</span></>}</p></div>
      <div className="seg">{['Open','Done','All'].map(f=><button key={f} className={filter===f?'active':''} onClick={()=>setFilter(f)}>{f}</button>)}</div></div>
    {error&&<p className="error">{error}</p>}<Msg msg={msg} clear={()=>setMsg(null)}/>
    <div className="formgrid">
      <label className="wide">New task<input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} onKeyDown={e=>e.key==='Enter'&&form.title.trim()&&add()} placeholder="What needs doing?"/></label>
      <label>Due date<input type="date" value={form.dueDate} onChange={e=>setForm({...form,dueDate:e.target.value})}/></label>
      <label>Priority<select value={form.priority} onChange={e=>setForm({...form,priority:e.target.value})}><option>HIGH</option><option>MEDIUM</option><option>LOW</option></select></label>
      <label>Category<input value={form.category} onChange={e=>setForm({...form,category:e.target.value})} placeholder="Health, Money, Study…"/></label>
      <div className="actions"><button className="primary" disabled={!form.title.trim()} onClick={add}>Add task</button></div>
    </div>
    <div className="todolist">{shown.map(t=><div key={t.id} className={'todo'+(t.done?' isdone':'')}>
      <input type="checkbox" checked={t.done} onChange={()=>toggle(t)}/>
      <div><b>{t.title}</b><small>{[t.category,t.notes].filter(Boolean).join(' · ')}</small></div>
      <span className={'pill pr-'+(t.priority||'MEDIUM')}>{t.priority||'MEDIUM'}</span>
      <span className={'due'+(!t.done&&t.dueDate&&t.dueDate<today?' negative':'')}>{t.dueDate||''}</span>
      <button className="dangerlink" onClick={()=>act(()=>remove(t.id))}>Delete</button>
    </div>)}</div>
    {shown.length===0&&<p className="muted">Nothing here.</p>}
  </section>;
}
