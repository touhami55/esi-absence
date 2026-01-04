
import React, { useState, useEffect } from 'react';
import { AuthState, Student, AcademicYear, Track, UserRole } from './types';
import { STORAGE_KEY } from './constants';
import LoginPage from './components/LoginPage';
import AdminDashboard from './components/AdminDashboard';
import StudentDashboard from './components/StudentDashboard';
import Navbar from './components/Navbar';

const App: React.FC = () => {
  const [authState, setAuthState] = useState<AuthState>({ user: null });
  const [students, setStudents] = useState<Student[]>([]);

  // Load data on mount
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        setStudents(JSON.parse(savedData));
      } catch (e) {
        console.error("Error loading data", e);
      }
    }
  }, []);

  // Sync data to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students]);

  const handleLogin = (name: string, role: UserRole, password?: string) => {
    if (role === 'admin') {
      if (name.toLowerCase() === 'admin' && password === 'admin123') {
        setAuthState({ user: { name: 'Administrateur ESI', role: 'admin' } });
      } else {
        alert("Identifiants Administrateur incorrects. (admin / admin123)");
      }
    } else {
      // Find student by name and password
      const student = students.find(s => 
        s.name.toLowerCase() === name.toLowerCase() && 
        s.password === password
      );
      if (student) {
        setAuthState({ user: { name: student.name, role: 'student', studentId: student.id } });
      } else {
        alert("Identifiants étudiant incorrects. Veuillez vérifier votre nom et mot de passe.");
      }
    }
  };

  const handleLogout = () => {
    setAuthState({ user: null });
  };

  const updateStudents = (newStudents: Student[]) => {
    setStudents(newStudents);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {authState.user && (
        <Navbar 
          user={authState.user} 
          onLogout={handleLogout} 
        />
      )}
      
      <main className="flex-grow">
        {!authState.user ? (
          <LoginPage onLogin={handleLogin} />
        ) : authState.user.role === 'admin' ? (
          <AdminDashboard 
            students={students} 
            setStudents={updateStudents} 
          />
        ) : (
          <StudentDashboard 
            currentStudentId={authState.user.studentId!} 
            allStudents={students} 
          />
        )}
      </main>

      <footer className="bg-white border-t py-6 text-center text-gray-400 text-sm">
        <p>&copy; {new Date().getFullYear()} École Supérieure d'Informatique (ESI)</p>
        <p className="mt-1">Système Interne de Gestion des Absences</p>
      </footer>
    </div>
  );
};

export default App;
