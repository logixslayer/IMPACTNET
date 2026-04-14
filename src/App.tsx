import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import Onboarding from './pages/Onboarding';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import MapView from './pages/MapView';
import Survey from './pages/Survey';
import Volunteers from './pages/Volunteers';
import Tasks from './pages/Tasks';
import Collaboration from './pages/Collaboration';
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';
import Layout from './components/Layout';

export default function App() {
  return (
    <Router>
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Onboarding />} />
          <Route path="/auth" element={<Auth />} />
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/map" element={<MapView />} />
            <Route path="/survey" element={<Survey />} />
            <Route path="/volunteers" element={<Volunteers />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/collaboration" element={<Collaboration />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </Router>
  );
}
