import {useMemo,useState} from 'react';
import {useResource,useAction,useQuery} from '../hooks.js';
import Msg from '../Msg.jsx';
import {inr,todayISO,monthOf} from '../lib.js';

const TYPES=['BANK','SAVINGS','CASH','WALLET','CARD','OTHER'];
const blankTx=()=>({kind:'EXPENSE',txDate:todayISO(),amount:'',accountId:'',toAccountId:'',category:'',description:''});

export default function Money(){
  const [month,setMonth]=useState(monthOf(todayISO()));
  const summary=useQuery(`/money/summary?month=${month}`);
  const accounts=useResource('/money/accounts');const txs=useResource('/money/transactions');
  const [msg,setMsg]=useState(null);const act=useAction(setMsg);
  const [acc,setAcc]=useState({name:'',accountType:'BANK',openingBalance:''});
  const [form,setForm]=useState(blankTx());
  const [filter,setFilter]=useState('');
  const refresh=async()=>{await Promise.all([summary.reload(),accounts.reload(),txs.reload()])};

  const names=useMemo(()=>Object.fromEntries(accounts.items.map(a=>[a.id,a.name])),[accounts.items]);
  const categories=useMemo(()=>[...new Set(txs.items.filter(t=>t.kind!=='TRANSFER').map(t=>t.category).filter(Boolean))].sort(),[txs.items]);
  const shown=useMemo(()=>txs.items
    .filter(t=>t.txDate.startsWith(month)&&(!filter||t.accountId===filter||t.toAccountId===filter))
    .sort((a,b)=>b.txDate.localeCompare(a.txDate)),[txs.items,month,filter]);
  const s=summary.data;

  const signed=(t)=>{
    if(t.kind==='INCOME')return Number(t.amount);
    if(t.kind==='EXPENSE')return -Number(t.amount);
    if(!filter)return null; // transfers are neutral in the all-accounts view
    return t.toAccountId===filter?Number(t.amount):-Number(t.amount);
  };
  const set=(k,v)=>setForm(f=>({...f,[k]:v}));
  const addAccount=()=>act(async()=>{await accounts.create({name:acc.name.trim(),accountType:acc.accountType,openingBalance:Number(acc.openingBalance)||0});setAcc({name:'',accountType:'BANK',openingBalance:''});await refresh()},'Account added.');
  const delAccount=(a)=>confirm(`Delete account "${a.name}"?`)&&act(async()=>{await accounts.remove(a.id);await refresh()},'Account deleted.');
  const addTx=()=>act(async()=>{
    await txs.create({kind:form.kind,txDate:form.txDate,amount:Number(form.amount),accountId:form.accountId,toAccountId:form.kind==='TRANSFER'?form.toAccountId:null,category:form.kind==='TRANSFER'?null:form.category,description:form.description});
    setForm({...blankTx(),kind:form.kind,accountId:form.accountId,txDate:form.txDate});await refresh();
  },form.kind==='TRANSFER'?'Transfer recorded.':'Transaction recorded.');
  const delTx=(t)=>confirm('Delete this transaction? Balances will change.')&&act(async()=>{await txs.remove(t.id);await refresh()});

  const canSave=form.amount>0&&form.accountId&&(form.kind!=='TRANSFER'||(form.toAccountId&&form.toAccountId!==form.accountId));

  return <>
    <section className="panel">
      <div className="sectionhead"><div><h2>Money</h2><p className="muted">Cash flow and balances across your accounts. Investments are tracked separately.</p></div>
        <label className="inlinelabel">Month<input type="month" value={month} onChange={e=>e.target.value&&setMonth(e.target.value)}/></label></div>
      {(summary.error||accounts.error)&&<p className="error">{summary.error||accounts.error}</p>}<Msg msg={msg} clear={()=>setMsg(null)}/>
      {s&&<section className="stats">
        <article><small>Net worth (all accounts)</small><strong className={s.netWorth>=0?'':'negative'}>{inr(s.netWorth)}</strong></article>
        <article><small>Income in {month}</small><strong className="positive">{inr(s.income)}</strong></article>
        <article><small>Spent in {month}</small><strong className="negative">{inr(s.expense)}</strong></article>
        <article><small>Saved in {month}</small><strong className={s.net>=0?'positive':'negative'}>{inr(s.net)}</strong></article>
      </section>}
    </section>

    <section className="panel">
      <h2>Accounts</h2>
      <div className="cardgrid">{(s?.accounts||[]).map(a=><div key={a.id} className="acard">
        <small>{a.accountType}</small><b>{a.name}</b><strong className={a.balance<0?'negative':''}>{inr(a.balance)}</strong>
        <button className="dangerlink" onClick={()=>delAccount(a)}>Delete</button></div>)}</div>
      {accounts.items.length===0&&<p className="muted">No accounts yet. Add your bank, cash wallet, UPI wallet, credit card…</p>}
      <div className="formgrid compact">
        <label>Account name<input value={acc.name} onChange={e=>setAcc({...acc,name:e.target.value})} placeholder="SBI Savings"/></label>
        <label>Type<select value={acc.accountType} onChange={e=>setAcc({...acc,accountType:e.target.value})}>{TYPES.map(t=><option key={t}>{t}</option>)}</select></label>
        <label>Opening balance (₹; negative for card dues)<input type="number" step="any" value={acc.openingBalance} onChange={e=>setAcc({...acc,openingBalance:e.target.value})}/></label>
        <div className="actions"><button className="primary" disabled={!acc.name.trim()} onClick={addAccount}>Add account</button></div>
      </div>
    </section>

    <section className="panel">
      <h2>Record money movement</h2>
      <div className="seg">{[['EXPENSE','Expense'],['INCOME','Income'],['TRANSFER','Transfer']].map(([k,l])=><button key={k} className={form.kind===k?'active':''} onClick={()=>set('kind',k)}>{l}</button>)}</div>
      <div className="formgrid">
        <label>Date<input type="date" value={form.txDate} onChange={e=>set('txDate',e.target.value)}/></label>
        <label>Amount (₹)<input type="number" min="0" step="any" value={form.amount} onChange={e=>set('amount',e.target.value)}/></label>
        <label>{form.kind==='TRANSFER'?'From account':'Account'}<select value={form.accountId} onChange={e=>set('accountId',e.target.value)}><option value="">Select…</option>{accounts.items.map(a=><option key={a.id} value={a.id}>{a.name}</option>)}</select></label>
        {form.kind==='TRANSFER'
          ?<label>To account<select value={form.toAccountId} onChange={e=>set('toAccountId',e.target.value)}><option value="">Select…</option>{accounts.items.filter(a=>a.id!==form.accountId).map(a=><option key={a.id} value={a.id}>{a.name}</option>)}</select></label>
          :<label>Category<input list="money-cats" value={form.category} onChange={e=>set('category',e.target.value)} placeholder={form.kind==='INCOME'?'Salary':'Groceries'}/><datalist id="money-cats">{categories.map(c=><option key={c} value={c}/>)}</datalist></label>}
        <label className="wide">Description<input value={form.description} onChange={e=>set('description',e.target.value)}/></label>
        <div className="actions"><button className="primary" disabled={!canSave} onClick={addTx}>Save</button></div>
      </div>
    </section>

    <section className="panel">
      <div className="sectionhead"><h2>Transactions · {month}</h2>
        <select value={filter} onChange={e=>setFilter(e.target.value)} className="smallsel"><option value="">All accounts</option>{accounts.items.map(a=><option key={a.id} value={a.id}>{a.name}</option>)}</select></div>
      <div className="tablewrap"><table>
        <thead><tr><th>Date</th><th>Type</th><th>Account</th><th>Category</th><th>Description</th><th>Amount</th><th></th></tr></thead>
        <tbody>{shown.map(t=>{const v=signed(t);return <tr key={t.id}>
          <td>{t.txDate}</td><td><span className="pill">{t.kind}</span></td>
          <td>{t.kind==='TRANSFER'?`${names[t.accountId]||'?'} → ${names[t.toAccountId]||'?'}`:names[t.accountId]||'?'}</td>
          <td>{t.kind==='TRANSFER'?'—':t.category}</td><td className="wrap muted">{t.description}</td>
          <td className={v==null?'':v>=0?'positive':'negative'}>{v==null?inr(t.amount):inr(v)}</td>
          <td><button className="dangerlink" onClick={()=>delTx(t)}>Delete</button></td></tr>})}</tbody>
      </table>{shown.length===0&&<p className="muted">No transactions in this month.</p>}</div>
    </section>
  </>;
}
