import {useEffect,useState} from 'react';
import SymbolLookup from '../SymbolLookup.jsx';
import {money,request,jsonOptions} from '../api.js';

const ASSET_CLASSES=['EQUITY','ETF','MUTUAL_FUND','BOND','FIXED_DEPOSIT','CASH','FUTURES_OPTIONS','COMMODITY','REIT_INVIT','CRYPTO','OTHER'];
const TX_TYPES=['BUY','SELL','DIVIDEND','DEPOSIT','WITHDRAWAL','FEE'];
const TABS=['Overview','Transactions','Holdings','Accounts','Integrations'];
const EMPTY_SUMMARY={investedValue:0,marketValue:0,unrealizedPnl:0,realizedPnl:0,totalPnl:0,holdings:[]};

const blank=()=>({symbol:'',name:'',assetClass:'EQUITY',exchange:'NSE',price:'',account:'',date:new Date().toISOString().slice(0,10),type:'BUY',qty:'',unitPrice:'',fees:'0',taxes:'0',strategy:'',notes:''});

export default function Investments(){
  const [instruments,setInstruments]=useState([]);
  const [accounts,setAccounts]=useState([]);
  const [txs,setTxs]=useState([]);
  const [summary,setSummary]=useState(EMPTY_SUMMARY);
  const [tab,setTab]=useState('Overview');
  const [error,setError]=useState('');
  const [notice,setNotice]=useState('');
  const [form,setForm]=useState(blank());
  const [accountForm,setAccountForm]=useState({name:'',broker:'Groww',accountReference:''});

  async function load(){
    try{
      const [i,a,t,s]=await Promise.all(['instruments','accounts','transactions','portfolio/summary'].map(x=>request('/'+x)));
      setInstruments(i);setAccounts(a);setTxs(t);setSummary(s);setError('');
    }catch{
      setError('Cannot reach API. Start SQL Server and the Spring Boot service on port 8080.');
    }
  }
  useEffect(()=>{load()},[]);

  async function save(){
    try{
      let instrument=instruments.find(x=>x.symbol?.toUpperCase()===form.symbol.trim().toUpperCase());
      if(!instrument){
        instrument=await request('/instruments',jsonOptions('POST',{
          symbol:form.symbol.trim().toUpperCase(),name:form.name,assetClass:form.assetClass,
          exchange:form.exchange,currency:'INR',latestPrice:form.price?Number(form.price):null}));
      }
      await request('/transactions',jsonOptions('POST',{
        transactionType:form.type,tradeDate:form.date,quantity:Number(form.qty),unitPrice:Number(form.unitPrice),
        fees:Number(form.fees||0),taxes:Number(form.taxes||0),currency:'INR',accountId:form.account||null,
        instrumentId:instrument.id,strategy:form.strategy,notes:form.notes}));
      setForm(blank());setNotice('Transaction saved.');await load();
    }catch{
      setError('Could not save. Check that the instrument name, quantity, price and date are valid.');
    }
  }

  async function createAccount(){
    try{
      await request('/accounts',jsonOptions('POST',{...accountForm,currency:'INR'}));
      setAccountForm({name:'',broker:'Groww',accountReference:''});setNotice('Account added.');await load();
    }catch{setError('Could not create account.')}
  }

  async function deleteTx(id){
    if(!confirm('Delete this transaction? This changes calculated holdings and P&L.'))return;
    try{await request(`/transactions/${id}`,{method:'DELETE'});setNotice('Transaction deleted.');await load()}
    catch{setError('Could not delete transaction.')}
  }

  async function updatePrice(i){
    const p=prompt(`Enter latest price for ${i.symbol||i.name} (INR)`,String(i.latestPrice||''));
    if(p===null)return;
    const n=Number(p);
    if(!Number.isFinite(n)||n<0){setError('Enter a valid non-negative price.');return}
    try{await request(`/instruments/${i.id}/price`,jsonOptions('PATCH',{price:n}));await load()}
    catch{setError('Could not update price.')}
  }

  return <>
    <div className="sectionhead"><div><h2>Investments</h2><p className="muted">Manual-first portfolio ledger · average-cost method · indicative, not tax-grade.</p></div><button onClick={load}>↻ Refresh</button></div>

    <nav>{TABS.map(x=><button key={x} className={tab===x?'active':''} onClick={()=>setTab(x)}>{x}</button>)}</nav>

    {error&&<p className="error">{error}</p>}
    {notice&&<p className="notice" onClick={()=>setNotice('')}>{notice} ×</p>}

    {tab==='Overview'&&<>
      <section className="stats">
        <article><small>Open invested value</small><strong>{money(summary.investedValue)}</strong></article>
        <article><small>Current market value</small><strong>{money(summary.marketValue)}</strong></article>
        <article><small>Unrealized P&amp;L</small><strong className={summary.unrealizedPnl>=0?'positive':'negative'}>{money(summary.unrealizedPnl)}</strong></article>
        <article><small>Realized P&amp;L</small><strong className={summary.realizedPnl>=0?'positive':'negative'}>{money(summary.realizedPnl)}</strong></article>
      </section>
      <section className="panel">
        <div className="sectionhead"><div><h2>Record an investment</h2><p className="muted">Start typing a company symbol, fund name or scheme code to autofill details. Historical trade prices remain unchanged when you update market prices.</p></div></div>
        <Entry form={form} setForm={setForm} accounts={accounts} save={save}/>
      </section>
      <section className="panel"><h2>Portfolio snapshot</h2><HoldingsTable holdings={summary.holdings.slice(0,6)} instruments={instruments} updatePrice={updatePrice}/></section>
    </>}

    {tab==='Transactions'&&<section className="panel">
      <div className="sectionhead"><div><h2>Transaction ledger</h2><p className="muted">Your investment history is the source of truth for portfolio calculations.</p></div><button onClick={()=>setTab('Overview')}>＋ Add transaction</button></div>
      <div className="tablewrap"><table>
        <thead><tr><th>Date</th><th>Instrument</th><th>Type</th><th>Account</th><th>Qty</th><th>Price</th><th>Trade value</th><th>Strategy</th><th></th></tr></thead>
        <tbody>{txs.map(t=><tr key={t.id}>
          <td>{t.tradeDate}</td><td><b>{t.instrument?.symbol||t.instrument?.name||'—'}</b></td><td>{t.transactionType}</td>
          <td>{t.account?.name||'—'}</td><td>{t.quantity}</td><td>{money(t.unitPrice)}</td><td>{money(t.quantity*t.unitPrice)}</td>
          <td>{t.strategy||'—'}</td><td><button className="dangerlink" onClick={()=>deleteTx(t.id)}>Delete</button></td>
        </tr>)}</tbody>
      </table>{txs.length===0&&<p className="muted">No transactions yet. Add your first investment from Overview.</p>}</div>
    </section>}

    {tab==='Holdings'&&<section className="panel">
      <h2>Holdings and valuation</h2>
      <p className="muted">Average-cost method is used for this initial portfolio view. It is not a tax statement.</p>
      <HoldingsTable holdings={summary.holdings} instruments={instruments} updatePrice={updatePrice}/>
    </section>}

    {tab==='Accounts'&&<section className="panel">
      <h2>Investment accounts</h2>
      <p className="muted">Create one account for each broker, demat account or direct mutual-fund account.</p>
      <div className="formgrid compact">
        <label>Account name<input value={accountForm.name} onChange={e=>setAccountForm({...accountForm,name:e.target.value})} placeholder="My Groww account"/></label>
        <label>Broker / platform<select value={accountForm.broker} onChange={e=>setAccountForm({...accountForm,broker:e.target.value})}>{['Groww','Zerodha','Angel One','MF Central','Direct','Other'].map(x=><option key={x}>{x}</option>)}</select></label>
        <label>Account reference (optional)<input value={accountForm.accountReference} onChange={e=>setAccountForm({...accountForm,accountReference:e.target.value})}/></label>
        <div className="actions"><button className="primary" disabled={!accountForm.name.trim()} onClick={createAccount}>Add account</button></div>
      </div>
      <div className="accountlist">
        {accounts.map(a=><div className="holding" key={a.id}><div><b>{a.name}</b><small>{a.broker} · {a.accountReference||'No reference added'}</small></div><span className="pill">Manual entry</span></div>)}
        {accounts.length===0&&<p className="muted">No accounts created yet.</p>}
      </div>
    </section>}

    {tab==='Integrations'&&<section className="panel">
      <h2>Integrations</h2>
      <div className="integration"><div><b>Company &amp; mutual fund lookup</b><p className="muted">Symbol autofill uses the backend lookup service (NSE listing, AMFI NAV file, Screener sectors). Prices are indicative.</p></div><span className="pill">Active</span></div>
      <div className="integration"><div><b>Google Calendar + Google Sheets</b><p className="muted">OAuth scopes and integration service foundations are present. Configure credentials, token encryption and sync workers to enable two-way Calendar and selected-range Sheets sync.</p></div><span className="pill">Foundation</span></div>
      <div className="integration"><div><b>Zerodha · Groww · Angel One</b><p className="muted">Provider adapter boundary is ready for read-only holdings and trade imports. Imported records will be deduplicated using provider transaction IDs.</p></div><span className="pill">Adapter interfaces</span></div>
      <p className="muted">Do not put broker API keys or Google secrets into the browser. Credentials must be stored and encrypted on the server.</p>
    </section>}

    </>;
}

function HoldingsTable({holdings,instruments,updatePrice}){
  return <div className="tablewrap"><table>
    <thead><tr><th>Instrument</th><th>Asset class</th><th>Qty</th><th>Avg cost</th><th>Latest price</th><th>Market value</th><th>Unrealized P&amp;L</th><th></th></tr></thead>
    <tbody>{holdings.map(h=>{
      const i=instruments.find(x=>x.id===h.instrumentId);
      return <tr key={h.instrumentId}>
        <td><b>{h.symbol||h.name}</b><small>{h.name}</small></td><td>{h.assetClass}</td>
        <td>{Number(h.quantity).toLocaleString('en-IN')}</td><td>{money(h.averageCost)}</td>
        <td>{h.latestPrice?money(h.latestPrice):'Not set'}</td><td>{money(h.marketValue)}</td>
        <td className={h.unrealizedPnl>=0?'positive':'negative'}>{money(h.unrealizedPnl)}</td>
        <td>{i&&<button onClick={()=>updatePrice(i)}>Update price</button>}</td>
      </tr>})}
    </tbody>
  </table>{holdings.length===0&&<p className="muted">No holdings to display yet.</p>}</div>;
}

function Entry({form,setForm,accounts,save}){
  const update=(k,v)=>setForm(f=>({...f,[k]:v}));
  return <div className="formgrid">
    <SymbolLookup form={form} setForm={setForm}/>
    <label>Asset class<select value={form.assetClass} onChange={e=>update('assetClass',e.target.value)}>{ASSET_CLASSES.map(x=><option key={x}>{x}</option>)}</select></label>
    <label>Exchange<input value={form.exchange} onChange={e=>update('exchange',e.target.value)} placeholder="NSE / BSE / —"/></label>
    <label>Transaction type<select value={form.type} onChange={e=>update('type',e.target.value)}>{TX_TYPES.map(x=><option key={x}>{x}</option>)}</select></label>
    <label>Trade date<input type="date" value={form.date} onChange={e=>update('date',e.target.value)}/></label>
    <label>Quantity / units<input type="number" min="0" step="any" value={form.qty} onChange={e=>update('qty',e.target.value)}/></label>
    <label>Trade price / NAV<input type="number" min="0" step="any" value={form.unitPrice} onChange={e=>update('unitPrice',e.target.value)}/></label>
    <label>Fees<input type="number" min="0" step="any" value={form.fees} onChange={e=>update('fees',e.target.value)}/></label>
    <label>Taxes<input type="number" min="0" step="any" value={form.taxes} onChange={e=>update('taxes',e.target.value)}/></label>
    <label>Account / broker<select value={form.account} onChange={e=>update('account',e.target.value)}><option value="">Select account (optional)</option>{accounts.map(a=><option key={a.id} value={a.id}>{a.name} · {a.broker}</option>)}</select></label>
    <label>Strategy<input value={form.strategy} onChange={e=>update('strategy',e.target.value)} placeholder="Optional"/></label>
    <label className="wide">Notes<input value={form.notes} onChange={e=>update('notes',e.target.value)} placeholder="Investment rationale, setup, remarks"/></label>
    <div className="actions"><button className="primary" onClick={save} disabled={!form.name.trim()||!form.qty||!form.unitPrice||Number(form.qty)<=0}>Save transaction</button></div>
  </div>;
}
