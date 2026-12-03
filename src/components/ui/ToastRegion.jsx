import { useEffect,useState } from 'react';
export default function ToastRegion(){
 const [message,setMessage]=useState('');
 useEffect(()=>{let timer;const receive=event=>{setMessage(event.detail);clearTimeout(timer);timer=setTimeout(()=>setMessage(''),3600);};window.addEventListener('daybloom:toast',receive);return()=>{window.removeEventListener('daybloom:toast',receive);clearTimeout(timer);};},[]);
 return message?<div className="toast" role="status" aria-live="polite">{message}</div>:null;
}
