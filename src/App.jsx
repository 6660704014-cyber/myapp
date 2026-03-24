import React, { useState, useEffect } from 'react';
import { auth } from '../firebaseConfig';
import { onAuthStateChanged } from 'firebase/auth';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';

function App() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState('login'); // 'login' หรือ 'register'
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    // ติดตามสถานะการ Login
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setInitializing(false);
    });
    return unsubscribe;
  }, []);

  if (initializing) return null; // หรือใส่ Loading Spinner

  // ถ้า Login แล้ว ให้แสดงหน้า Dashboard
  if (user) {
    return <Dashboard />;
  }

  // ถ้ายังไม่ Login ให้เลือกระหว่างหน้า Login หรือ Register
  return (
    <div>
      {view === 'login' ? (
        <Login switchToRegister={() => setView('register')} />
      ) : (
        <Register switchToLogin={() => setView('login')} />
      )}
    </div>
  );
}

export default App;