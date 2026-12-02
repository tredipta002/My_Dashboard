export const API='http://localhost:8080/api';

export const money=(v)=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2}).format(v||0);

export async function request(path,options){
  const r=await fetch(`${API}${path}`,options);
  if(!r.ok)throw new Error(await r.text());
  return r.status===204?null:r.json();
}

export const jsonOptions=(method,body)=>({method,headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});

/** Spring returns {"message": "..."} for validation errors; show just the message. */
export const errorText=(e)=>{try{return JSON.parse(e.message).message||e.message}catch{return e.message||'Request failed'}};
