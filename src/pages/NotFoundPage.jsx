import { Link } from 'react-router-dom';
import { Sprout } from 'lucide-react';
export default function NotFoundPage(){return <main className="page" style={{textAlign:'center',paddingTop:'16vh'}}><Sprout size={36} color="#526B52"/><h1 className="heading">This path wandered off</h1><p className="subheading">Let’s take you back to your day.</p><Link className="btn btn-primary" style={{marginTop:18}} to="/dashboard">Go to dashboard</Link></main>;}
