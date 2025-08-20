import React, { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import Dashboard from '@/components/Dashboard';
import OrganizationDashboard from '@/components/OrganizationDashboard';
import Listings from '@/components/Listings';
import Organizations from '@/components/Organizations';
import Transactions from '@/components/Transactions';

const Index = () => {
  const [activeSection, setActiveSection] = useState('dashboard');

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <OrganizationDashboard />;
      case 'organization':
        return <Organizations />;
      case 'listing':
        return <Listings />;
      case 'transaction':
        return <Transactions />;
      case 'agent-management':
        return <Dashboard />; // Placeholder
      case 'commissions':
        return <Dashboard />; // Placeholder
      case 'teams':
        return <Dashboard />; // Placeholder
      case 'office-locations':
        return <Dashboard />; // Placeholder
      case 'service-providers':
        return <Dashboard />; // Placeholder
      case 'revenue-reports':
        return <Dashboard />; // Placeholder
      case 'branding':
        return <Dashboard />; // Placeholder
      case 'integrations':
        return <Dashboard />; // Placeholder
      case 'billing':
        return <Dashboard />; // Placeholder
      default:
        return <OrganizationDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar activeItem={activeSection} onItemClick={setActiveSection} />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 custom-scrollbar overflow-y-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default Index;
