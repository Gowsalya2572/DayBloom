import { NavLink, Outlet, useLocation,useNavigate } from 'react-router-dom';
import { LogOut,Sprout } from 'lucide-react';
import { NAV_ITEMS } from '../constants/navigation.js';
import { formatDate } from '../utils/dateUtils.js';
import { useAuthStore } from '../features/auth/store/authStore.js';
import { showToast } from '../utils/toast.js';
export default function DashboardLayout(){
 const location=useLocation(),navigate=useNavigate(),user=useAuthStore(s=>s.user),logout=useAuthStore(s=>s.logout);const title=NAV_ITEMS.find(item=>item.path===location.pathname)?.label||'Dashboard';
 const signOut=()=>{logout();showToast('You’ve signed out. See you soon.');navigate('/signin',{replace:true});};
 return <div className="app-shell"><aside className="sidebar"><div className="brand"><div className="brand-mark"><Sprout size={22}/></div><div><div className="brand-name">DayBloom</div><div className="brand-tag">Grow a little every day</div></div></div><div className="nav-label">Your space</div><nav className="nav-links">{NAV_ITEMS.map(({label,path,icon:Icon})=><NavLink key={path} to={path} end className={({isActive})=>`nav-link ${isActive?'active':''}`}><Icon size={18}/><span>{label}</span></NavLink>)}</nav><div className="sidebar-foot"><strong>{user?.name||'Your garden'}</strong><br/>A gentle reminder to show up for yourself, one small step at a time. 🌱<button className="logout-link" onClick={signOut}><LogOut size={16}/> Sign out</button></div></aside>
 <div className="main-area"><header className="topbar"><div className="mobile-head"><div className="brand-mark"><Sprout size={20}/></div><span className="mobile-brand">DayBloom</span></div><div className="topbar-title">{title}</div><div style={{display:'flex',alignItems:'center',gap:14}}><span className="topbar-date">{formatDate(new Date(),{month:'short',day:'numeric'})}</span><div className="avatar" aria-label={`${user?.name||'Your'} profile`}>{user?.name?.trim()?.[0]?.toUpperCase()||'D'}</div><button className="icon-btn topbar-logout" onClick={signOut} aria-label="Sign out" title="Sign out"><LogOut size={17}/></button></div></header><Outlet/><nav className="mobile-nav" aria-label="Main navigation">{NAV_ITEMS.map(({label,path,icon:Icon})=><NavLink key={path} to={path} end><Icon size={19}/><span>{label}</span></NavLink>)}</nav></div></div>;
}
