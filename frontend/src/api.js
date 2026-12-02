const API_HOST=import.meta.env.VITE_API_HOST||'localhost';
const API_PORT=import.meta.env.VITE_API_PORT||'8080';
export const API=`http://${API_HOST}:${API_PORT}/api`;

export const money=(v)=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2}).format(v||0);

export async function request(path,options){
  const r=await fetch(`${API}${path}`,options);
  if(!r.ok)throw new Error(await r.text());
  return r.status===204?null:r.json();
}

export const jsonOptions=(method,body)=>({method,headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});

/** Spring returns {"message": "..."} for validation errors; show just the message. */
export const errorText=(e)=>{try{return JSON.parse(e.message).message||e.message}catch{return e.message||'Request failed'}};
