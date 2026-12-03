import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../features/auth/store/authStore.js';
export default function PublicRoute({children}){const authenticated=useAuthStore(state=>state.isAuthenticated);return authenticated?<Navigate to="/dashboard" replace/>:children;}
