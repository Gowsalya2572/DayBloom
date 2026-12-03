import { useState } from 'react';
import { Link,useNavigate } from 'react-router-dom';
import { validateSignUp } from '../utils/authValidation.js';
import { useAuthStore } from '../store/authStore.js';
import { showToast } from '../../../utils/toast.js';
import PasswordInput from './PasswordInput.jsx';

export default function SignUpForm(){
 const signUp=useAuthStore(state=>state.signUp),navigate=useNavigate();
 const [form,setForm]=useState({name:'',email:'',password:'',confirmPassword:''}),[errors,setErrors]=useState({}),[generalError,setGeneralError]=useState(''),[loading,setLoading]=useState(false);
 const change=key=>e=>{setForm(prev=>({...prev,[key]:e.target.value}));setErrors(prev=>({...prev,[key]:undefined}));setGeneralError('');};
 const submit=async event=>{event.preventDefault();const validation=validateSignUp(form);setErrors(validation);setGeneralError('');if(Object.keys(validation).length)return;setLoading(true);try{await signUp(form);showToast('Your DayBloom account is ready. Welcome!');navigate('/dashboard',{replace:true});}catch(error){setGeneralError(error.message||'We could not create your account. Please try again.');}finally{setLoading(false);}};
 return <form className="auth-form" onSubmit={submit} noValidate>
  <div className={`auth-field ${errors.name?'has-error':''}`}><label htmlFor="full-name">Full name</label><input id="full-name" name="name" value={form.name} onChange={change('name')} autoComplete="name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name?'name-error':undefined} required/>{errors.name&&<span className="field-error" id="name-error">{errors.name}</span>}</div>
  <div className={`auth-field ${errors.email?'has-error':''}`}><label htmlFor="signup-email">Email address</label><input id="signup-email" name="email" type="email" value={form.email} onChange={change('email')} autoComplete="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email?'signup-email-error':undefined} required/>{errors.email&&<span className="field-error" id="signup-email-error">{errors.email}</span>}</div>
  <PasswordInput id="signup-password" label="Password" name="password" value={form.password} onChange={change('password')} error={errors.password} autoComplete="new-password"/>
  <PasswordInput id="confirm-password" label="Confirm password" name="confirmPassword" value={form.confirmPassword} onChange={change('confirmPassword')} error={errors.confirmPassword} autoComplete="new-password"/>
  {generalError&&<div className="auth-alert" role="alert">{generalError}</div>}
  <button className="btn btn-primary auth-submit" type="submit" disabled={loading}>{loading?'Preparing your space…':'Create my account'}</button>
  <p className="auth-switch">Already have an account? <Link to="/signin">Sign in</Link></p>
 </form>;
}
