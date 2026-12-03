import { Navigate,Route,Routes } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout.jsx';
import DashboardPage from '../pages/DashboardPage.jsx';
import MyDayPage from '../pages/MyDayPage.jsx';
import ProgressPage from '../pages/ProgressPage.jsx';
import AchievementsPage from '../pages/AchievementsPage.jsx';
import SettingsPage from '../pages/SettingsPage.jsx';
import NotFoundPage from '../pages/NotFoundPage.jsx';
import LandingPage from '../pages/LandingPage.jsx';
import SignUpPage from '../features/auth/pages/SignUpPage.jsx';
import SignInPage from '../features/auth/pages/SignInPage.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';
import PublicRoute from './PublicRoute.jsx';
import ToastRegion from '../components/ui/ToastRegion.jsx';
export default function AppRoutes(){return <><Routes>
 <Route path="/" element={<LandingPage/>}/>
 <Route path="/signup" element={<PublicRoute><SignUpPage/></PublicRoute>}/>
 <Route path="/signin" element={<PublicRoute><SignInPage/></PublicRoute>}/>
 <Route element={<ProtectedRoute><DashboardLayout/></ProtectedRoute>}>
  <Route path="/dashboard" element={<DashboardPage/>}/>
  <Route path="/my-day" element={<MyDayPage/>}/>
  <Route path="/progress" element={<ProgressPage/>}/>
  <Route path="/achievements" element={<AchievementsPage/>}/>
  <Route path="/settings" element={<SettingsPage/>}/>
 </Route>
 <Route path="/day" element={<ProtectedRoute><Navigate to="/my-day" replace/></ProtectedRoute>}/>
 <Route path="*" element={<NotFoundPage/>}/>
 </Routes><ToastRegion/></>;}
