import {useCallback,useEffect,useState} from 'react';
import {request,jsonOptions,errorText} from './api.js';

/** CRUD hook for one REST collection, e.g. useResource('/todos'). */
export function useResource(path){
  const [items,setItems]=useState([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState('');
  const reload=useCallback(async()=>{
    try{setItems(await request(path));setError('')}
    catch(e){setError('Cannot reach the API. Is the Spring Boot service running on port 8080?')}
    finally{setLoading(false)}
  },[path]);
  useEffect(()=>{reload()},[reload]);
  const create=async(body)=>{const r=await request(path,jsonOptions('POST',body));await reload();return r};
  const update=async(id,body)=>{const r=await request(`${path}/${id}`,jsonOptions('PUT',body));await reload();return r};
  const remove=async(id)=>{await request(`${path}/${id}`,{method:'DELETE'});await reload()};
  return {items,loading,error,reload,create,update,remove};
}

/** Runs an async action and reports failures through a message setter. */
export function useAction(setMsg){
  return useCallback(async(fn,okMsg)=>{
    try{await fn();if(okMsg)setMsg({ok:okMsg})}catch(e){setMsg({err:errorText(e)})}
  },[setMsg]);
}

/** Loads a single JSON endpoint (used for the money summary). */
export function useQuery(path){
  const [data,setData]=useState(null);
  const [error,setError]=useState('');
  const reload=useCallback(async()=>{try{setData(await request(path));setError('')}catch{setError('Cannot reach the API.')}},[path]);
  useEffect(()=>{reload()},[reload]);
  return {data,error,reload};
}
