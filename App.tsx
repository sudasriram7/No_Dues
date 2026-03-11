import React, { useState, useEffect } from 'react';
import { User, DueRecord, UserRole, DueStatus } from './types';
import { api } from './services/api';
import Navbar from './components/Navbar';
import Login from './components/Login';
import StudentDashboard from './components/StudentDashboard';
import FacultyDashboard from './components/FacultyDashboard';
import AddDueForm from './components/AddDueForm';

type ViewState = 'DASHBOARD' | 'ADD_DUE';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [dues, setDues] = useState<DueRecord[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [viewState, setViewState] = useState<ViewState>('DASHBOARD');

  const fetchData = async () => {
    try {
      const [fetchedDues, fetchedUsers] = await Promise.all([
        api.getDues(),
        api.getUsers()
      ]);
      setDues(fetchedDues);
      setUsers(fetchedUsers);
    } catch (err) {
      console.error('Failed to fetch data:', err); // In a real app, show a toast
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setViewState('DASHBOARD');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setViewState('DASHBOARD');
  };

  const handleAddDue = async (newDueData: Omit<DueRecord, 'id' | 'status' | 'createdAt'>) => {
    try {
      await api.addDue(newDueData);
      await fetchData(); // Refresh data to get the new due + potentially new user
      setViewState('DASHBOARD');
    } catch (err) {
      console.error('Failed to add due:', err);
      alert('Failed to add due. Please try again.');
    }
  };

  const handleClearDue = async (id: string) => {
    // Skip synthetic records (they don't exist in DB)
    if (id.startsWith('synthetic-')) {
      return;
    }
    
    try {
      await api.clearDue(id);
      // Refresh data from server to get updated state
      await fetchData();
    } catch (err) {
      console.error('Failed to clear due:', err);
      alert('Failed to clear due. Please try again.');
    }
  };

  if (!currentUser) return <Login onLogin={handleLogin} />;

  return (
    <div className="min-h-screen bg-beige-100 flex flex-col">
      <Navbar user={currentUser} onLogout={handleLogout} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-grow w-full">
        {currentUser.role === UserRole.STUDENT ? (
          <StudentDashboard user={currentUser} dues={dues} />
        ) : (
          <>
            {viewState === 'DASHBOARD' ? (
              <FacultyDashboard
                user={currentUser}
                allUsers={users}
                dues={dues}
                onClearDue={handleClearDue}
                onNavigateToAdd={() => setViewState('ADD_DUE')}
              />
            ) : (
              <AddDueForm
                user={currentUser}
                allUsers={users}
                onAdd={handleAddDue}
                onCancel={() => setViewState('DASHBOARD')}
              />
            )}
          </>
        )}
      </main>

      <footer className="py-10 text-center text-brown-400 border-t border-beige-200 mt-12 bg-beige-50">
        <div className="container px-4">
          <p className="text-xs font-bold uppercase tracking-[0.2em]">
            &copy; {new Date().getFullYear()} DuesClear Management System
          </p>
          <p className="text-xs mt-2 opacity-60">Academic records are confidential and protected.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
