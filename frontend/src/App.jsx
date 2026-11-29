import { Navigate, Route, Routes } from 'react-router-dom';
import Login from './pages/Login.jsx';
import Overview from './pages/Overview.jsx';
import Projects from './pages/Projects.jsx';
import ClientRequests from './pages/ClientRequests.jsx';
import Settings from './pages/Settings.jsx';
import NotFound from './pages/NotFound.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import StudioLayout from './layout/StudioLayout.jsx';
import { StudioProvider } from './context/StudioContext.jsx';
import { useAuth } from './context/AuthContext.jsx';

const HomeRedirect = () => {
  const { status } = useAuth();
  if (status === 'checking') return null;
  return <Navigate to={status === 'authenticated' ? '/dashboard' : '/login'} replace />;
};

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeRedirect />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <StudioProvider>
              <StudioLayout />
            </StudioProvider>
          </ProtectedRoute>
        }
      >
        <Route index element={<Overview />} />
        <Route path="projects" element={<Projects />} />
        <Route path="requests" element={<ClientRequests />} />
        <Route path="settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
