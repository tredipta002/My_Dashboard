import {useEffect,useRef,useState} from 'react';
import {request} from './api.js';

/**
 * Renders the "Symbol" and "Instrument name" fields.
 * Typing a symbol / name / scheme code shows suggestions; picking one autofills the form.
 */
export default function SymbolLookup({form,setForm}){
  const [items,setItems]=useState([]);
  const [open,setOpen]=useState(false);
  const [busy,setBusy]=useState(false);
  const [info,setInfo]=useState('');
  const skip=useRef(false); // true right after a pick so we don't immediately re-search

  const update=(k,v)=>setForm(f=>({...f,[k]:v}));

  useEffect(()=>{
    if(skip.current){skip.current=false;return}
    const q=form.symbol.trim();
    if(q.length<2){setItems([]);return}
    let cancelled=false;
    const t=setTimeout(async()=>{
      try{
        setBusy(true);
        const res=await request(`/lookup/search?q=${encodeURIComponent(q)}`);
        if(!cancelled){setItems(res);setOpen(true)}
      }catch{/* API down: manual typing still works */}
      finally{if(!cancelled)setBusy(false)}
    },250);
    return()=>{cancelled=true;clearTimeout(t)};
  },[form.symbol]);

  function apply(s){
    setForm(f=>({...f,
      symbol:s.symbol,name:s.name,assetClass:s.assetClass,
      exchange:s.exchange??'',
      price:s.price!=null?String(s.price):f.price,
      unitPrice:f.unitPrice||(s.price!=null?String(s.price):'')}));
    const sector=[s.broadSector,s.sector,s.industry].filter(Boolean).join(' › ');
    const label=s.assetClass==='MUTUAL_FUND'?'NAV':'Price';
    const bits=[
      s.category,
      sector,
      s.isin&&`ISIN ${s.isin}`,
      s.price!=null&&`${label} ₹${s.price}${s.priceDate?` (${s.priceDate})`:''}`
    ].filter(Boolean);
    setInfo(bits.join(' · '));
  }

  async function pick(s){
    skip.current=true;setOpen(false);setItems([]);
    apply(s); // instant fill from the suggestion...
    try{      // ...then upgrade with live price + sector
      const type=s.assetClass==='MUTUAL_FUND'?'MUTUAL_FUND':'EQUITY';
      apply(await request(`/lookup/details?type=${type}&symbol=${encodeURIComponent(s.symbol)}`));
    }catch{/* keep basic autofill */}
  }

  return <>
    <label className="lookup">Symbol / scheme code
      <input value={form.symbol} autoComplete="off"
        onChange={e=>{update('symbol',e.target.value);setInfo('')}}
        onFocus={()=>items.length&&setOpen(true)}
        onBlur={()=>setTimeout(()=>setOpen(false),150)}
        placeholder="Type RELIANCE, a fund name or scheme code"/>
      {busy&&<small className="muted">Searching…</small>}
      {open&&items.length>0&&<ul className="suggest">{items.map(s=>
        <li key={s.assetClass+s.symbol} onMouseDown={()=>pick(s)}>
          <b>{s.symbol}</b><span>{s.name}</span>
          <em>{s.assetClass==='MUTUAL_FUND'?'MF':s.exchange||'EQ'}</em>
        </li>)}
      </ul>}
    </label>
    <label>Instrument name
      <input value={form.name} onChange={e=>update('name',e.target.value)} placeholder="Auto-filled from lookup"/>
      {info&&<small className="muted">{info}</small>}
    </label>
  </>;
}
