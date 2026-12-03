import { Link } from 'react-router-dom';
import { Leaf,Sprout } from 'lucide-react';
import PublicNavbar from '../../../components/navigation/PublicNavbar.jsx';
import SignInForm from '../components/SignInForm.jsx';
export default function SignInPage(){return <div className="auth-page"><PublicNavbar/><main className="auth-main"><section className="auth-card"><div className="auth-flourish"><Leaf size={18}/><span>Your space is waiting</span></div><h1 className="auth-title">Welcome back</h1><p className="auth-intro">Pick up where you left off and keep your progress growing.</p><SignInForm/><p className="auth-privacy"><Sprout size={14}/> Demo accounts are stored in this browser and are not production-secure. LocalStorage can be viewed or changed by anyone with browser access.</p><Link to="/" className="back-home">← Back to DayBloom home</Link></section></main></div>;}
