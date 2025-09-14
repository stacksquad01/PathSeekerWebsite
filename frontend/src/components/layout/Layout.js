import React from 'react';
import Navbar from './Navbar';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-cyan-100 to-pink-100 smooth-gradient-layout">
      <Navbar />
      <main>
        {children}
      </main>
    </div>
  );
};

export default Layout;

