export default function Msg({msg,clear}){
  if(!msg)return null;
  const text=msg.err||msg.ok;
  return text?<p className={msg.err?'error':'notice'} onClick={clear}>{text} ×</p>:null;
}
