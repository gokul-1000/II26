import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activePage, setActivePage] = useState('dashboard');
  const [selectedWard, setSelectedWard] = useState(null);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [user] = useState({ name: 'Arjun Mehta', role: 'District Collector', ward: 'All Wards', avatar: 'AM' });

  return (
    <AppContext.Provider value={{
      sidebarOpen, setSidebarOpen,
      activePage, setActivePage,
      selectedWard, setSelectedWard,
      selectedComplaint, setSelectedComplaint,
      filterStatus, setFilterStatus,
      searchQuery, setSearchQuery,
      user,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};