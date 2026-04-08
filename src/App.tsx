/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './views/Dashboard';
import DocumentImitation from './views/DocumentImitation';
import SmartReview from './views/SmartReview';
import TemplateCenter from './views/TemplateCenter';
import KnowledgeCenter from './views/KnowledgeCenter';
import SystemSettings from './views/SystemSettings';
import DemoController from './components/DemoController';

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard setCurrentView={setCurrentView} />;
      case 'imitation': return <DocumentImitation setCurrentView={setCurrentView} />;
      case 'templates': return <TemplateCenter setCurrentView={setCurrentView} />;
      case 'review': return <SmartReview setCurrentView={setCurrentView} />;
      case 'knowledge': return <KnowledgeCenter setCurrentView={setCurrentView} />;
      case 'settings': return <SystemSettings setCurrentView={setCurrentView} />;
      default: return <Dashboard setCurrentView={setCurrentView} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-800">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-50 p-6">
          {renderView()}
        </main>
      </div>
      <DemoController setCurrentView={setCurrentView} />
    </div>
  );
}

