import { useState } from 'react';
import { Link,useNavigate } from 'react-router-dom';
import { validateSignIn } from '../utils/authValidation.js';
import { useAuthStore } from '../store/authStore.js';
import { showToast } from '../../../utils/toast.js';
import PasswordInput from './PasswordInput.jsx';

export default function SignInForm(){
 const signIn=useAuthStore(state=>state.signIn),navigate=useNavigate();
 const [form,setForm]=useState({email:'',password:''}),[rememberMe,setRememberMe]=useState(true),[errors,setErrors]=useState({}),[generalError,setGeneralError]=useState(''),[loading,setLoading]=useState(false);
 const change=key=>e=>{setForm(prev=>({...prev,[key]:e.target.value}));setErrors(prev=>({...prev,[key]:undefined}));setGeneralError('');};
 const submit=async event=>{event.preventDefault();const validation=validateSignIn(form);setErrors(validation);setGeneralError('');if(Object.keys(validation).length)return;setLoading(true);try{const user=await signIn(form,rememberMe);if(!user){setGeneralError('That email and password combination was not recognized. Check your details and try again.');return;}showToast(`Welcome back, ${user.name.split(' ')[0]}.`);navigate('/dashboard',{replace:true});}catch(error){setGeneralError(error.message||'We could not sign you in. Please try again.');}finally{setLoading(false);}};
 return <form className="auth-form" onSubmit={submit} noValidate>
  <div className={`auth-field ${errors.email?'has-error':''}`}><label htmlFor="signin-email">Email address</label><input id="signin-email" name="email" type="email" value={form.email} onChange={change('email')} autoComplete="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email?'signin-email-error':undefined} required/>{errors.email&&<span className="field-error" id="signin-email-error">{errors.email}</span>}</div>
  <PasswordInput id="signin-password" label="Password" value={form.password} onChange={change('password')} error={errors.password}/>
  <label className="remember-row"><input type="checkbox" checked={rememberMe} onChange={e=>setRememberMe(e.target.checked)}/> Remember me</label>
  {generalError&&<div className="auth-alert" role="alert">{generalError}</div>}
  <button className="btn btn-primary auth-submit" type="submit" disabled={loading}>{loading?'Opening your space…':'Sign in'}</button>
  <p className="auth-switch">Don’t have an account? <Link to="/signup">Create account</Link></p>
 </form>;
}
