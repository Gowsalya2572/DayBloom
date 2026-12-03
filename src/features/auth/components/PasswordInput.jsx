import { useState } from 'react';
import { Eye,EyeOff } from 'lucide-react';
export default function PasswordInput({id,label,value,onChange,error,autoComplete='current-password',name='password'}){
 const [visible,setVisible]=useState(false),errorId=`${id}-error`;
 return <div className={`auth-field ${error?'has-error':''}`}><label htmlFor={id}>{label}</label><div className="password-wrap"><input id={id} name={name} type={visible?'text':'password'} value={value} onChange={onChange} autoComplete={autoComplete} aria-invalid={Boolean(error)} aria-describedby={error?errorId:undefined} required/><button className="password-toggle" type="button" onClick={()=>setVisible(!visible)} aria-label={visible?'Hide password':'Show password'}>{visible?<EyeOff size={17}/>:<Eye size={17}/>}</button></div>{error&&<span className="field-error" id={errorId}>{error}</span>}</div>;
}
