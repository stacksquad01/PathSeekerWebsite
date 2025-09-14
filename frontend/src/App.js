import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import Layout from './components/layout/Layout';
import PerformanceMonitor from './components/PerformanceMonitor';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Careers from './pages/Careers';
import Quiz from './pages/Quiz';
import Multimedia from './pages/Multimedia';
import Stories from './pages/Stories';
import Resources from './pages/Resources';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <div className="App">
            <PerformanceMonitor />
            <Routes>
              <Route path="/" element={<Layout><Home /></Layout>} />
              <Route path="/login" element={<Layout><Login /></Layout>} />
              <Route path="/register" element={<Layout><Register /></Layout>} />
              <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
              <Route path="/profile" element={<Layout><Profile /></Layout>} />
              <Route path="/careers" element={<Layout><Careers /></Layout>} />
              <Route path="/quiz" element={<Layout><Quiz /></Layout>} />
              <Route path="/multimedia" element={<Layout><Multimedia /></Layout>} />
              <Route path="/stories" element={<Layout><Stories /></Layout>} />
              <Route path="/resources" element={<Layout><Resources /></Layout>} />
            </Routes>
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
