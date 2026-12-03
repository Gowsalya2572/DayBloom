import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu,Sprout,X } from 'lucide-react';
import { useAuthStore } from '../../features/auth/store/authStore.js';
export default function PublicNavbar(){
 const [open,setOpen]=useState(false),authenticated=useAuthStore(s=>s.isAuthenticated);
 return <header className="public-nav"><Link to="/" className="public-brand" aria-label="DayBloom home"><span className="public-brand-icon"><Sprout size={21}/></span><span>DayBloom</span></Link><button className="public-menu-toggle" onClick={()=>setOpen(!open)} aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open}>{open?<X size={20}/>:<Menu size={20}/>}</button><nav className={`public-nav-links ${open?'is-open':''}`} aria-label="Public navigation"><a href="/#home" onClick={()=>setOpen(false)}>Home</a><a href="/#features" onClick={()=>setOpen(false)}>Features</a><a href="/#about" onClick={()=>setOpen(false)}>About</a><div className="public-nav-actions">{authenticated?<Link className="public-signin" to="/dashboard" onClick={()=>setOpen(false)}>My DayBloom</Link>:<><Link className="public-signin" to="/signin" onClick={()=>setOpen(false)}>Sign In</Link><Link className="btn btn-primary" to="/signup" onClick={()=>setOpen(false)}>Get Started</Link></>}</div></nav></header>;
}
