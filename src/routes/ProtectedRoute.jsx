import { Navigate,useLocation } from 'react-router-dom';
import { useAuthStore } from '../features/auth/store/authStore.js';
export default function ProtectedRoute({children}){const authenticated=useAuthStore(state=>state.isAuthenticated),location=useLocation();return authenticated?children:<Navigate to="/signin" replace state={{from:location.pathname}}/>;}
