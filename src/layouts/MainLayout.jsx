// src/layouts/MainLayout.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface)] text-[var(--text)] antialiased">
      {/* Sticky Top Navigation bar */}
      <Navbar />

      {/* Main Content Area - pt-16 accommodates the fixed 16-unit navbar height */}
      <main className="flex-grow pt-16">
        <Outlet />
      </main>

      {/* AGRIMAX Structural Footer */}
      <Footer />
    </div>
  );
}