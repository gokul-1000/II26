import React from 'react';
import './index.css';
import { AppProvider, useApp } from './context/AppContext';
import { Layout } from './components/layout/Layout';
import { DashboardPage } from './pages/DashboardPage';
import { ComplaintsPage } from './pages/ComplaintsPage';
import { WardPage } from './pages/WardPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { AIInsightsPage } from './pages/AIInsightsPage';
import { DepartmentsPage } from './pages/DepartmentsPage';

const PAGE_MAP = {
  dashboard: DashboardPage,
  complaints: ComplaintsPage,
  ward: WardPage,
  analytics: AnalyticsPage,
  'ai-insights': AIInsightsPage,
  departments: DepartmentsPage,
};

const AppContent = () => {
  const { activePage } = useApp();
  const Page = PAGE_MAP[activePage] || DashboardPage;
  return (
    <Layout>
      <Page />
    </Layout>
  );
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;