import React from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

export const Layout = ({ children }) => (
  <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--canvas)' }}>
    <Sidebar />
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflow: 'hidden' }}>
      <Header />
      <main style={{ flex: 1, overflow: 'auto', padding: 'var(--space-6)' }}>
        {children}
      </main>
    </div>
  </div>
);