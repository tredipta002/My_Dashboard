export const DAYS=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
export const PLAN_START='2026-10-26'; // Monday the 12-week workout plan started (from the workbook)

export const iso=(d)=>{const z=new Date(d.getTime()-d.getTimezoneOffset()*60000);return z.toISOString().slice(0,10)};
export const todayISO=()=>iso(new Date());
export const parseISO=(s)=>new Date(s+'T00:00:00');
export const dayName=(s)=>DAYS[(parseISO(s).getDay()+6)%7];
export const addDays=(s,n)=>{const d=parseISO(s);d.setDate(d.getDate()+n);return iso(d)};
export const weekStart=(s)=>addDays(s,-((parseISO(s).getDay()+6)%7));
export const monthOf=(s)=>s.slice(0,7);
export const addMonths=(m,n)=>{const [y,mo]=m.split('-').map(Number);const d=new Date(y,mo-1+n,1);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`};

export const toMin=(t)=>{const [h,m]=t.split(':').map(Number);return h*60+m};
export const fmtTime=(t)=>{if(!t)return '';const [h,m]=t.split(':').map(Number);return `${((h+11)%12)+1}:${String(m).padStart(2,'0')} ${h>=12?'PM':'AM'}`};
export const hours=(min)=>(min/60).toFixed(1);
export const nowMinutes=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()};
/** True when "now" falls inside a block, including blocks that wrap past midnight (e.g. sleep). */
export const inBlock=(b,now=nowMinutes())=>{const s=toMin(b.startTime),e=toMin(b.endTime);return e>s?(now>=s&&now<e):(now>=s||now<e)};

/** Workout plan week (1-based) and phase (1-3) for a date. */
export const planWeek=(s)=>Math.floor((parseISO(s)-parseISO(PLAN_START))/(7*864e5))+1;
export const planPhase=(s)=>{const w=planWeek(s);return w<=4?1:w<=8?2:3};
export const mealDayType=(s)=>{const d=dayName(s);return d==='Monday'?'MONDAY':(d==='Thursday'||d==='Sunday')?'REST':'TRAINING'};

export const inr=(v)=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2}).format(Number(v)||0);
export const byOrder=(a,b)=>(a.sortOrder??0)-(b.sortOrder??0);
