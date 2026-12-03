import { create } from 'zustand';
import { authenticateAccount,clearSession,registerAccount,restoreSession,saveSession } from '../services/authService.js';

const restoredUser=restoreSession();
export const useAuthStore=create((set)=>({user:restoredUser,isAuthenticated:Boolean(restoredUser),
 signUp:async form=>{const user=await registerAccount(form);saveSession(user,{rememberMe:true});set({user,isAuthenticated:true});return user;},
 signIn:async (credentials,rememberMe)=>{const user=await authenticateAccount(credentials);if(!user)return null;saveSession(user,{rememberMe});set({user,isAuthenticated:true});return user;},
 logout:()=>{clearSession();set({user:null,isAuthenticated:false});},
}));
