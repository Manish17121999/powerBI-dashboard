
import React, { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import ExecutiveOverview from './components/pages/ExecutiveOverview';
import MentalHealth from './components/pages/MentalHealth';
import AcademicImpact from './components/pages/AcademicImpact';
import Relationships from './components/pages/Relationships';
import InteractiveStory from './components/pages/InteractiveStory';
import PublishAndShare from './components/pages/PublishAndShare';
import { DataProvider } from './contexts/DataContext';

export type Page = 
  | 'Executive Overview'
  | 'Mental Health & Lifestyle'
  | 'Academic Impact'
  | 'Relationships & Conflicts'
  | 'Interactive Story'
  | 'Publish & Share';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>('Executive Overview');

  const renderPage = () => {
    switch (activePage) {
      case 'Executive Overview':
        return <ExecutiveOverview />;
      case 'Mental Health & Lifestyle':
        return <MentalHealth />;
      case 'Academic Impact':
        return <AcademicImpact />;
      case 'Relationships & Conflicts':
        return <Relationships />;
      case 'Interactive Story':
        return <InteractiveStory />;
      case 'Publish & Share':
        return <PublishAndShare />;
      default:
        return <ExecutiveOverview />;
    }
  };

  return (
    <DataProvider>
      <div className="flex h-screen bg-brand-bg text-brand-text font-sans">
        <Sidebar activePage={activePage} setActivePage={setActivePage} />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {renderPage()}
        </main>
      </div>
    </DataProvider>
  );
};

export default App;
