import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Auth from './pages/Auth';
import ConnectSources from './pages/ConnectSources';
import IssueDetails from './pages/IssueDetails';
import SidebarNavigation from './components/SidebarNavigation';

const DashboardLayout = ({ children }) => {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-950 text-slate-50 selection:bg-indigo-500/30 selection:text-indigo-200">
      <SidebarNavigation />
      <main className="flex-1 overflow-y-auto p-4 md:p-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Auth />} />
        <Route path="/" element={<DashboardLayout><Dashboard /></DashboardLayout>} />
        <Route path="/sources" element={<DashboardLayout><ConnectSources /></DashboardLayout>} />
        <Route path="/issue/:id" element={<DashboardLayout><IssueDetails /></DashboardLayout>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
