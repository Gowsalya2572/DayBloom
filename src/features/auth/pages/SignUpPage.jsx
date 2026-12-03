import { Link } from 'react-router-dom';
import { Leaf,Sprout } from 'lucide-react';
import PublicNavbar from '../../../components/navigation/PublicNavbar.jsx';
import SignUpForm from '../components/SignUpForm.jsx';
export default function SignUpPage(){return <div className="auth-page"><PublicNavbar/><main className="auth-main"><section className="auth-card"><div className="auth-flourish"><Leaf size={18}/><span>Make space for growth</span></div><h1 className="auth-title">Start your DayBloom</h1><p className="auth-intro">A thoughtful space for the plans, progress, and little wins that make a life.</p><SignUpForm/><p className="auth-privacy"><Sprout size={14}/> Demo accounts live in this browser. LocalStorage can be viewed or changed by anyone with access to it; use a unique password and don’t reuse one from another service.</p><Link to="/" className="back-home">← Back to DayBloom home</Link></section></main></div>;}
